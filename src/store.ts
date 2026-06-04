/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { io, Socket } from 'socket.io-client';

interface GameState {
  socket: Socket | null;
  connected: boolean;
  players: Record<string, any>;
  queue: string[];
  activePlayer: string | null;
  turnEndTime: number;
  prizes: any[];
  clawState: any;
  myId: string | null;
  gameOver: { winner: any, players: any[] } | null;
  
  // Multiple Machine variables
  activeMachineId: number;
  prizesByMachine: Record<number, any[]>;
  clawStateByMachine: Record<number, any>;
  activePlayerByMachine: Record<number, string | null>;
  turnEndTimeByMachine: Record<number, number>;
  queueByMachine: Record<number, string[]>;
  gameOverByMachine: Record<number, { winner: any, players: any[] } | null>;
  
  connect: () => void;
  join: (name: string) => void;
  joinQueue: () => void;
  switchMachine: (machineId: number) => void;
  updateClaw: (data: any) => void;
  updatePrizes: (data: any) => void;
  capturePrize: (prizeId: string) => void;
  endTurn: () => void;
}

export const prizeRefs: Record<string, any> = {};

export const useGameStore = create<GameState>((set, get) => ({
  socket: null,
  connected: false,
  players: {},
  queue: [],
  activePlayer: null,
  turnEndTime: 0,
  prizes: [],
  clawState: { x: 0, y: 8, z: 0, state: 'idle', prongsClosed: false, grabbedPrizeId: null },
  myId: null,
  gameOver: null,

  activeMachineId: 0,
  prizesByMachine: {},
  clawStateByMachine: {},
  activePlayerByMachine: {},
  turnEndTimeByMachine: {},
  queueByMachine: {},
  gameOverByMachine: {},

  connect: () => {
    if (get().socket) return;
    const isGitHubPages = window.location.hostname.endsWith('github.io');
    const socketUrl = isGitHubPages 
      ? 'https://ais-pre-bxool53ropjkvc2mx4jnqs-426966536235.asia-northeast1.run.app' 
      : ((import.meta as any).env?.VITE_BACKEND_URL || window.location.origin);
    const socket = io(socketUrl);

    socket.on('connect', () => {
      set({ connected: true, myId: socket.id });
    });

    socket.on('init_state', ({ players, prizesByMachine, clawStateByMachine, activePlayerByMachine, turnEndTimeByMachine, queueByMachine }) => {
      const activeId = get().activeMachineId;
      set({ 
        players, 
        prizesByMachine, 
        clawStateByMachine, 
        activePlayerByMachine, 
        turnEndTimeByMachine, 
        queueByMachine,
        // Set single properties to current active machine values for backward compatibility
        prizes: prizesByMachine[activeId] || [],
        clawState: clawStateByMachine[activeId] || { x: 0, y: 8, z: 0, state: 'idle', prongsClosed: false, grabbedPrizeId: null },
        activePlayer: activePlayerByMachine[activeId] || null,
        turnEndTime: turnEndTimeByMachine[activeId] || 0,
        queue: queueByMachine[activeId] || [],
        gameOver: null
      });
    });

    socket.on('players_update', (players) => set({ players }));
    socket.on('queue_update', (queue) => set({ queue }));

    socket.on('machine_state_sync', ({ machineId, prizes, clawState, activePlayer, turnEndTime, queue }) => {
      set((state) => {
        const nextPrizesByMachine = { ...state.prizesByMachine, [machineId]: prizes };
        const nextClawStateByMachine = { ...state.clawStateByMachine, [machineId]: clawState };
        const nextActivePlayerByMachine = { ...state.activePlayerByMachine, [machineId]: activePlayer };
        const nextTurnEndTimeByMachine = { ...state.turnEndTimeByMachine, [machineId]: turnEndTime };
        const nextQueueByMachine = { ...state.queueByMachine, [machineId]: queue };
        
        let updates: any = {
          prizesByMachine: nextPrizesByMachine,
          clawStateByMachine: nextClawStateByMachine,
          activePlayerByMachine: nextActivePlayerByMachine,
          turnEndTimeByMachine: nextTurnEndTimeByMachine,
          queueByMachine: nextQueueByMachine
        };

        if (machineId === state.activeMachineId) {
          updates.prizes = prizes;
          updates.clawState = clawState;
          updates.activePlayer = activePlayer;
          updates.turnEndTime = turnEndTime;
          updates.queue = queue;
          updates.gameOver = activePlayer ? null : state.gameOver;
        }

        return updates;
      });
    });

    socket.on('machine_claw_sync', ({ machineId, clawState }) => {
      set((state) => {
        const nextClawStateByMachine = { ...state.clawStateByMachine, [machineId]: clawState };
        let updates: any = { clawStateByMachine: nextClawStateByMachine };
        
        if (machineId === state.activeMachineId && state.activePlayer !== state.myId) {
          updates.clawState = clawState;
        }
        return updates;
      });
    });

    socket.on('machine_prizes_sync', ({ machineId, updates }) => {
      set((state) => {
        const pool = [...(state.prizesByMachine[machineId] || [])];
        updates.forEach((u: any) => {
          const p = pool.find(item => item.id === u.id);
          if (p) {
            p.position = u.position;
            p.rotation = u.rotation;
          }
        });
        
        const nextPrizesByMachine = { ...state.prizesByMachine, [machineId]: pool };
        let payload: any = { prizesByMachine: nextPrizesByMachine };

        if (machineId === state.activeMachineId) {
          const playerIds = Object.keys(state.players);
          const isPhysicsHost = state.activePlayer === state.myId || (!state.activePlayer && playerIds[0] === state.myId);
          if (!isPhysicsHost) {
            payload.prizes = pool;
          }
        }
        return payload;
      });
    });

    socket.on('machine_prize_removed', ({ machineId, prizeId, playerId, score }) => {
      set((state) => {
        const nextPlayers = { ...state.players };
        if (playerId && nextPlayers[playerId]) {
          nextPlayers[playerId].currentScore = score;
          if (score > nextPlayers[playerId].score) {
            nextPlayers[playerId].score = score;
          }
        }
        
        if (playerId === get().myId) {
          window.dispatchEvent(new CustomEvent('prize_captured_confetti', { detail: { prizeId } }));
        }
        
        const filteredPrizes = (state.prizesByMachine[machineId] || []).filter(p => p.id !== prizeId);
        const nextPrizesByMachine = { ...state.prizesByMachine, [machineId]: filteredPrizes };
        
        let payload: any = {
          players: nextPlayers,
          prizesByMachine: nextPrizesByMachine
        };

        if (machineId === state.activeMachineId) {
          payload.prizes = filteredPrizes;
        }

        return payload;
      });
    });

    socket.on('machine_prizes_reset', ({ machineId, prizes }) => {
      set((state) => {
        const nextPrizesByMachine = { ...state.prizesByMachine, [machineId]: prizes };
        let payload: any = { prizesByMachine: nextPrizesByMachine };
        if (machineId === state.activeMachineId) {
          payload.prizes = prizes;
        }
        return payload;
      });
    });

    socket.on('machine_turn_start', ({ machineId, activePlayer, turnEndTime, clawState, queue }) => {
      set((state) => {
        const nextActivePlayerByMachine = { ...state.activePlayerByMachine, [machineId]: activePlayer };
        const nextTurnEndTimeByMachine = { ...state.turnEndTimeByMachine, [machineId]: turnEndTime };
        const nextClawStateByMachine = { ...state.clawStateByMachine, [machineId]: clawState };
        const nextQueueByMachine = { ...state.queueByMachine, [machineId]: queue };
        
        let payload: any = {
          activePlayerByMachine: nextActivePlayerByMachine,
          turnEndTimeByMachine: nextTurnEndTimeByMachine,
          clawStateByMachine: nextClawStateByMachine,
          queueByMachine: nextQueueByMachine
        };

        if (machineId === state.activeMachineId) {
          payload.activePlayer = activePlayer;
          payload.turnEndTime = turnEndTime;
          payload.clawState = clawState;
          payload.queue = queue;
          payload.gameOver = activePlayer ? null : state.gameOver;
        }

        return payload;
      });
    });

    socket.on('machine_game_over', ({ machineId, winner, players }) => {
      set((state) => {
        const nextGameOverByMachine = { ...state.gameOverByMachine, [machineId]: { winner, players } };
        let payload: any = { gameOverByMachine: nextGameOverByMachine };
        if (machineId === state.activeMachineId) {
          payload.gameOver = { winner, players };
        }
        return payload;
      });
    });

    socket.on('force_drop', () => {
      if (get().activePlayer === get().myId) {
        window.dispatchEvent(new CustomEvent('force_drop'));
      }
    });

    set({ socket });
  },

  join: (name) => get().socket?.emit('join', name),
  joinQueue: () => get().socket?.emit('join_queue'),
  switchMachine: (machineId) => {
    set((state) => {
      const prizes = state.prizesByMachine[machineId] || [];
      const clawState = state.clawStateByMachine[machineId] || { x: 0, y: 8, z: 0, state: 'idle', prongsClosed: false, grabbedPrizeId: null };
      const activePlayer = state.activePlayerByMachine[machineId] || null;
      const turnEndTime = state.turnEndTimeByMachine[machineId] || 0;
      const queue = state.queueByMachine[machineId] || [];
      const gameOver = state.gameOverByMachine[machineId] || null;

      state.socket?.emit('switch_machine', machineId);

      return {
        activeMachineId: machineId,
        prizes,
        clawState,
        activePlayer,
        turnEndTime,
        queue,
        gameOver
      };
    });
  },
  updateClaw: (data) => {
    set((state) => ({ clawState: { ...state.clawState, ...data } }));
    get().socket?.emit('claw_update', data);
  },
  updatePrizes: (data) => get().socket?.emit('prizes_update', data),
  capturePrize: (prizeId) => get().socket?.emit('prize_captured', prizeId),
  endTurn: () => get().socket?.emit('turn_end')
}));
