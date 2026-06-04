/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundSystem {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = localStorage.getItem('game_muted') === 'true';

  constructor() {
    // Lazy initialized on first user interaction
  }

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMute(muted: boolean) {
    this.isMuted = muted;
    localStorage.setItem('game_muted', muted ? 'true' : 'false');
    // Dispatch event to sync UI states
    window.dispatchEvent(new CustomEvent('game_mute_changed', { detail: { muted } }));
  }

  getMuted() {
    return this.isMuted;
  }

  toggleMute() {
    this.setMute(!this.isMuted);
    return this.isMuted;
  }

  playCoin() {
    if (this.isMuted) return;
    try {
      this.init();
      const ctx = this.ctx!;
      const now = ctx.currentTime;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(880.00, now + 0.08); // A5
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.38);
    } catch (e) {
      console.warn("Audio Context block or unsupported", e);
    }
  }

  playMove() {
    if (this.isMuted) return;
    try {
      this.init();
      const ctx = this.ctx!;
      const now = ctx.currentTime;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.setValueAtTime(100, now + 0.08);
      
      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.1);
    } catch (e) {
      // Ignored
    }
  }

  playGrab() {
    if (this.isMuted) return;
    try {
      this.init();
      const ctx = this.ctx!;
      const now = ctx.currentTime;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(261.63, now); // C4
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.4); // E5
      
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.46);
    } catch (e) {
      // Ignored
    }
  }

  playSuccess() {
    if (this.isMuted) return;
    try {
      this.init();
      const ctx = this.ctx!;
      const now = ctx.currentTime;
      
      // Upward sparkle bells: C major pentatonic
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; 
      
      notes.forEach((freq, idx) => {
        const time = now + idx * 0.07;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        
        gain.gain.setValueAtTime(0.08, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(time);
        osc.stop(time + 0.27);
      });
    } catch (e) {
      // Ignored
    }
  }

  playToggle() {
    if (this.isMuted) return;
    try {
      this.init();
      const ctx = this.ctx!;
      const now = ctx.currentTime;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440.00, now);
      osc.frequency.setValueAtTime(554.37, now + 0.05);
      
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.16);
    } catch (e) {
      // Ignored
    }
  }
}

export const sounds = new SoundSystem();
