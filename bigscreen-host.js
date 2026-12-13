// 2026 寫信馬拉松｜教室大螢幕背景常駐 P2P 收件模組
// 只要教室大螢幕開著 index.html（不論停在教學頁或 3D 蠟燭樹視圖），P2P 收件皆持續線上不斷線

(function (global) {
    const P2P_ROOM_SESSION_KEY = 'sxhs_w4r_2026_p2p_room_id';
    const P2P_ACTIVE_HOST_KEY = 'sxhs_w4r_2026_active_host_room';
    const P2P_ICE_CONFIG = {
        iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
            { urls: 'stun:stun2.l.google.com:19302' },
            { urls: 'stun:stun.cloudflare.com:3478' }
        ]
    };

    let hostPeer = null;
    let hostRoomId = '';
    let statusState = 'connecting'; // 'online' | 'connecting' | 'offline'
    let statusText = '正在啟動大螢幕 P2P 即時收件...';
    const statusListeners = new Set();
    const cardReceivedListeners = new Set();

    function getOrCreateRoomId() {
        let id = sessionStorage.getItem(P2P_ROOM_SESSION_KEY);
        if (!id) {
            const rand = Math.random().toString(36).slice(2, 6).toUpperCase() + Math.floor(10 + Math.random() * 89);
            id = `sxhs-w4r26-${rand}`;
            sessionStorage.setItem(P2P_ROOM_SESSION_KEY, id);
        }
        localStorage.setItem(P2P_ACTIVE_HOST_KEY, id);
        return id;
    }

    function emitStatus(state, text) {
        statusState = state;
        statusText = text;
        statusListeners.forEach(fn => {
            try { fn(state, text, hostRoomId); } catch (e) {}
        });
    }

    function emitCardReceived(card) {
        cardReceivedListeners.forEach(fn => {
            try { fn(card); } catch (e) {}
        });
    }

    function startHost() {
        // 若目前網址帶 ?room= 代表是學生手機掃碼進入，不啟動大螢幕 Host 避免浪費資源
        const params = new URLSearchParams(window.location.search);
        if ((params.get('room') || '').trim()) {
            emitStatus('offline', '學生手機端連線模式');
            return;
        }
        if (hostPeer && !hostPeer.destroyed) return;
        if (typeof Peer === 'undefined') {
            emitStatus('offline', 'P2P 模組載入失敗（請檢查網路）');
            return;
        }

        hostRoomId = getOrCreateRoomId();
        emitStatus('connecting', `連線中（房號 ${hostRoomId.slice(-6)}）...`);

        try {
            hostPeer = new Peer(hostRoomId, {
                debug: 0,
                config: P2P_ICE_CONFIG
            });
        } catch (err) {
            emitStatus('offline', '無法啟動 P2P 收件服務');
            return;
        }

        hostPeer.on('open', (id) => {
            hostRoomId = id;
            localStorage.setItem(P2P_ACTIVE_HOST_KEY, id);
            emitStatus('online', `大螢幕即時收件中（房號 ${id.slice(-6)}）`);
        });

        hostPeer.on('connection', (conn) => {
            conn.on('data', async (msg) => {
                if (!msg) return;

                // 1. 學生手機預先握手測試（回傳大屏狀態、教師 AI 是否啟用與反思門檻）
                if (msg.type === 'ping') {
                    try {
                        conn.send({
                            type: 'pong',
                            ok: true,
                            roomId: hostRoomId,
                            aiEnabled: CandleTreeStorage.hasTeacherApiKey(),
                            reflectionMode: CandleTreeStorage.getReflectionMode()
                        });
                    } catch (e) {}
                    return;
                }

                // 2. 教師大屏安全代理：協助學生呼叫 Gemini AI 陪聊（金鑰絕不外傳）
                if (msg.type === 'ai-chat') {
                    const cfg = CandleTreeStorage.getTeacherAiConfig();
                    if (!cfg.apiKey) {
                        try { conn.send({ type: 'ai-chat-reply', reqId: msg.reqId, ok: false, error: '教師尚未設定 AI 金鑰' }); } catch (e) {}
                        return;
                    }
                    try {
                        const caseData = getCaseById(msg.caseId);
                        const res = await ReflectionGuide.callGeminiFacilitator({
                            apiKey: cfg.apiKey,
                            model: cfg.model,
                            caseData,
                            mood: msg.mood || '',
                            history: Array.isArray(msg.history) ? msg.history : [],
                            userMessage: msg.userMessage || ''
                        });
                        conn.send({ type: 'ai-chat-reply', reqId: msg.reqId, ok: true, reply: res.reply, suggestions: res.suggestions });
                    } catch (err) {
                        try { conn.send({ type: 'ai-chat-reply', reqId: msg.reqId, ok: false, error: err.message }); } catch (e) {}
                    }
                    return;
                }

                // 3. 教師大屏安全代理：協助學生將反思整理成專屬明信片
                if (msg.type === 'ai-generate-postcard') {
                    const cfg = CandleTreeStorage.getTeacherAiConfig();
                    if (!cfg.apiKey) {
                        try { conn.send({ type: 'ai-generate-reply', reqId: msg.reqId, ok: false, error: '教師尚未設定 AI 金鑰' }); } catch (e) {}
                        return;
                    }
                    try {
                        const caseData = getCaseById(msg.caseId);
                        const draft = await ReflectionGuide.generatePostcardFromReflection({
                            apiKey: cfg.apiKey,
                            model: cfg.model,
                            caseData,
                            history: Array.isArray(msg.history) ? msg.history : [],
                            targetType: msg.targetType || 'solidarity',
                            language: msg.language || 'zh'
                        });
                        conn.send({ type: 'ai-generate-reply', reqId: msg.reqId, ok: true, draft });
                    } catch (err) {
                        try { conn.send({ type: 'ai-generate-reply', reqId: msg.reqId, ok: false, error: err.message }); } catch (e) {}
                    }
                    return;
                }

                // 3b. 教師大屏安全代理：協助翻譯明信片
                if (msg.type === 'ai-translate') {
                    const cfg = CandleTreeStorage.getTeacherAiConfig();
                    if (!cfg.apiKey) {
                        try { conn.send({ type: 'ai-translate-reply', reqId: msg.reqId, ok: false, error: '教師尚未設定 AI 金鑰' }); } catch (e) {}
                        return;
                    }
                    try {
                        let translated = '';
                        if (msg.strictSelection && ReflectionGuide.translateSelectionStrict) {
                            translated = await ReflectionGuide.translateSelectionStrict({
                                apiKey: cfg.apiKey,
                                model: cfg.model,
                                text: msg.text || '',
                                targetLang: msg.targetLang || 'zh-TW'
                            });
                        } else {
                            const caseData = msg.caseId ? getCaseById(msg.caseId) : null;
                            translated = await ReflectionGuide.translatePostcardText({
                                apiKey: cfg.apiKey,
                                model: cfg.model,
                                text: msg.text || '',
                                targetLang: msg.targetLang || 'en',
                                caseData,
                                bilingual: Boolean(msg.bilingual)
                            });
                        }
                        conn.send({ type: 'ai-translate-reply', reqId: msg.reqId, ok: true, translated });
                    } catch (err) {
                        try { conn.send({ type: 'ai-translate-reply', reqId: msg.reqId, ok: false, error: err.message }); } catch (e) {}
                    }
                    return;
                }

                // 3c. 教師大屏安全代理：反白查字典即時解釋
                if (msg.type === 'ai-dict') {
                    const cfg = CandleTreeStorage.getTeacherAiConfig();
                    if (!cfg.apiKey) {
                        try { conn.send({ type: 'ai-dict-reply', reqId: msg.reqId, ok: false, error: '教師尚未設定 AI 金鑰' }); } catch (e) {}
                        return;
                    }
                    try {
                        const explanation = await ReflectionGuide.lookupDictionaryWithGemini({
                            apiKey: cfg.apiKey,
                            model: cfg.model,
                            query: msg.query || '',
                            contextText: msg.contextText || ''
                        });
                        conn.send({ type: 'ai-dict-reply', reqId: msg.reqId, ok: true, explanation });
                    } catch (err) {
                        try { conn.send({ type: 'ai-dict-reply', reqId: msg.reqId, ok: false, error: err.message }); } catch (e) {}
                    }
                    return;
                }

                // 4. 接收學生送出的明信片並存進大螢幕 localStorage
                if (msg.type === 'new-postcard' && msg.card) {
                    const incoming = msg.card;
                    const existing = CandleTreeStorage.getCards();
                    let saved = existing.find(c => c.id === incoming.id);
                    if (!saved) {
                        saved = CandleTreeStorage.addCard({
                            id: incoming.id,
                            caseId: incoming.caseId,
                            to: incoming.to,
                            body: incoming.body,
                            from: incoming.from,
                            fontFamily: incoming.fontFamily,
                            fontSize: incoming.fontSize,
                            createdAt: incoming.createdAt || new Date().toISOString()
                        });
                    }
                    try {
                        conn.send({ type: 'ack', ok: true, id: saved.id });
                    } catch (e) {}
                    emitCardReceived(saved);
                }
            });
        });

        hostPeer.on('disconnected', () => {
            emitStatus('connecting', '連線中斷，正在自動重連...');
            setTimeout(() => {
                if (hostPeer && !hostPeer.destroyed) {
                    try { hostPeer.reconnect(); } catch (e) {}
                }
            }, 2500);
        });

        hostPeer.on('error', (err) => {
            if (err && err.type === 'unavailable-id') {
                sessionStorage.removeItem(P2P_ROOM_SESSION_KEY);
                try { hostPeer.destroy(); } catch (e) {}
                hostPeer = null;
                setTimeout(startHost, 400);
                return;
            }
            emitStatus('offline', 'P2P 連線異常（可點重新整理重試）');
        });
    }

    global.BigScreenHost = {
        startHost,
        getRoomId: () => hostRoomId,
        getStatus: () => ({ state: statusState, text: statusText, roomId: hostRoomId }),
        onStatusChange: (fn) => { statusListeners.add(fn); fn(statusState, statusText, hostRoomId); return () => statusListeners.delete(fn); },
        onCardReceived: (fn) => { cardReceivedListeners.add(fn); return () => cardReceivedListeners.delete(fn); }
    };
})(window);
