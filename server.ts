/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import express from 'express';
import { createServer as createViteServer } from 'vite';
import { Server } from 'socket.io';
import http from 'http';
import { v4 as uuidv4 } from 'uuid';

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: '*' }
  });

  // Game State
  const players: Record<string, any> = {};
  let playerCount = 0;

  const MACHINE_COUNT = 6;
  const prizesByMachine: Record<number, any[]> = {};
  const clawStateByMachine: Record<number, any> = {};
  const activePlayerByMachine: Record<number, string | null> = {};
  const turnEndTimeByMachine: Record<number, number> = {};
  const queueByMachine: Record<number, string[]> = {};

  const machinePrizePools: Record<number, string[]> = {
    0: ['bread', 'apple', 'strawberry', 'banana', 'durian', 'milk', 'chocolate', 'donut', 'grapes', 'orange', 'watermelon'],
    1: ['toycar', 'toygun', 'doll', 'mirror', 'comb', 'wallet', 'makeup'],
    2: ['panda', 'rabbit', 'monkey', 'bear', 'koala', 'tiger'],
    3: ['whale', 'shark', 'starfish', 'crab', 'octopus', 'turtle'],
    4: ['planet', 'astronaut', 'rocket', 'ufo', 'robot', 'alien'],
    5: ['ruby', 'sapphire', 'diamond', 'wand', 'chest', 'crown']
  };

  const prizeMultipliers: Record<string, number> = {
    // Machine 0
    'durian': 3, 'watermelon': 3, 'chocolate': 3,
    'milk': 2, 'donut': 2, 'grapes': 2,
    'bread': 1, 'apple': 1, 'strawberry': 1, 'banana': 1, 'orange': 1,
    // Machine 1
    'toycar': 3, 'makeup': 3,
    'toygun': 2, 'wallet': 2,
    'doll': 1, 'mirror': 1, 'comb': 1,
    // Machine 2
    'panda': 3,
    'tiger': 2, 'koala': 2,
    'rabbit': 1, 'monkey': 1, 'bear': 1,
    // Machine 3
    'whale': 3, 'shark': 3,
    'octopus': 2, 'crab': 2,
    'starfish': 1, 'turtle': 1,
    // Machine 4
    'astronaut': 3, 'ufo': 3,
    'rocket': 2, 'robot': 2,
    'planet': 1, 'alien': 1,
    // Machine 5
    'chest': 3, 'crown': 3,
    'wand': 2, 'diamond': 2, 'ruby': 1, 'sapphire': 1
  };

  const colors = ['#FBBC04', '#EA4335', '#34A853', '#E37400', '#9AA0A6'];

  const DISALLOW_LIST = new Set([
    'ASS', 'CUM', 'FAG', 'FUK', 'FUQ', 'GAY', 'JEW', 'JIZ', 'KKK', 'SEX', 'TIT', 'VAG', 'WAP', 'WTF', 'WTG', 'DIK', 'COK', 'FUC', 'FUX', 'NIG', 'NGR', 'BCH', 'BIT', 'HOE', 'SLT', 'CUN', 'KYS'
  ]);
  
  function initPrizes(m: number) {
    prizesByMachine[m] = [];
    const pool = machinePrizePools[m];
    // Increase size of item list nicely, with 32 regular items + 2 mascots = 34 items
    for(let i=0; i<32; i++) {
      let x = (Math.random()-0.5)*7.5;
      let z = (Math.random()-0.5)*7.5;
      // Avoid chute area (x: -5 to -2, z: 2 to 5)
      if (x < -1.8 && z > 1.8) {
        x += 3.5;
      }
      
      const type = pool[Math.floor(Math.random() * pool.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const mult = prizeMultipliers[type] || 1;
      
      let colorBonus = 0;
      if (color === '#FBBC04') colorBonus = 20;
      else if (color === '#EA4335') colorBonus = 10;
      else if (color === '#34A853') colorBonus = 5;

      const value = (mult * 30) + colorBonus;

      prizesByMachine[m].push({
        id: `prize_${uuidv4()}`,
        type,
        color,
        value,
        position: [x, Math.random()*3 + 1, z],
        rotation: [0,0,0,1]
      });
    }
    
    // Add 2 special high-value mascots per machine
    const mascots: Record<number, string> = {
      0: 'golden_apple',
      1: 'golden_trophy',
      2: 'bugdroid',
      3: 'golden_pearl',
      4: 'supernova',
      5: 'magic_orb'
    };

    const mascotColor: Record<number, string> = {
      0: '#fbbc04',
      1: '#fbbc04',
      2: '#34a853',
      3: '#fbbc04',
      4: '#ea4335',
      5: '#a29bfe'
    };

    for(let i=0; i<2; i++) {
      let x = (Math.random()-0.5)*7.5;
      let z = (Math.random()-0.5)*7.5;
      if (x < -1.8 && z > 1.8) x += 3.5;
      
      prizesByMachine[m].push({
        id: `prize_mascot_${uuidv4()}`,
        type: mascots[m],
        color: mascotColor[m],
        value: 150,
        position: [x, Math.random()*2 + 4, z],
        rotation: [0,0,0,1]
      });
    }
  }

  // Initialize all 6 machines
  for (let m = 0; m < MACHINE_COUNT; m++) {
    prizesByMachine[m] = [];
    clawStateByMachine[m] = { x: 0, y: 8, z: 0, state: 'idle', prongsClosed: false, grabbedPrizeId: null };
    activePlayerByMachine[m] = null;
    turnEndTimeByMachine[m] = 0;
    queueByMachine[m] = [];
    initPrizes(m);
  }

  function startGame(playerId: string, m: number) {
    activePlayerByMachine[m] = playerId;
    turnEndTimeByMachine[m] = Date.now() + 60000; // 1 minute
    clawStateByMachine[m] = { x: 0, y: 8, z: 0, state: 'idle', prongsClosed: false, grabbedPrizeId: null };
    if (players[playerId]) {
      players[playerId].currentScore = 0; // Reset current score for new game
      io.emit('players_update', players);
    }
    initPrizes(m); // Reset prizes for the new game
    io.emit('machine_prizes_reset', { machineId: m, prizes: prizesByMachine[m] });
    io.emit('machine_turn_start', { 
      machineId: m,
      activePlayer: playerId, 
      turnEndTime: turnEndTimeByMachine[m], 
      clawState: clawStateByMachine[m], 
      queue: queueByMachine[m] 
    });
  }

  function endGame(m: number) {
    const actPl = activePlayerByMachine[m];
    if (actPl !== null) {
      const sortedPlayers = Object.values(players).sort((a, b) => b.score - a.score);
      io.emit('machine_game_over', { machineId: m, winner: players[actPl], players: sortedPlayers });
    }
    activePlayerByMachine[m] = null;
    io.emit('machine_turn_start', { machineId: m, activePlayer: null, queue: queueByMachine[m] });
  }

  setInterval(() => {
    for (let m = 0; m < MACHINE_COUNT; m++) {
      // Disallow turn timeout for No Time Limit Mode ("不要限时")
      // if (activePlayerByMachine[m] && Date.now() > turnEndTimeByMachine[m]) {
      //   endGame(m);
      // }
    }
  }, 1000);

  io.on('connection', (socket) => {
    // Send full machines status
    socket.emit('init_state', {
      players,
      prizesByMachine,
      clawStateByMachine,
      activePlayerByMachine,
      turnEndTimeByMachine,
      queueByMachine
    });

    socket.on('join', (name: string) => {
      let finalName = name.toUpperCase().slice(0, 3);
      if (finalName.length !== 3 || !/^[A-Z]{3}$/.test(finalName) || DISALLOW_LIST.has(finalName)) {
        playerCount++;
        finalName = `P${playerCount}`.slice(0, 3); // Fallback
      }
      
      players[socket.id] = {
        id: socket.id,
        name: finalName,
        score: 0,
        currentScore: 0,
        color: colors[Math.floor(Math.random() * colors.length)],
        machineId: 0 // Start on machine 0
      };
      io.emit('players_update', players);
    });

    socket.on('switch_machine', (m: number) => {
      if (players[socket.id]) {
        players[socket.id].machineId = m;
        io.emit('players_update', players);
        // Sync machine specific state back immediately
        socket.emit('machine_state_sync', {
          machineId: m,
          prizes: prizesByMachine[m],
          clawState: clawStateByMachine[m],
          activePlayer: activePlayerByMachine[m],
          turnEndTime: turnEndTimeByMachine[m],
          queue: queueByMachine[m]
        });
      }
    });

    socket.on('join_queue', () => {
      if (!players[socket.id]) return;
      const m = players[socket.id].machineId ?? 0;
      if (!activePlayerByMachine[m]) {
        startGame(socket.id, m);
      }
    });

    socket.on('claw_update', (data) => {
      const m = players[socket.id]?.machineId ?? 0;
      if (socket.id === activePlayerByMachine[m]) {
        clawStateByMachine[m] = { ...clawStateByMachine[m], ...data };
        socket.broadcast.emit('machine_claw_sync', { machineId: m, clawState: clawStateByMachine[m] });
      }
    });

    socket.on('prizes_update', (data) => {
      const m = players[socket.id]?.machineId ?? 0;
      const host = activePlayerByMachine[m];
      const playerIds = Object.keys(players).filter(id => players[id].machineId === m);
      const isPhysicsHost = socket.id === host || (!host && playerIds[0] === socket.id);
      
      if (isPhysicsHost) {
        data.forEach((update: any) => {
          const p = prizesByMachine[m].find(p => p.id === update.id);
          if (p) {
            p.position = update.position;
            p.rotation = update.rotation;
          }
        });
        socket.broadcast.emit('machine_prizes_sync', { machineId: m, updates: data });
      }
    });

    socket.on('prize_captured', (prizeId) => {
      const m = players[socket.id]?.machineId ?? 0;
      const host = activePlayerByMachine[m];
      const playerIds = Object.keys(players).filter(id => players[id].machineId === m);
      const isPhysicsHost = socket.id === host || (!host && playerIds[0] === socket.id);
      
      if (isPhysicsHost) {
        const index = prizesByMachine[m].findIndex(p => p.id === prizeId);
        if (index !== -1) {
          const prize = prizesByMachine[m][index];
          const targetPlayer = host;
          
          if (targetPlayer && players[targetPlayer]) {
            players[targetPlayer].currentScore = (players[targetPlayer].currentScore || 0) + prize.value;
            if (players[targetPlayer].currentScore > players[targetPlayer].score) {
              players[targetPlayer].score = players[targetPlayer].currentScore;
            }
            io.emit('machine_prize_removed', { 
              machineId: m, 
              prizeId, 
              playerId: targetPlayer, 
              score: players[targetPlayer].currentScore 
            });
          } else {
            io.emit('machine_prize_removed', { machineId: m, prizeId, playerId: null, score: null });
          }
          
          prizesByMachine[m].splice(index, 1);
          
          if (prizesByMachine[m].length < 10) {
            initPrizes(m);
            io.emit('machine_prizes_reset', { machineId: m, prizes: prizesByMachine[m] });
          }
        }
      }
    });

    socket.on('turn_end', () => {
      // No longer used
    });

    socket.on('disconnect', () => {
      for (let m = 0; m < MACHINE_COUNT; m++) {
        if (activePlayerByMachine[m] === socket.id) {
          endGame(m);
        }
      }
      delete players[socket.id];
      io.emit('players_update', players);
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  const PORT = 3000;
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
