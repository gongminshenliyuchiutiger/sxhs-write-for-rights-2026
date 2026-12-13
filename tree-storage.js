// 2026 寫信馬拉松 3D 蠟燭樹共用資料與驗證模組
// 支援 localStorage 持久化、JSON 匯出／合併匯入／覆蓋匯入、URL 跨頁傳遞與純 JS SHA-256 驗證

(function (global) {
    const STORAGE_KEY = 'sxhs_w4r_2026_candle_tree_cards_v1';
    const REFLECTION_MODE_KEY = 'sxhs_w4r_2026_reflection_mode';
    const TEACHER_AI_KEY = 'sxhs_w4r_2026_teacher_gemini_key';
    const TEACHER_AI_MODEL = 'sxhs_w4r_2026_teacher_gemini_model';
    const ADMIN_HASH = '9b5ea083554ad376ba9834bfe4547896d4392aed2356be5b22cc3680687bc702';

    function getReflectionMode() {
        const v = localStorage.getItem(REFLECTION_MODE_KEY);
        return v === 'strict' ? 'strict' : 'gentle';
    }

    function setReflectionMode(mode) {
        const normalized = mode === 'strict' ? 'strict' : 'gentle';
        localStorage.setItem(REFLECTION_MODE_KEY, normalized);
        return normalized;
    }

    function getTeacherAiConfig() {
        return {
            apiKey: (localStorage.getItem(TEACHER_AI_KEY) || '').trim(),
            model: localStorage.getItem(TEACHER_AI_MODEL) || 'gemini-2.5-flash'
        };
    }

    function setTeacherAiConfig(apiKey, model) {
        const cleanKey = String(apiKey || '').trim();
        const cleanModel = String(model || 'gemini-2.5-flash').trim() || 'gemini-2.5-flash';
        if (cleanKey) localStorage.setItem(TEACHER_AI_KEY, cleanKey);
        else localStorage.removeItem(TEACHER_AI_KEY);
        localStorage.setItem(TEACHER_AI_MODEL, cleanModel);
        return { apiKey: cleanKey, model: cleanModel };
    }

    function hasTeacherApiKey() {
        return Boolean((localStorage.getItem(TEACHER_AI_KEY) || '').trim());
    }

    // 純 JavaScript SHA-256（確保在 https:// 與本機 file:// 皆可運作）
    function sha256Hex(ascii) {
        const bytes = new TextEncoder().encode(ascii);
        const K = [
            0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
            0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
            0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
            0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
            0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
            0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
            0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
            0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
        ];
        const H = [
            0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
            0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
        ];

        const bitLen = bytes.length * 8;
        const padLen = ((bytes.length + 9 + 63) >> 6) << 6;
        const padded = new Uint8Array(padLen);
        padded.set(bytes);
        padded[bytes.length] = 0x80;

        const view = new DataView(padded.buffer);
        view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
        view.setUint32(padLen - 4, bitLen >>> 0, false);

        const W = new Uint32Array(64);
        const rotr = (x, n) => (x >>> n) | (x << (32 - n));

        for (let offset = 0; offset < padLen; offset += 64) {
            for (let i = 0; i < 16; i++) {
                W[i] = view.getUint32(offset + i * 4, false);
            }
            for (let i = 16; i < 64; i++) {
                const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
                const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
                W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
            }

            let [a, b, c, d, e, f, g, h] = H;
            for (let i = 0; i < 64; i++) {
                const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
                const ch = (e & f) ^ ((~e) & g);
                const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
                const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
                const maj = (a & b) ^ (a & c) ^ (b & c);
                const temp2 = (S0 + maj) >>> 0;

                h = g; g = f; f = e; e = (d + temp1) >>> 0;
                d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
            }
            H[0] = (H[0] + a) >>> 0;
            H[1] = (H[1] + b) >>> 0;
            H[2] = (H[2] + c) >>> 0;
            H[3] = (H[3] + d) >>> 0;
            H[4] = (H[4] + e) >>> 0;
            H[5] = (H[5] + f) >>> 0;
            H[6] = (H[6] + g) >>> 0;
            H[7] = (H[7] + h) >>> 0;
        }
        return H.map(v => v.toString(16).padStart(8, '0')).join('');
    }

    function verifyAdminPassword(password) {
        if (typeof password !== 'string') return false;
        return sha256Hex(password.trim()) === ADMIN_HASH;
    }

    function generateId() {
        return 'card_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
    }

    // 依照目前該棵樹已有的明信片數量，以黃金角度計算自然不重疊的 3D 掛載座標
    function computeNextTreeSlot(caseId, existingCards) {
        const sameTree = existingCards.filter(c => c.caseId === caseId);
        const idx = sameTree.length;
        const goldenAngle = 137.508; // 黃金角度（度）
        const angle = Math.round(((idx * goldenAngle) % 360) * 10) / 10;
        // 樹冠高度分佈：2.4 ~ 5.6
        const tier = idx % 7;
        const height = Math.round((2.6 + (tier / 6) * 2.8 + ((idx % 3) - 1) * 0.12) * 100) / 100;
        // 越靠近樹頂半徑越小，呈現自然圓錐／樹冠外圍垂掛
        const normalizedH = (height - 2.4) / 3.4;
        const radius = Math.round((2.15 - normalizedH * 0.95) * 100) / 100;
        return { angle, height, radius };
    }

    function normalizeCard(raw, fallbackList = []) {
        const validIds = (typeof WRITE_FOR_RIGHTS_2026_CASES !== 'undefined')
            ? WRITE_FOR_RIGHTS_2026_CASES.map(c => c.id)
            : [];
        const caseId = (raw && raw.caseId && (validIds.length === 0 || validIds.includes(raw.caseId)))
            ? raw.caseId
            : (validIds[0] || 'ayachi-hammami');

        const slot = computeNextTreeSlot(caseId, fallbackList);
        const pos = raw && raw.position ? raw.position : {};

        const cardId = (raw && raw.id) ? String(raw.id) : generateId();
        const isSample = Boolean((raw && raw.isSample === true) || cardId.startsWith('sample_'));

        return {
            id: cardId,
            isSample,
            caseId,
            to: (raw && raw.to !== undefined) ? String(raw.to).trim() : '',
            body: (raw && raw.body !== undefined) ? String(raw.body).trim() : '',
            from: (raw && raw.from !== undefined) ? String(raw.from).trim() : 'Student from Taiwan',
            fontFamily: (raw && raw.fontFamily) ? String(raw.fontFamily) : "'Klee One', cursive",
            fontSize: (raw && raw.fontSize) ? String(raw.fontSize) : '1rem',
            createdAt: (raw && raw.createdAt) ? String(raw.createdAt) : new Date().toISOString(),
            position: {
                angle: typeof pos.angle === 'number' && !Number.isNaN(pos.angle) ? pos.angle : slot.angle,
                height: typeof pos.height === 'number' && !Number.isNaN(pos.height) ? pos.height : slot.height,
                radius: typeof pos.radius === 'number' && !Number.isNaN(pos.radius) ? pos.radius : slot.radius
            }
        };
    }

    // 建立 8 棵樹各 1 張的預設範例明信片
    function buildDefaultSampleCards() {
        if (typeof WRITE_FOR_RIGHTS_2026_CASES === 'undefined') return [];
        const fonts = [
            "'Klee One', cursive",
            "'Caveat', cursive",
            "'Klee One', cursive",
            "'Noto Sans TC', sans-serif",
            "'Klee One', cursive",
            "'Klee One', cursive",
            "'Caveat', cursive",
            "'Klee One', cursive"
        ];
        const samples = [];
        WRITE_FOR_RIGHTS_2026_CASES.forEach((c, idx) => {
            const useSolidarity = idx % 2 === 1;
            const card = normalizeCard({
                id: `sample_${c.id}`,
                isSample: true,
                caseId: c.id,
                to: useSolidarity ? c.postcard.solidarityTo : c.postcard.authorityTo,
                body: useSolidarity ? c.postcard.solidarityBody : c.postcard.authorityBody,
                from: '雙溪高中寫信馬拉松範例',
                fontFamily: fonts[idx % fonts.length],
                fontSize: '0.9rem',
                createdAt: new Date().toISOString(),
                position: {
                    angle: (idx * 45 + 25) % 360,
                    height: 3.35,
                    radius: 1.95
                }
            }, samples);
            samples.push(card);
        });
        return samples;
    }

    function getCards() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            // 首次開啟（尚未建立任何資料）時，自動載入 8 棵樹各 1 張範例明信片
            if (raw === null) {
                const defaults = buildDefaultSampleCards();
                saveCards(defaults);
                return defaults;
            }
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            const list = [];
            for (const item of parsed) {
                list.push(normalizeCard(item, list));
            }
            return list;
        } catch (err) {
            console.warn('讀取明信片資料失敗：', err);
            return [];
        }
    }

    function clearAllData() {
        // 清空全部學生內容與設定，並保留 8 棵樹各 1 張預設範例明信片
        const defaults = buildDefaultSampleCards();
        saveCards(defaults);
        return defaults;
    }

    function resetToDefaultSamples() {
        const defaults = buildDefaultSampleCards();
        saveCards(defaults);
        return defaults;
    }

    function saveCards(cards) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
            return true;
        } catch (err) {
            console.error('儲存明信片資料失敗：', err);
            return false;
        }
    }

    function addCard(cardInput) {
        const cards = getCards();
        const newCard = normalizeCard(cardInput, cards);
        cards.push(newCard);
        saveCards(cards);
        return newCard;
    }

    function updateCard(id, patch) {
        const cards = getCards();
        const idx = cards.findIndex(c => c.id === id);
        if (idx === -1) return null;
        const prev = cards[idx];
        const nextCaseId = patch.caseId || prev.caseId;
        let nextPosition = patch.position
            ? {
                angle: Number(patch.position.angle),
                height: Number(patch.position.height),
                radius: Number(patch.position.radius)
            }
            : prev.position;

        // 若管理員改掛到別棵樹且未指定新座標，重新計算該樹的自然位置
        if (patch.caseId && patch.caseId !== prev.caseId && !patch.position) {
            nextPosition = computeNextTreeSlot(nextCaseId, cards.filter(c => c.id !== id));
        }

        cards[idx] = {
            ...prev,
            ...patch,
            id: prev.id,
            caseId: nextCaseId,
            position: nextPosition
        };
        saveCards(cards);
        return cards[idx];
    }

    function deleteCard(id) {
        const cards = getCards();
        const filtered = cards.filter(c => c.id !== id);
        saveCards(filtered);
        return filtered.length !== cards.length;
    }

    function batchUpdateCards(ids, updater) {
        const idSet = new Set(ids);
        const cards = getCards();
        let changed = 0;
        const nextCards = cards.map(card => {
            if (!idSet.has(card.id)) return card;
            const patch = (typeof updater === 'function') ? updater(card) : updater;
            if (!patch) return card;
            changed++;
            const nextCaseId = patch.caseId || card.caseId;
            let nextPosition = patch.position || card.position;
            if (patch.caseId && patch.caseId !== card.caseId && !patch.position) {
                nextPosition = computeNextTreeSlot(nextCaseId, cards.filter(x => x.id !== card.id));
            }
            return {
                ...card,
                ...patch,
                id: card.id,
                caseId: nextCaseId,
                position: nextPosition
            };
        });
        saveCards(nextCards);
        return changed;
    }

    function batchDeleteCards(ids) {
        const idSet = new Set(ids);
        const cards = getCards();
        const filtered = cards.filter(c => !idSet.has(c.id));
        const removed = cards.length - filtered.length;
        saveCards(filtered);
        return removed;
    }

    function exportJSONPayload() {
        const cards = getCards();
        return JSON.stringify({
            app: 'sxhs-write-for-rights-2026-candle-tree',
            version: 1,
            exportedAt: new Date().toISOString(),
            total: cards.length,
            cards
        }, null, 2);
    }

    function importJSONPayload(jsonText, mode = 'merge') {
        const parsed = JSON.parse(jsonText);
        const incomingRaw = Array.isArray(parsed)
            ? parsed
            : (parsed && Array.isArray(parsed.cards) ? parsed.cards : null);

        if (!incomingRaw) {
            throw new Error('JSON 格式不正確，找不到明信片清單（cards）。');
        }

        if (mode === 'replace') {
            const nextList = [];
            for (const item of incomingRaw) {
                nextList.push(normalizeCard(item, nextList));
            }
            saveCards(nextList);
            return { total: nextList.length, added: nextList.length, mode: 'replace' };
        }

        // 合併模式：依 id 去重，保留原有明信片並補進新明信片
        const current = getCards();
        const existingIds = new Set(current.map(c => c.id));
        let added = 0;
        for (const item of incomingRaw) {
            const card = normalizeCard(item, current);
            if (!existingIds.has(card.id)) {
                current.push(card);
                existingIds.add(card.id);
                added++;
            }
        }
        saveCards(current);
        return { total: current.length, added, mode: 'merge' };
    }

    // 編碼／解碼跨頁明信片（支援本機 file:// 開啟時跨頁仍能把新明信片掛上樹）
    function encodeCardForUrl(card) {
        const json = JSON.stringify(card);
        const bytes = new TextEncoder().encode(json);
        let binary = '';
        bytes.forEach(b => { binary += String.fromCharCode(b); });
        return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    function decodeCardFromUrl(encoded) {
        try {
            let b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
            while (b64.length % 4) b64 += '=';
            const binary = atob(b64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
            const json = new TextDecoder().decode(bytes);
            return JSON.parse(json);
        } catch (err) {
            return null;
        }
    }

    global.CandleTreeStorage = {
        STORAGE_KEY,
        verifyAdminPassword,
        getReflectionMode,
        setReflectionMode,
        getTeacherAiConfig,
        setTeacherAiConfig,
        hasTeacherApiKey,
        getCards,
        saveCards,
        addCard,
        updateCard,
        deleteCard,
        batchUpdateCards,
        batchDeleteCards,
        clearAllData,
        resetToDefaultSamples,
        buildDefaultSampleCards,
        computeNextTreeSlot,
        exportJSONPayload,
        importJSONPayload,
        encodeCardForUrl,
        decodeCardFromUrl
    };
})(window);
