// 2026 寫信馬拉松｜純 Web Audio API 溫馨 Lo-Fi 輕音樂即時合成引擎
// 100% 原創演算法合成、零版權風險、免外部音檔、離線與線上皆可穩定播放

(function (global) {
    let ctx = null;
    let masterGain = null;
    let vinylSource = null;
    let vinylGain = null;
    let loopTimer = null;
    let isPlaying = false;
    let stepIndex = 0;
    let barIndex = 0;
    let volume = 0.45;
    const listeners = new Set();

    // 74 BPM（16分音符步進，帶輕微 Lo-Fi 搖擺）
    const BPM = 74;
    const STEP_MS = (60 / BPM / 4) * 1000;

    // 溫馨療癒爵士七和弦進行（Fmaj7 -> Em7 -> Dm7 -> Cmaj7 -> Am7 -> Fmaj7 -> Dm9 -> G13）
    const CHORD_PROGRESSION = [
        { bass: 174.61, notes: [261.63, 329.63, 392.00, 440.00] }, // Fmaj7
        { bass: 164.81, notes: [246.94, 293.66, 392.00, 493.88] }, // Em7
        { bass: 146.83, notes: [261.63, 329.63, 349.23, 440.00] }, // Dm9
        { bass: 130.81, notes: [246.94, 293.66, 329.63, 392.00] }, // Cmaj9
        { bass: 110.00, notes: [261.63, 329.63, 392.00, 493.88] }, // Am9
        { bass: 174.61, notes: [220.00, 261.63, 329.63, 392.00] }, // Fmaj9
        { bass: 146.83, notes: [261.63, 349.23, 440.00, 523.25] }, // Dm7
        { bass: 196.00, notes: [246.94, 293.66, 329.63, 349.23] }  // G13
    ];

    // 溫柔五聲音階點綴音（C 大調五聲音階）
    const MELODY_POOL = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];

    function notify() {
        listeners.forEach(fn => {
            try { fn(isPlaying, volume); } catch (e) {}
        });
    }

    function ensureAudioContext() {
        if (!ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            ctx = new AudioCtx();
            masterGain = ctx.createGain();
            masterGain.gain.setValueAtTime(volume, ctx.currentTime);

            // 溫暖低通母線濾波，營造 Lo-Fi 溫潤包覆感
            const masterFilter = ctx.createBiquadFilter();
            masterFilter.type = 'lowpass';
            masterFilter.frequency.setValueAtTime(2400, ctx.currentTime);
            masterFilter.Q.setValueAtTime(0.6, ctx.currentTime);

            masterGain.connect(masterFilter);
            masterFilter.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
    }

    // 淡淡的黑膠唱盤暖底噪
    function startVinylNoise() {
        if (!ctx || vinylSource) return;
        const bufferSize = ctx.sampleRate * 3;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            const white = (Math.random() * 2 - 1) * 0.014;
            const crackle = Math.random() > 0.9992 ? (Math.random() * 0.14 - 0.07) : 0;
            data[i] = white + crackle;
        }
        vinylSource = ctx.createBufferSource();
        vinylSource.buffer = buffer;
        vinylSource.loop = true;

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1600, ctx.currentTime);
        bp.Q.setValueAtTime(0.8, ctx.currentTime);

        vinylGain = ctx.createGain();
        vinylGain.gain.setValueAtTime(0.18, ctx.currentTime);

        vinylSource.connect(bp);
        bp.connect(vinylGain);
        vinylGain.connect(masterGain);
        vinylSource.start();
    }

    function stopVinylNoise() {
        if (vinylSource) {
            try { vinylSource.stop(); } catch (e) {}
            try { vinylSource.disconnect(); } catch (e) {}
            vinylSource = null;
        }
    }

    // 溫暖電鋼琴單音（Rhodes 風格：正弦波＋微三角泛音＋磁帶微飄移）
    function playElectricPianoNote(freq, time, duration, gainPeak = 0.09) {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        const lp = ctx.createBiquadFilter();

        // 輕微 Lo-Fi 磁帶音高微飄移
        const detuneCents = (Math.random() - 0.5) * 7;
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(freq, time);
        osc1.detune.setValueAtTime(detuneCents, time);

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 2, time);
        osc2.detune.setValueAtTime(detuneCents + 2, time);

        const osc2Gain = ctx.createGain();
        osc2Gain.gain.setValueAtTime(0.12, time);

        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1350, time);

        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(gainPeak, time + 0.045);
        gain.gain.exponentialRampToValueAtTime(gainPeak * 0.45, time + duration * 0.45);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

        osc1.connect(lp);
        osc2.connect(osc2Gain);
        osc2Gain.connect(lp);
        lp.connect(gain);
        gain.connect(masterGain);

        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + duration + 0.05);
        osc2.stop(time + duration + 0.05);
    }

    // 溫潤低音 Bass
    function playWarmBass(freq, time, duration) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq / 2, time);

        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(0.16, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(time);
        osc.stop(time + duration + 0.05);
    }

    // 柔和 Lo-Fi 大鼓（Kick）
    function playSoftKick(time) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(118, time);
        osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);

        gain.gain.setValueAtTime(0.24, time);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);

        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(time);
        osc.stop(time + 0.24);
    }

    // 輕脆低通小鼓（Soft Snare / Brush）
    function playSoftSnare(time) {
        const len = Math.floor(ctx.sampleRate * 0.14);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.3));

        const src = ctx.createBufferSource();
        src.buffer = buf;

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1750, time);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.11, time);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);

        src.connect(lp);
        lp.connect(gain);
        gain.connect(masterGain);
        src.start(time);
    }

    // 細緻搖擺踩鈸（Soft Hi-Hat）
    function playSoftHat(time, accent = false) {
        const len = Math.floor(ctx.sampleRate * 0.045);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));

        const src = ctx.createBufferSource();
        src.buffer = buf;

        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(4500, time);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(accent ? 0.042 : 0.022, time);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);

        src.connect(hp);
        hp.connect(gain);
        gain.connect(masterGain);
        src.start(time);
    }

    function tick() {
        if (!isPlaying || !ctx) return;
        const now = ctx.currentTime + 0.03;
        const stepInBar = stepIndex % 16;
        const swingOffset = (stepInBar % 2 === 1) ? 0.018 : 0;
        const t = now + swingOffset;

        const chord = CHORD_PROGRESSION[barIndex % CHORD_PROGRESSION.length];

        // 第 0 拍：柔和刷出整個七和弦 + 溫潤低音
        if (stepInBar === 0) {
            playWarmBass(chord.bass, t, 2.8);
            chord.notes.forEach((n, i) => {
                playElectricPianoNote(n, t + i * 0.032, 3.0, 0.072);
            });
        }

        // 第 10 拍偶爾輕輕補一次和弦回聲
        if (stepInBar === 10 && barIndex % 2 === 0) {
            chord.notes.slice(1).forEach((n, i) => {
                playElectricPianoNote(n, t + i * 0.025, 1.3, 0.038);
            });
        }

        // Lo-Fi 柔和節奏鼓組
        if (stepInBar === 0 || stepInBar === 10 || (stepInBar === 7 && barIndex % 2 === 1)) {
            playSoftKick(t);
        }
        if (stepInBar === 4 || stepInBar === 12) {
            playSoftSnare(t);
        }
        if (stepInBar % 2 === 0) {
            playSoftHat(t, stepInBar % 4 === 2);
        }

        // 溫柔星光感高音點綴
        if ((stepInBar === 6 || stepInBar === 14) && Math.random() < 0.62) {
            const note = MELODY_POOL[Math.floor(Math.random() * MELODY_POOL.length)];
            playElectricPianoNote(note, t, 1.4, 0.042);
        }

        stepIndex++;
        if (stepIndex % 16 === 0) {
            barIndex++;
        }
    }

    function start() {
        ensureAudioContext();
        if (isPlaying) return;
        isPlaying = true;
        startVinylNoise();
        tick();
        loopTimer = setInterval(tick, STEP_MS);
        notify();
    }

    function stop() {
        isPlaying = false;
        if (loopTimer) {
            clearInterval(loopTimer);
            loopTimer = null;
        }
        stopVinylNoise();
        notify();
    }

    function toggle() {
        if (isPlaying) stop();
        else start();
        return isPlaying;
    }

    function setVolume(v) {
        volume = Math.max(0, Math.min(1, Number(v)));
        if (masterGain && ctx) {
            masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.05);
        }
        notify();
    }

    function onChange(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
    }

    global.LofiMusicPlayer = {
        start,
        stop,
        toggle,
        setVolume,
        isPlaying: () => isPlaying,
        onChange
    };
})(window);
