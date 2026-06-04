/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useGameStore } from '../store';
import { Users, Trophy, Play, Clock, Info, ListOrdered, Sparkles, Volume2, VolumeX, Heart, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';

export const UI = () => {
  const { connected, players, queue, activePlayer, turnEndTime, myId, join, joinQueue, gameOver, activeMachineId, switchMachine } = useGameStore();
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  
  // Custom states for his daughter
  const [kidsMode, setKidsMode] = useState(() => localStorage.getItem('kids_mode') === 'true');
  const [muted, setMuted] = useState(() => sounds.getMuted());

  const DISALLOW_LIST = new Set([
    'ASS', 'CUM', 'FAG', 'FUK', 'FUQ', 'GAY', 'JEW', 'JIZ', 'KKK', 'SEX', 'TIT', 'VAG', 'WAP', 'WTF', 'WTG', 'DIK', 'COK', 'FUC', 'FUX', 'NIG', 'NGR', 'BCH', 'BIT', 'HOE', 'SLT', 'CUN', 'KYS'
  ]);

  const machineList = [
    { id: 0, logo: '🍰', name: '美食天堂', color: 'from-orange-400 to-red-400' },
    { id: 1, logo: '🧸', name: '玩具乐园', color: 'from-emerald-400 to-teal-400' },
    { id: 2, logo: '🐼', name: '萌宠王国', color: 'from-amber-400 to-orange-500' },
    { id: 3, logo: '🐳', name: '深海探险', color: 'from-blue-400 to-cyan-400' },
    { id: 4, logo: '🚀', name: '星际太空', color: 'from-purple-500 to-indigo-500' },
    { id: 5, logo: '💎', name: '秘宝魔法', color: 'from-pink-400 to-fuchsia-400' }
  ];

  const handleJoin = () => {
    const finalName = name.toUpperCase();
    if (finalName.length !== 3) {
      setNameError('Name must be exactly 3 letters');
      return;
    }
    if (!/^[A-Z]{3}$/.test(finalName)) {
      setNameError('Name must contain only letters');
      return;
    }
    if (DISALLOW_LIST.has(finalName)) {
      setNameError('This name is not allowed');
      return;
    }
    setNameError('');
    join(finalName);
  };
  const [activeTab, setActiveTab] = useState<'play' | 'leaderboard' | 'legend'>('play');

  const me = players[myId || ''];
  const isActive = activePlayer === myId && myId !== null;

  // Auto-join with default alias 'CLW'
  useEffect(() => {
    if (connected && myId && !me) {
      join('CLW');
    }
  }, [connected, myId, me, join]);

  // Auto-start active machine stream
  useEffect(() => {
    if (me && !activePlayer) {
      joinQueue();
    }
  }, [me, activePlayer, joinQueue]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (activePlayer && turnEndTime) {
        setTimeLeft(Math.max(0, Math.ceil((turnEndTime - Date.now()) / 1000)));
      }
    }, 100);
    return () => clearInterval(interval);
  }, [activePlayer, turnEndTime]);

  // Listen for prize captured events and mute updates
  useEffect(() => {
    const handleCaptured = () => {
      // Play victory chime!
      sounds.playSuccess();

      // Trigger beautiful multi-angle particle explosion
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });

      setTimeout(() => {
        confetti({
          particleCount: 100,
          angle: 60,
          spread: 60,
          origin: { x: 0, y: 0.8 }
        });
        confetti({
          particleCount: 100,
          angle: 120,
          spread: 60,
          origin: { x: 1, y: 0.8 }
        });
      }, 300);
    };

    const handleMuteChanged = (e: any) => {
      setMuted(e.detail.muted);
    };

    window.addEventListener('prize_captured_confetti', handleCaptured);
    window.addEventListener('game_mute_changed', handleMuteChanged);
    
    return () => {
      window.removeEventListener('prize_captured_confetti', handleCaptured);
      window.removeEventListener('game_mute_changed', handleMuteChanged);
    };
  }, []);

  if (!connected) {
    return <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-white font-mono">Connecting to Arcade...</div>;
  }

  if (!me) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
        <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full border border-gray-100 text-center flex flex-col items-center justify-center">
          <h1 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">NEON CLAW</h1>
          <p className="text-gray-500 font-medium mb-6">连接至娃娃机极速通道中...</p>
          <div className="w-10 h-10 border-4 border-[#4285F4] border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between font-sans">
      {/* Top Bar */}
      <div className="flex justify-between items-start">
        <div className="bg-white/90 backdrop-blur-md shadow-lg rounded-3xl p-5 pointer-events-auto w-80 border border-gray-100 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight mb-1">NEON CLAW</h1>
            <div className="flex items-center gap-2 text-gray-700 text-xs font-medium bg-gray-100/80 px-2 py-1 rounded-lg w-fit">
              <Users size={12} className="text-[#4285F4]" /> {Object.keys(players).length} Online
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-bold">{isActive ? 'Current Score' : 'High Score'}</div>
            <div className="text-3xl font-black text-[#34A853] leading-none">{isActive ? (me.currentScore || 0) : me.score}</div>
          </div>
        </div>

        {/* Right Panel (Consolidated) */}
        <div className="bg-white/90 backdrop-blur-md shadow-lg rounded-3xl p-5 w-80 pointer-events-auto border border-gray-100 flex flex-col max-h-[calc(100vh-200px)] animate-fade-in">
          
          {/* Kids Magic Settings */}
          <div className="mb-3.5 p-3 rounded-2xl bg-pink-50/50 border border-pink-100 flex flex-col gap-2 shadow-2xs">
            <div className="flex items-center gap-1.5 text-[11px] font-black text-pink-600 uppercase tracking-wide">
              <Sparkles size={13} className="animate-pulse text-pink-500" />
              <span>🧸 专属好运魔法 (For Daughter)</span>
            </div>
            
            <div className="flex gap-2">
              {/* Kids Mode Toggle */}
              <button
                onClick={() => {
                  const target = !kidsMode;
                  setKidsMode(target);
                  localStorage.setItem('kids_mode', String(target));
                  sounds.playToggle();
                }}
                className={`flex-1 py-1 px-2.5 rounded-xl border flex items-center justify-between gap-1 text-[10px] font-bold cursor-pointer transition-all select-none active:scale-[0.97] ${
                  kidsMode
                    ? "bg-pink-500 border-pink-400 text-white shadow-xs"
                    : "bg-white border-gray-200 text-gray-400 hover:text-gray-600"
                }`}
              >
                <div className="flex items-center gap-1 leading-none">
                  <span>✨</span>
                  <span>100% 必定抓中</span>
                </div>
                <div className={`w-5 h-3 rounded-full flex items-center p-0.5 transition-all ${kidsMode ? "bg-white justify-end" : "bg-gray-250 justify-start"}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${kidsMode ? "bg-pink-500" : "bg-gray-400"}`} />
                </div>
              </button>
              
              {/* Sound Toggle */}
              <button
                onClick={() => {
                  const currentlyMuted = sounds.toggleMute();
                  setMuted(currentlyMuted);
                }}
                className={`py-1 px-2.5 rounded-xl border flex items-center gap-1 text-[10px] font-bold cursor-pointer transition-all select-none active:scale-[0.97] ${
                  !muted
                    ? "bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100"
                    : "bg-gray-50 border-gray-200 text-gray-400"
                }`}
                title={muted ? "开启声音" : "静音"}
              >
                {!muted ? <Volume2 size={12} className="text-indigo-500" /> : <VolumeX size={12} />}
                <span>{!muted ? "声音" : "静音"}</span>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-4 bg-gray-100/50 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('play')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${activeTab === 'play' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Play size={14} className={activeTab === 'play' ? 'text-[#4285F4]' : ''} /> Play
            </button>
            <button 
              onClick={() => setActiveTab('leaderboard')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${activeTab === 'leaderboard' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Trophy size={14} className={activeTab === 'leaderboard' ? 'text-[#FBBC04]' : ''} /> Top
            </button>
            <button 
              onClick={() => setActiveTab('legend')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${activeTab === 'legend' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Info size={14} className={activeTab === 'legend' ? 'text-[#34A853]' : ''} /> Info
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto min-h-[200px]">
            {activeTab === 'leaderboard' && (
              <div className="space-y-3">
                {Object.values(players).sort((a: any, b: any) => b.score - a.score).slice(0, 10).map((p: any, i) => (
                  <div key={p.id} className="flex justify-between items-center text-xs">
                    <span className="font-bold flex items-center gap-1.5" style={{ color: p.color }}>
                      <span className="text-gray-400 text-[10px] w-3">{i+1}.</span> 
                      {p.name} 
                      {p.id === myId && <span className="text-[8px] bg-gray-150 text-gray-500 px-1 py-0.5 rounded ml-0.5">YOU</span>}
                      {p.machineId !== undefined && (
                        <span className="text-[9px] text-gray-500 bg-gray-100 px-1 py-0.5 rounded flex items-center gap-0.5 border border-gray-200/40">
                          {machineList[p.machineId]?.logo} {machineList[p.machineId]?.name}
                        </span>
                      )}
                    </span>
                    <span className="font-bold text-gray-900">{p.score}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'play' && (
              <div className="flex flex-col h-full">
                <div className="mb-4 p-4 bg-gradient-to-b from-blue-50/50 to-indigo-50/30 rounded-xl border border-blue-100 flex-1 flex flex-col items-center justify-center text-center">
                  <div className="text-xs text-blue-600 mb-2 font-black uppercase tracking-wider">无限制畅玩模式 (Unlimited Mode)</div>
                  <div className="font-black text-5xl text-[#4285F4] mb-3 select-none">∞</div>
                  <div className="text-sm font-semibold text-gray-700 mb-4">不限时！随时可以抓取！</div>
                  <div className="bg-white/90 px-4 py-3 rounded-xl text-xs font-bold text-gray-600 border border-blue-100 shadow-sm flex flex-col items-center gap-2.5 w-full">
                    <div className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest border-b border-gray-100 pb-1 w-full text-center">操作方式 / ACTIONS</div>
                    <div className="flex justify-between items-center w-full px-2 text-[11px]">
                      <span className="text-gray-400">前后左右:</span>
                      <span className="font-mono text-gray-800 bg-gray-50 border px-1.5 py-0.5 rounded shadow-2xs font-bold">W A S D / ↑↓←→</span>
                    </div>
                    <div className="flex justify-between items-center w-full px-2 text-[11px]">
                      <span className="text-gray-400">放下爪子:</span>
                      <span className="font-mono text-gray-800 bg-gray-50 border px-3 py-0.5 rounded shadow-2xs font-black">空格键 SPACE</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'legend' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Points Rules (Value)</h2>
                  <div className="space-y-2">
                    {activeMachineId === 0 && (
                      <>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-bold">🍰 榴莲/西瓜/巧克力</span>
                          <span className="bg-orange-100 text-orange-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 3 • 90 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-medium">🍩 牛奶/甜甜圈/葡萄</span>
                          <span className="bg-yellow-100 text-yellow-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 2 • 60 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-gray-500">🍎 面包/苹果/草莓/香蕉</span>
                          <span className="bg-gray-100 text-gray-600 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 1 • 30 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-yellow-600 font-black">🌟 金苹果 (Mascot)</span>
                          <span className="bg-amber-100 text-amber-700 font-black px-1.5 py-0.5 rounded text-[10px]">RARE • 150 pts</span>
                        </div>
                      </>
                    )}
                    {activeMachineId === 1 && (
                      <>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-bold">🏎️ 玩具车/化妆盒</span>
                          <span className="bg-orange-100 text-orange-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 3 • 90 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-medium">🔫 玩具枪/钱包</span>
                          <span className="bg-yellow-100 text-yellow-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 2 • 60 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-gray-500">🧸 玩偶/小镜子/梳子</span>
                          <span className="bg-gray-100 text-gray-600 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 1 • 30 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-yellow-600 font-black">🏆 金色奖杯 (Mascot)</span>
                          <span className="bg-amber-100 text-amber-700 font-black px-1.5 py-0.5 rounded text-[10px]">RARE • 150 pts</span>
                        </div>
                      </>
                    )}
                    {activeMachineId === 2 && (
                      <>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-bold">🐼 熊猫</span>
                          <span className="bg-orange-100 text-orange-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 3 • 90 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-medium">🐯 老虎/考拉</span>
                          <span className="bg-yellow-100 text-yellow-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 2 • 60 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-gray-550">🐰 兔子/猴子/棕熊</span>
                          <span className="bg-gray-100 text-gray-600 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 1 • 30 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-[#34A853] font-black">🤖 经典Bugdroid</span>
                          <span className="bg-[#34A853]/10 text-[#34a853] font-black px-1.5 py-0.5 rounded text-[10px]">RARE • 150 pts</span>
                        </div>
                      </>
                    )}
                    {activeMachineId === 3 && (
                      <>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-bold">🐳 鲸鱼/鲨鱼</span>
                          <span className="bg-orange-100 text-orange-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 3 • 90 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-medium">🐙 章鱼/螃蟹</span>
                          <span className="bg-yellow-100 text-yellow-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 2 • 60 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-gray-550">🐢 乌龟/海星</span>
                          <span className="bg-gray-100 text-gray-600 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 1 • 30 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-yellow-600 font-black">🐚 黄金珍珠 (Mascot)</span>
                          <span className="bg-amber-100 text-amber-700 font-black px-1.5 py-0.5 rounded text-[10px]">RARE • 150 pts</span>
                        </div>
                      </>
                    )}
                    {activeMachineId === 4 && (
                      <>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-bold">👩‍🚀 宇航员/飞碟</span>
                          <span className="bg-orange-100 text-orange-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 3 • 90 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-medium">🚀 火箭/机器人</span>
                          <span className="bg-yellow-100 text-yellow-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 2 • 60 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-gray-550">🪐 星球/外星人</span>
                          <span className="bg-gray-100 text-gray-600 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 1 • 30 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-red-600 font-black">💥 超新星核 (Mascot)</span>
                          <span className="bg-red-100 text-red-700 font-black px-1.5 py-0.5 rounded text-[10px]">RARE • 150 pts</span>
                        </div>
                      </>
                    )}
                    {activeMachineId === 5 && (
                      <>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-bold">🧰 宝箱/皇冠</span>
                          <span className="bg-orange-100 text-orange-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 3 • 90 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 font-medium">🪄 魔法杖/钻石</span>
                          <span className="bg-yellow-100 text-yellow-700 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 2 • 60 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-gray-550">💎 蓝宝石/红宝石</span>
                          <span className="bg-gray-100 text-gray-600 font-extrabold px-1.5 py-0.5 rounded text-[10px]">Tier 1 • 30 pts</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-700">
                          <span className="flex items-center gap-2 text-purple-600 font-black">🔮 魔法星珠 (Mascot)</span>
                          <span className="bg-purple-100 text-purple-700 font-black px-1.5 py-0.5 rounded text-[10px]">RARE • 150 pts</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Color Spark Bonus</h2>
                  <div className="grid grid-cols-2 gap-y-2 text-xs font-medium text-gray-700">
                    <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-[#FBBC04] shadow-sm"></div> Yellow: +20 pts</div>
                    <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-[#EA4335] shadow-sm"></div> Red: +10 pts</div>
                    <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-[#34A853] shadow-sm"></div> Green: +5 pts</div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 pb-1">
                  <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Claw Physics (硬核抓取物理)</h2>
                  <div className="space-y-1.5 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>抓取时为空概率:</span>
                      <span className="font-extrabold text-indigo-600">10%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>途中意外掉落率:</span>
                      <span className="font-extrabold text-rose-500">20%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Floating Machine Selector */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-auto bg-white/95 backdrop-blur-md px-6 py-4 rounded-[2rem] shadow-xl border border-gray-100 flex gap-4 items-center max-w-[95vw] overflow-x-auto scrollbar-none animate-slide-up">
        <div className="text-gray-400 text-[10px] font-black uppercase tracking-wider pr-3 border-r border-gray-150 mr-1 shrink-0">
          Swapping Machines
        </div>
        <div className="flex gap-2">
          {machineList.map((m) => {
            const isSelected = m.id === activeMachineId;
            return (
              <button
                key={m.id}
                onClick={() => switchMachine(m.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-black text-xs transition-all cursor-pointer select-none active:scale-[0.96] ${
                  isSelected
                    ? `bg-gradient-to-r ${m.color} text-white border-transparent shadow-md scale-102`
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-250/60'
                }`}
              >
                <span className="text-sm leading-none">{m.logo}</span>
                <span>{m.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Game Over Modal */}
      {gameOver && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm pointer-events-auto">
          <div className="bg-white p-8 rounded-[2rem] shadow-2xl max-w-md w-full text-center border border-gray-100 animate-scale-up">
            <h2 className="text-5xl font-black mb-3 text-gray-900">
              TIME'S UP!
            </h2>
            <p className="text-lg text-gray-600 mb-8 font-medium">
              You scored <span className="font-bold text-[#34A853]">{gameOver.winner?.currentScore || 0}</span> points!
            </p>
            
            <div className="space-y-2 mb-8 text-left bg-gray-50 p-5 rounded-2xl border border-gray-100">
              {gameOver.players.slice(0, 5).map((p: any, i: number) => (
                <div key={p.id} className="flex justify-between items-center p-2 rounded-xl hover:bg-white transition-colors">
                  <span className="font-bold flex items-center gap-3" style={{ color: p.color }}>
                    <span className="text-gray-400 text-sm">{i + 1}.</span> 
                    {p.name} {p.id === myId ? <span className="text-[10px] uppercase font-bold bg-gray-200 px-2 py-0.5 rounded-full text-gray-600 ml-1">You</span> : ''}
                    {p.machineId !== undefined && (
                      <span className="text-[9px] text-gray-500 bg-white border border-gray-200 px-1 py-0.5 rounded">
                        {machineList[p.machineId]?.logo} {machineList[p.machineId]?.name}
                      </span>
                    )}
                  </span>
                  <span className="text-gray-900 font-black">{p.score}</span>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => useGameStore.setState({ gameOver: null })}
              className="w-full py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-gray-800 transition-all active:scale-[0.98] cursor-pointer"
            >
              Close & Keep Playing
            </button>
          </div>
        </div>
      )}


    </div>
  );
};
