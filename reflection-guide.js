// 2026 寫信馬拉松｜雙模式「AI 人權思考帶領人」引擎
// 支援：1. 免 API Key 結構化 3 題反思引導（零門檻） 2. Google Gemini API 自由陪聊與專屬明信片潤飾

(function (global) {
    // 8 個案例各自的 3 階段 ORID 反思題庫
    const CASE_REFLECTION_PROMPTS = {
        'ayachi-hammami': [
            {
                q: '看完突尼西亞律師阿亞齊的故事，他明明是在法庭上幫別人辯護，卻自己被關進監獄還絕食 45 天抗議。哪個片段最讓你震驚或心疼？',
                starters: ['我覺得最不可思議的是，連辯護律師都會因為...', '聽到他在獄中絕食 45 天，我心裡覺得...', '如果一個國家連幫人辯護的人都被關起來...']
            },
            {
                q: '如果有一天，替弱勢或異議者發聲的律師都不敢站出來了，你覺得我們的生活會變成什麼樣子？',
                starters: ['如果沒有獨立的司法和敢言的律師，普通人就會...', '我覺得每個人都應該享有公平審判，因為...', '這讓我更珍惜現在我們擁有的...']
            },
            {
                q: '如果現在能親手遞一張明信片給阿亞齊（或寫給突尼西亞總統），你最想用自己的話對他說什麼？',
                starters: ['親愛的阿亞齊，謝謝你為了正義不肯低頭，我想告訴你...', '捍衛別人的權利不是罪，我們在臺灣聲援你...', '尊敬的總統，請立即釋放阿亞齊，因為...']
            }
        ],
        'daria-egereva': [
            {
                q: '達莉婭為了守護塞爾庫普原住民族的土地、語言與氣候未來，卻面臨最高 20 年的重刑。看完這個故事，你第一個浮現的感受是什麼？',
                starters: ['我覺得保護自己的文化與地球竟然會被當成犯罪，實在太...', '看到達莉婭為族人發聲的勇氣，我覺得...', '最讓我難過的是原住民族的語言和土地...']
            },
            {
                q: '臺灣也有許多珍貴的原住民族文化與自然環境。你覺得為什麼守護土地和族語對每個人都很重要？',
                starters: ['失去語言和土地，就像失去了一個民族的記憶，因為...', '氣候變遷影響的是全世界，我們應該支持達莉婭...', '每種文化都值得被尊重與保留，不該被壓迫...']
            },
            {
                q: '請用你自己的話，寫下最想送給達莉婭的鼓勵，或是你想對俄羅斯當局表達的立場：',
                starters: ['親愛的達莉婭，在臺灣也有許多人關心原民文化與地球，我們想告訴你...', '守護土地與氣候絕不是恐怖主義，請立即釋放達莉婭...', '謝謝你勇敢站上國際舞臺，你並不孤單...']
            }
        ],
        'humphrey-polepole': [
            {
                q: '亨佛萊只是公開批評政府，就在家中被不明人士帶走「強迫失蹤」，現場只留下血跡，年邁的母親至今不知道他生死。這件事讓你最有感觸的是什麼？',
                starters: ['想到他年邁的母親每天苦等消息卻求助無門，我覺得...', '因為批評政府就在家裡憑空消失，這讓我感到...', '最可怕的是政府竟然不肯承認也不公開下落...']
            },
            {
                q: '為什麼「強迫失蹤」被國際人權法視為最殘酷的侵害之一？如果這發生在你身邊，你會希望世界怎麼做？',
                starters: ['不知道親人是生是死，對家屬來說是一種無止境的折磨...', '如果這發生在我們身邊，我會希望全世界不要忘記...', '人民應該有安全批評政府的權利，而不是活在恐懼裡...']
            },
            {
                q: '寫下你最想對亨佛萊的母親與家人說的陪伴，或要求坦尚尼亞政府交代真相的話：',
                starters: ['親愛的亨佛萊家人，我們在臺灣沒有忘記他，會一起追問真相...', '尊敬的坦尚尼亞總統，請立刻公開亨佛萊的下落並讓他平安回家...', '願這張明信片能帶給等待中的母親一點力量...']
            }
        ],
        'imaan-and-hadi': [
            {
                q: '伊曼與哈迪是因為一起打人權官司相愛的律師夫妻，卻因為在社群媒體聲援弱勢而雙雙被判重刑、被迫分離。你看完有什麼想法？',
                starters: ['他們只是在網路上替弱勢說話就雙雙入獄，我覺得很...', '看到這對並肩作戰的夫妻被迫分隔兩地，我覺得...', '我們平常每天都在滑手機發文，很難想像發文會換來重刑...']
            },
            {
                q: '我們每天都在社群媒體分享看法。你覺得「網路言論自由」和「用法律打壓批評聲音」的界線在哪裡？',
                starters: ['在網路上聲援弱勢和監督軍方，本來就是公民的權利...', '如果連律師在網路上說真話都會被判刑，大家就會不敢...', '科技法律不應該變成政府噤聲人民的工具...']
            },
            {
                q: '請用自己的話，寫下想送給這對勇敢夫妻的祝福，或向巴基斯坦當局發出的呼籲：',
                starters: ['親愛的伊曼與哈迪，你們並肩守護正義的勇氣感動了我們...', '在網路上說真話不是犯罪，請立即釋放伊曼與哈迪...', '祝福你們平安堅強，早日重逢、再次牽起彼此的手...']
            }
        ],
        'marwa-arafa': [
            {
                q: '瑪爾瓦只是幫助受拘留的兒童與家屬，卻在兩歲女兒面前被帶走，至今已經錯過了女兒六年的成長時光。你腦中最先浮現什麼畫面？',
                starters: ['想到兩歲的小女孩眼睜睜看著媽媽被帶走，我覺得好...', '一轉眼女兒已經八歲了，這六年被偷走的母女時光...', '出於善良去幫助別人卻被關了六年，真的太不公平...']
            },
            {
                q: '如果從「兒童權利」與「母親」的角度來看，你覺得沒有公平審判就長期關押，對一個家庭造成多大的傷害？',
                starters: ['孩子最需要媽媽陪伴的童年只有一次，任何政權都不該...', '幫助弱勢與孩子是人類最珍貴的同理心，不該被當成罪...', '沒有證據就關押六年，嚴重剝奪了母女團聚的權利...']
            },
            {
                q: '請用你自己的話，寫一封溫暖的訊息給瑪爾瓦與她 8 歲的女兒，或呼籲埃及當局釋放她：',
                starters: ['親愛的瑪爾瓦和可愛的小妹妹，我們在臺灣給你們一個大大的擁抱...', '幫助受刑人與孩子不是犯罪，請讓瑪爾瓦回家陪女兒長大...', '願這張明信片陪伴你們度過等待的日子，世界沒有忘記你們...']
            }
        ],
        'owen-chow': [
            {
                q: '鄒家成 23 歲時只是參與一場和平的非官方民主初選，卻被重判超過 12 年、還遭受三年單獨監禁。你看完這個案例心裡有什麼感受？',
                starters: ['想到他 23 歲正值青春年華，卻要因為和平參政坐牢 12 年，我覺得...', '聽到他被單獨監禁長達三年、連看書都受限，我覺得很...', '同為華語世界，看到香港自由的改變讓我覺得...']
            },
            {
                q: '鄒家成說：「在囚人士有權獲取知識，不應利用荒謬理由限制思想自由。」你對這句話有什麼共鳴？',
                starters: ['思想和閱讀是人最基本的尊嚴，即使在高牆裡也不該被剝奪...', '和平表達政治立場和參與選舉，在民主社會本來是很自然的事...', '這提醒了我，我們擁有的言論自由並不是理所當然的...']
            },
            {
                q: '請用你自己的話，寫下想穿越高牆送給鄒家成的鼓勵，或是給香港當局的訴求：',
                starters: ['親愛的鄒家成，我們在臺灣一直關注著你，想告訴你...', '和平參與初選絕不是犯罪，請立即無條件釋放鄒家成...', '願這道微光能穿越高牆陪伴你，請一定要保重身體...']
            }
        ],
        'rokiatou-doumbia': [
            {
                q: '「甜椒玫瑰」羅基亞圖平常幫助女性創業、發放食物，卻因為在抖音直播抱怨物價太高、百姓過得很苦，就被重判 10 年。你覺得這件事荒謬或心痛在哪裡？',
                starters: ['連抱怨物價太高、買不起食物都會被判 10 年，實在太...', '她那麼善良熱心幫助弱勢婦女，卻因為說出民生實話而入獄...', '我們平常也會抱怨東西變貴，如果說實話就是抹黑國家...']
            },
            {
                q: '你認為人民批評物價和生活困苦，是「抹黑國家」還是「關心家鄉」？為什麼？',
                starters: ['願意說出人民的痛苦，正是因為深愛這片土地、希望政府改進...', '如果政府連民眾喊苦都不准說，問題只會被掩蓋而不會解決...', '每個人都有權在網路上談論生活困境與表達意見...']
            },
            {
                q: '請用你自己的話，寫下給「甜椒玫瑰」的打氣，或呼籲馬利當局釋放她的真心話：',
                starters: ['親愛的甜椒玫瑰，謝謝你替普通百姓和弱勢女性發聲...', '關心人民的溫飽不是抹黑國家，請立即釋放羅基亞圖...', '遠在臺灣的我們為你加油，願你平安保重、早日重獲自由...']
            }
        ],
        'ruth-lopez': [
            {
                q: '露絲長年勇於揭發政府貪腐，卻在國家緊急狀態下於深夜被突襲逮捕、與家人失聯超過 40 小時。看完她的遭遇，你最有感觸的是什麼？',
                starters: ['想到她為了揭發貪腐而讓自己陷入危險，我很敬佩她的...', '在深夜被帶走、家人整整 40 小時找不到人，那種恐懼一定...', '反貪腐的人竟然反而被關起來，這讓人覺得很...']
            },
            {
                q: '如果一個社會沒有像露絲這樣願意監督政府、揭發貪汙的人，你覺得會發生什麼事？',
                starters: ['如果沒人敢揭發貪腐，公權力就不會對人民負責...', '國家不能用緊急狀態當藉口，去抓捕監督政府的律師...', '清廉和透明需要勇敢的人守護，我們應該站在她這邊...']
            },
            {
                q: '請用你自己的話，寫下想送給露絲與她家人的支持，或向薩爾瓦多檢察總長表達的訴求：',
                starters: ['親愛的露絲，謝謝你在艱難時刻依然選擇站在真相這一邊...', '反貪腐與捍衛人權絕不是犯罪，請立即無條件釋放露絲...', '真理不會被高牆關住，我們在臺灣與你同在...']
            }
        ]
    };

    const GENERIC_PROMPTS = [
        {
            q: '看完這個案例的故事與影片，哪一個細節最讓你感到震撼、心疼或不公平？',
            starters: ['最讓我震撼的是...', '我覺得很不公平的是...', '想到當事人與家人的處境，我覺得...']
        },
        {
            q: '如果這件事發生在你或身邊的親友身上，你覺得哪一項基本人權被剝奪了？你希望世界怎麼回應？',
            starters: ['我覺得每個人都應該擁有...', '如果發生在我們身邊，我希望世界能...', '這讓我反思到自由與人權其實...']
        },
        {
            q: '最後，請用你自己的話，寫下最想對當事人（或當權者）說的一句真心話：',
            starters: ['我想對當事人說：我們在臺灣沒有忘記你...', '和平發聲從來不是犯罪，請立即釋放...', '願這張明信片能帶給你一點光與勇氣...']
        }
    ];

    function getPromptsForCase(caseId) {
        return CASE_REFLECTION_PROMPTS[caseId] || GENERIC_PROMPTS;
    }

    function normalizeForCompare(str) {
        return String(str || '')
            .toLowerCase()
            .replace(/[\s\p{P}\p{S}]+/gu, '');
    }

    function isCopiedFromTemplate(text, caseData) {
        const clean = normalizeForCompare(text);
        if (!clean) return false;
        const candidates = [
            caseData.postcard && caseData.postcard.authorityBody,
            caseData.postcard && caseData.postcard.solidarityBody,
            caseData.authority && caseData.authority.enText,
            caseData.authority && caseData.authority.zhText,
            caseData.solidarity && caseData.solidarity.enText,
            caseData.solidarity && caseData.solidarity.zhText
        ].filter(Boolean).map(normalizeForCompare);

        return candidates.some(tpl => tpl.length > 0 && (clean === tpl || (clean.length >= 20 && tpl.includes(clean))));
    }

    function composeOfflinePostcard(caseData, answers, mood, targetType = 'solidarity') {
        const a1 = (answers[0] || '').trim();
        const a2 = (answers[1] || '').trim();
        const a3 = (answers[2] || '').trim();

        if (targetType === 'authority') {
            const toTitle = (caseData.postcard && caseData.postcard.authorityTo) || `${caseData.region} 相關當局`;
            const demand = (caseData.authority && caseData.authority.demand) || `呼籲立即釋放 ${caseData.name}`;
            const parts = [];
            parts.push(`尊敬的 ${toTitle} 閣下：`);
            parts.push(`我是一位來自臺灣的學生，正高度關切 ${caseData.region}「${caseData.name}（${caseData.nameEn}）」一案。`);
            if (a1) parts.push(`了解此案後，${a1}`);
            if (a2) parts.push(`就基本人權與公民自由而言，${a2}`);
            if (a3) parts.push(a3);
            else parts.push(`${demand}，請履行國際人權公約義務並保障其安全與公平審判權利。`);
            parts.push('謹此表達嚴正關切與呼籲。');
            return parts.join('\n');
        }

        const parts = [];
        parts.push(`親愛的 ${caseData.name} 與您的家人：`);
        const moodLine = mood ? `聽見您的故事，我心中感到${mood}。` : '聽見您的故事，我們在遠方深深記掛著您。';
        parts.push(a1 ? `${moodLine}${a1}` : moodLine);
        if (a2) parts.push(a2);
        if (a3) parts.push(a3);
        else parts.push('請一定要保重自己，我們在臺灣會持續為您發聲與祈福，您並不孤單！');
        parts.push('在臺灣誠摯祝福與陪伴您的朋友');
        return parts.join('\n');
    }

    async function callGeminiFacilitator({ apiKey, model, caseData, mood, history, userMessage }) {
        let historyText = '';
        history.forEach(item => {
            if (item.role === 'user') historyText += `學生：${item.text}\n`;
            if (item.role === 'bot') historyText += `帶領人：${item.text}\n`;
        });

        const moodCtx = mood ? `\n（學生剛剛標記此刻的感受是：「${mood}」，請在回應開頭溫柔同理這個感受。）` : '';

        const systemPrompt = `你是「2026 寫信馬拉松」的溫暖人權思考帶領人（AI 陪伴員），正在陪伴臺灣高中生認識並反思以下真實人權案例，再幫助他們寫出屬於自己的聲援明信片：

【當前案例資訊】
- 地區與主角：${caseData.region}｜${caseData.name}（${caseData.nameEn}）
- 核心訴求：${caseData.badge}
- 故事摘要：${caseData.shortSummary}
- 經典引述：${caseData.quote}
- 涉及人權：${caseData.rights.map(r => r.title).join('、')}

【帶領原則】
1. 溫暖同理、不說教：先肯定並接住學生的想法與感受。
2. 蘇格拉底式／ORID 反思引導：每次只問「1 個」具體、好回答的小問題，幫助學生從「看到故事」深入到「換位思考」與「想傳達的真心話」。
3. 不要急著替學生寫完整封明信片，而是引導他說出自己的觀點；回覆精簡親切（約 80～140 字），重點可用 **粗體** 標示，並一律使用繁體中文。
4. 在回覆的最尾端，務必提供 3 個簡短的「學生可以接著回答的思考起手式」（每個不超過 16 字），嚴格使用以下格式放在最後一行：
[SUGGESTION] 想法一 | 想法二 | 想法三

【目前對話紀錄】
${historyText}
學生最新訊息：「${userMessage}」${moodCtx}
請給予你的溫暖帶領與回應：`;

        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: systemPrompt }] }],
                generationConfig: { temperature: 0.75, maxOutputTokens: 1024 }
            })
        });

        if (!resp.ok) {
            let errMsg = `HTTP ${resp.status}`;
            try {
                const errJson = await resp.json();
                if (errJson && errJson.error && errJson.error.message) errMsg = errJson.error.message;
            } catch (e) {}
            throw new Error(errMsg);
        }

        const data = await resp.json();
        let reply = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text) || '';
        let suggestions = [];
        const match = reply.match(/\[SUGGESTION\](.*)/);
        if (match) {
            suggestions = match[1].split('|').map(s => s.trim()).filter(Boolean).slice(0, 3);
            reply = reply.replace(/\[SUGGESTION\][\s\S]*/, '').trim();
        }
        return { reply, suggestions };
    }

    async function generatePostcardFromReflection({ apiKey, model, caseData, history, targetType, language }) {
        const studentInputs = history
            .filter(m => m.role === 'user')
            .map((m, i) => `${i + 1}. ${m.text}`)
            .join('\n');

        const targetDesc = targetType === 'authority'
            ? `寫給當權者（${caseData.postcard.authorityTo}）的嚴正訴求信`
            : `寫給當事人與親友（${caseData.postcard.solidarityTo}）的溫暖聲援信`;

        const langRule = language === 'en'
            ? '請使用自然精簡的英文撰寫（嚴格控制在 40～70 詞、不超過 400 字元，確保能完整印在明信片正面不超出版面）。'
            : (language === 'bilingual'
                ? '請先寫一段簡短英文（約 25～40 詞），換行後再寫對應的繁體中文（約 40～65 字），總字數精簡以防超出明信片版面。'
                : '請使用溫暖真誠且精簡的繁體中文撰寫（嚴格控制在 55～120 字，確保能完整印在明信片正面不超出版面）。');

        const prompt = `你正在協助一位臺灣高中生，將他剛剛自己說出的真實反思，整理成一張「2026 寫信馬拉松」專屬聲援明信片。

【案例】${caseData.region}｜${caseData.name}（${caseData.nameEn}）
【寫信對象】${targetDesc}
【學生剛剛自己說出的真實反思與感受】
${studentInputs}

【撰寫要求】
1. 必須忠實保留學生自己的觀點、感受與語氣，不要變成制式官腔範本。
2. ${langRule}
3. 只輸出「明信片內文本身」，不要包含「To:」、「From:」、標題、引號或多餘解說。`;

        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { temperature: 0.7, maxOutputTokens: 512 }
            })
        });

        if (!resp.ok) {
            let errMsg = `HTTP ${resp.status}`;
            try {
                const errJson = await resp.json();
                if (errJson && errJson.error && errJson.error.message) errMsg = errJson.error.message;
            } catch (e) {}
            throw new Error(errMsg);
        }

        const data = await resp.json();
        const draft = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text) || '';
        return draft.trim();
    }

    async function callGeminiRaw({ apiKey, model = 'gemini-2.5-flash', prompt, temperature = 0.4, maxOutputTokens = 512 }) {
        if (!apiKey || !apiKey.trim()) {
            throw new Error('未設定教師 Gemini API 金鑰');
        }
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { temperature, maxOutputTokens }
            })
        });
        if (!resp.ok) {
            let errMsg = `HTTP ${resp.status}`;
            try {
                const errJson = await resp.json();
                if (errJson && errJson.error && errJson.error.message) errMsg = errJson.error.message;
            } catch (e) {}
            throw new Error(errMsg);
        }
        const data = await resp.json();
        return ((data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text) || '').trim();
    }

    const TRANSLATE_LANG_NAMES = {
        en: '英文（English）',
        fr: '法文（Français）',
        es: '西班牙文（Español）',
        ar: '阿拉伯文（العربية）',
        ru: '俄文（Русский）',
        'zh-TW': '繁體中文（臺灣用語）'
    };

    async function translatePostcardText({ apiKey, model = 'gemini-2.5-flash', text, targetLang = 'en', caseData = null, bilingual = false }) {
        const cleanText = String(text || '').trim();
        if (!cleanText) throw new Error('沒有可翻譯的文字');
        const langName = TRANSLATE_LANG_NAMES[targetLang] || targetLang;
        const caseCtx = caseData ? `案例背景：${caseData.region} ${caseData.name}（${caseData.nameEn}）。` : '';
        const prompt = `你是一位專業的人權書信翻譯員，正在協助「2026 寫信馬拉松」學生將明信片內容翻譯成自然、禮貌且準確的 ${langName}。${caseCtx}

【原文】
${cleanText}

【翻譯要求】
1. 完整保留寫信者的真誠語氣（向政府呼籲時莊重堅定；向當事人聲援時溫暖誠懇）。
2. 正確翻譯當事人與地名專有名詞。
3. 明信片版面有限，譯文務必精煉簡潔（外文不超過 80 詞、中文不超過 140 字），避免過度冗長導致超出明信片格子。
4. ${bilingual ? `請先輸出翻譯後的 ${langName} 內容，換兩行後附上原文對照。` : `請只輸出翻譯後的 ${langName} 內容本身，不要加引號、標題或任何額外說明。`}`;

        return callGeminiRaw({ apiKey, model, prompt, temperature: 0.35, maxOutputTokens: 640 });
    }

    async function translateSelectionStrict({ apiKey, model = 'gemini-2.5-flash', text, targetLang = 'zh-TW' }) {
        const cleanText = String(text || '').trim();
        if (!cleanText) throw new Error('沒有可翻譯的文字');
        const langName = TRANSLATE_LANG_NAMES[targetLang] || targetLang;
        const prompt = `請將以下【原文】精準翻譯成「${langName}」。
嚴格規則：
1. 只翻譯【原文】本身的字詞或句子，絕對禁止擴寫、補充說明或加入原文沒有的人名與內容。
2. 原文若是單字或短語，只輸出對應的簡潔譯詞或短語即可。
3. 只輸出譯文本身，不要加引號、註解或前綴。

【原文】
${cleanText}`;

        return callGeminiRaw({ apiKey, model, prompt, temperature: 0.15, maxOutputTokens: 320 });
    }

    async function lookupDictionaryWithGemini({ apiKey, model = 'gemini-2.5-flash', query, contextText = '' }) {
        const cleanQuery = String(query || '').trim();
        if (!cleanQuery) throw new Error('請先反白選取要查詢的字詞');
        const ctxLine = contextText ? `\n【出現語境】${String(contextText).slice(0, 220)}` : '';
        const prompt = `你是一位親切的雙語詞典與人權教育老師。請用「繁體中文（臺灣用語）」簡潔解釋使用者反白查詢的字詞或片語：

【查詢字詞】${cleanQuery}${ctxLine}

【請依以下精簡格式回覆（總長度 150 字內）】
• 詞性／語言：...
• 核心解釋：...
• 在此人權脈絡中的意思：...
• 實用造句（附中文翻譯）：...`;

        return callGeminiRaw({ apiKey, model, prompt, temperature: 0.3, maxOutputTokens: 360 });
    }

    async function translateFreeWithDetect({ text, targetLang = 'zh-TW' }) {
        const cleanText = String(text || '').trim();
        if (!cleanText) throw new Error('沒有可翻譯的文字');

        // 1. 第一優先：免金鑰公開 Google Translate GTX 端點（同時取得偵測語言 data[2]）
        try {
            const gtxUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(cleanText)}`;
            const resp = await fetch(gtxUrl);
            if (resp.ok) {
                const data = await resp.json();
                if (Array.isArray(data) && Array.isArray(data[0])) {
                    const out = data[0].map(seg => (Array.isArray(seg) ? seg[0] : '')).join('').trim();
                    const detectedLang = (typeof data[2] === 'string' && data[2]) ? data[2] : '';
                    if (out) return { translated: out, detectedLang };
                }
            }
        } catch (e) {}

        // 2. 第二備援：MyMemory 免費翻譯 API
        const hasCJK = /[\u4e00-\u9fff]/.test(cleanText);
        const srcLang = hasCJK ? 'zh-TW' : 'en';
        const destLang = targetLang === 'zh-TW' ? 'zh-TW' : targetLang;
        if (srcLang !== destLang) {
            const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanText.slice(0, 480))}&langpair=${encodeURIComponent(srcLang)}|${encodeURIComponent(destLang)}`;
            const resp2 = await fetch(mmUrl);
            if (resp2.ok) {
                const d2 = await resp2.json();
                const txt2 = (d2 && d2.responseData && d2.responseData.translatedText) || '';
                if (txt2 && txt2.trim()) return { translated: txt2.trim(), detectedLang: srcLang };
            }
        }

        throw new Error('暫時無法連線至免費翻譯服務，請確認網路連線。');
    }

    async function translateFreeWithoutKey(opts) {
        const res = await translateFreeWithDetect(opts);
        return res.translated;
    }

    global.ReflectionGuide = {
        getPromptsForCase,
        isCopiedFromTemplate,
        composeOfflinePostcard,
        callGeminiFacilitator,
        generatePostcardFromReflection,
        translatePostcardText,
        translateSelectionStrict,
        translateFreeWithoutKey,
        translateFreeWithDetect,
        lookupDictionaryWithGemini
    };
})(window);
