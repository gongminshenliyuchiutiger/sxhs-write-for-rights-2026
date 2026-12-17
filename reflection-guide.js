// 2026 寫信馬拉松｜雙模式「AI 人權思考帶領人」引擎（支援繁中 zh / 英文 en / 韓文 ko）
// 支援：1. 免 API Key 結構化 3 題反思引導（零門檻） 2. Google Gemini API 自由陪聊與專屬明信片潤飾

(function (global) {
    // 8 個案例各自的 3 階段 ORID 反思題庫（繁體中文）
    const CASE_REFLECTION_PROMPTS_ZH = {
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

    // 英文 3 階段 ORID 反思題庫
    const CASE_REFLECTION_PROMPTS_EN = {
        'ayachi-hammami': [
            {
                q: 'After reading about Tunisian lawyer Ayachi Hammami—imprisoned for defending others and going on a 45-day hunger strike—which part shocked or moved you most?',
                starters: ['What shocked me most is that even a defense lawyer can be...', 'Hearing about his 45-day hunger strike makes me feel...', 'If a country jails lawyers for defending people...']
            },
            {
                q: 'If lawyers who defend the vulnerable or critics are too afraid to step into court, what would daily life look like for ordinary citizens?',
                starters: ['Without an independent judiciary and brave lawyers, ordinary people would...', 'Everyone deserves a fair trial because...', 'This reminds me to value the freedoms we have...']
            },
            {
                q: 'If you could hand a postcard to Ayachi (or Tunisia\'s President) right now, what would you say in your own words?',
                starters: ['Dear Ayachi, thank you for refusing to bow to injustice...', 'Defending human rights is not a crime—we stand with you...', 'Your Excellency, please release Ayachi immediately because...']
            }
        ],
        'daria-egereva': [
            {
                q: 'Daria faces up to 20 years in prison for protecting Selkup Indigenous land, language, and climate justice. What was your first reaction to her story?',
                starters: ['Treating the protection of culture and Earth as a crime is...', 'Daria\'s courage in speaking for her people makes me feel...', 'What saddens me most is losing Indigenous languages and lands...']
            },
            {
                q: 'Why does protecting Indigenous lands and native languages matter for everyone around the world?',
                starters: ['Losing a language and homeland erases a people\'s memory because...', 'Climate change affects all of us, so we must stand with Daria...', 'Every culture deserves respect and protection...']
            },
            {
                q: 'In your own words, write encouragement for Daria or a firm message to Russian authorities:',
                starters: ['Dear Daria, people around the world care about Indigenous rights and our planet...', 'Protecting land and climate is never terrorism—free Daria now...', 'Thank you for speaking bravely on the world stage; you are not alone...']
            }
        ],
        'humphrey-polepole': [
            {
                q: 'Humphrey was abducted from his home after criticizing the government, leaving blood at the scene while his elderly mother still has no word of him. What struck you most?',
                starters: ['Thinking of his elderly mother waiting every day without answers makes me feel...', 'Vanishing from your own home just for criticizing the government is...', 'What terrifies me most is the government refusing to reveal his fate...']
            },
            {
                q: 'Why is enforced disappearance considered one of the cruelest human rights violations? If it happened near you, how would you hope the world responds?',
                starters: ['Not knowing whether a loved one is alive is endless torture...', 'If this happened to someone I know, I would hope the world never forgets...', 'Citizens must be able to criticize the government without fear...']
            },
            {
                q: 'Write words of comfort for Humphrey\'s mother and family, or demand the truth from Tanzania\'s President:',
                starters: ['Dear Humphrey\'s family, we have not forgotten him and keep demanding the truth...', 'Dear President, please disclose Humphrey\'s whereabouts immediately...', 'May this postcard bring strength to his waiting mother...']
            }
        ],
        'imaan-and-hadi': [
            {
                q: 'Imaan and Hadi fell in love fighting human rights cases together, yet were both sentenced to long prison terms for social media posts. What are your thoughts?',
                starters: ['Being jailed just for speaking up for minorities online feels...', 'Seeing this courageous couple forced apart makes me feel...', 'We post online every day—it is hard to imagine facing prison for truth...']
            },
            {
                q: 'Where is the line between online free speech and using cyber laws to silence critics?',
                starters: ['Supporting minorities and holding power accountable online is a citizen\'s right...', 'If even lawyers are jailed for speaking truth online, everyone will be afraid...', 'Cyber laws must never become a weapon to silence the public...']
            },
            {
                q: 'Write your own wishes to Imaan and Hadi or your appeal to Pakistani authorities:',
                starters: ['Dear Imaan and Hadi, your shared courage for justice inspires us...', 'Speaking truth online is not a crime—please free Imaan and Hadi...', 'Wishing you strength and a joyful reunion soon...']
            }
        ],
        'marwa-arafa': [
            {
                q: 'Marwa was arrested in front of her two-year-old daughter simply for helping detained children and families, missing six years of her daughter\'s childhood. What image came to mind first?',
                starters: ['Imagining a two-year-old watching her mother taken away breaks my heart...', 'Six stolen years while her daughter grew to age eight is...', 'Being jailed for six years out of pure kindness is deeply unfair...']
            },
            {
                q: 'From the perspective of children\'s rights and motherhood, how deeply does prolonged detention without fair trial harm a family?',
                starters: ['A child only gets one childhood with their mother, and no state should...', 'Helping vulnerable children is humanity\'s finest empathy, never a crime...', 'Detaining her for six years without evidence violates both mother and child...']
            },
            {
                q: 'Write a warm message to Marwa and her 8-year-old daughter, or call on Egypt\'s Prosecutor General to free her:',
                starters: ['Dear Marwa and your sweet daughter, sending you a huge hug...', 'Helping prisoners\' families is not a crime—let Marwa go home...', 'May this postcard remind you the world has not forgotten you...']
            }
        ],
        'owen-chow': [
            {
                q: 'At 23, Owen Chow joined a peaceful unofficial primary election and received over 12 years in prison plus three years of solitary confinement. How does this make you feel?',
                starters: ['Losing over 12 years of his youth for peaceful participation makes me feel...', 'Hearing he endured three years of solitary confinement is...', 'Seeing freedoms shrink so drastically makes me reflect on...']
            },
            {
                q: 'Owen wrote: "Prisoners have the right to seek knowledge; freedom of thought should never be restricted on absurd grounds." What resonates with you?',
                starters: ['Reading and free thought are basic human dignity even behind walls...', 'Peacefully running in an election should be normal in any free society...', 'This reminds me that our freedom of speech should never be taken for granted...']
            },
            {
                q: 'Write your own encouragement across prison walls to Owen Chow, or an appeal to Hong Kong authorities:',
                starters: ['Dear Owen, we are thinking of you and want to tell you...', 'Peaceful political participation is not a crime—release Owen Chow...', 'May this small light reach you across the walls; please stay safe...']
            }
        ],
        'rokiatou-doumbia': [
            {
                q: '"Rose Vie Chère" helped women start businesses and shared food, yet received 10 years in prison for livestreaming about high living costs. What feels most unjust here?',
                starters: ['Getting 10 years just for saying food is too expensive is...', 'She was so kind to vulnerable women, yet jailed for speaking everyday truth...', 'We complain about rising prices too—truth is not discrediting a nation...']
            },
            {
                q: 'When citizens speak out about high prices and hardship, is that "discrediting the state" or caring for their country? Why?',
                starters: ['Voicing people\'s hardship shows deep love for the country and hope for change...', 'Silencing complaints only hides problems instead of solving them...', 'Everyone has the right to discuss living conditions online...']
            },
            {
                q: 'Write encouragement for "Rose Vie Chère" or call on Mali\'s authorities to release her:',
                starters: ['Dear Rose Vie Chère, thank you for speaking up for ordinary families and women...', 'Caring about people\'s daily bread is not a crime—free Rokiatou...', 'We are cheering for you from afar; stay strong and keep smiling...']
            }
        ],
        'ruth-lopez': [
            {
                q: 'Ruth fearlessly exposed government corruption, yet was raided at night under a state of emergency and held incommunicado for over 40 hours. What moved you most?',
                starters: ['I deeply admire her courage in exposing corruption despite the danger...', 'Being taken at night with her family unable to find her for 40 hours must be...', 'Jailing anti-corruption defenders instead of addressing corruption is...']
            },
            {
                q: 'What happens to a society when nobody dares to investigate corruption or hold leaders accountable?',
                starters: ['Without people exposing corruption, power stops answering to citizens...', 'A state of emergency must never be an excuse to arrest lawyers...', 'Transparency and integrity need brave defenders like Ruth...']
            },
            {
                q: 'Write words of solidarity to Ruth and her family, or your appeal to El Salvador\'s Attorney General:',
                starters: ['Dear Ruth, thank you for standing with truth in difficult times...', 'Fighting corruption is not a crime—please release Ruth López...', 'Truth cannot be locked behind walls; we stand with you...']
            }
        ]
    };

    // 韓文 3 階段 ORID 反思題庫
    const CASE_REFLECTION_PROMPTS_KO = {
        'ayachi-hammami': [
            {
                q: '튀니지 변호사 아야치 함마미는 법정에서 남을 변호하다 오히려 투옥되어 45일간 단식 투쟁을 벌였습니다. 어느 장면이 가장 충격적이거나 안타까웠나요?',
                starters: ['가장 믿기 어려웠던 점은 변호사마저 이런 이유로...', '옥중에서 45일간 단식했다는 이야기를 듣고 마음이...', '변호사까지 감옥에 가두는 나라라면...']
            },
            {
                q: '약자나 비판자를 변호하는 변호사들이 두려워서 나서지 못하게 된다면, 우리 삶은 어떻게 변할까요?',
                starters: ['독립된 사법과 용기 있는 변호사가 없다면 평범한 시민은...', '모든 사람은 공정한 재판을 받을 권리가 있습니다, 왜냐하면...', '지금 우리가 누리는 자유를 더 소중히 여기게 되었습니다...']
            },
            {
                q: '지금 아야치(또는 튀니지 대통령)에게 직접 엽서를 건넬 수 있다면, 나만의 말로 무엇을 전하고 싶나요?',
                starters: ['친애하는 아야치 님, 정의를 위해 굽히지 않으신 용기에 감사드립니다...', '타인의 권리를 지키는 것은 죄가 아닙니다. 함께 연대합니다...', '존경하는 대통령 각하, 아야치를 즉시 석방해 주십시오...']
            }
        ],
        'daria-egereva': [
            {
                q: '다리아는 셀쿠프 선주민의 땅·언어와 기후 정의를 지키려다 최대 20년 중형 위기에 처했습니다. 이 이야기를 보고 가장 먼저 든 느낌은 무엇인가요?',
                starters: ['자신의 문화와 지구를 지키는 일이 범죄가 된다니 너무...', '부족을 위해 목소리를 낸 다리아의 용기를 보며...', '선주민의 언어와 땅이 위협받는 현실이 가장 안타깝습니다...']
            },
            {
                q: '선주민의 땅과 모국어를 지키는 일이 왜 전 세계 모든 사람에게 중요할까요?',
                starters: ['언어와 땅을 잃는 것은 한 민족의 기억을 잃는 것과 같기 때문에...', '기후 위기는 온 지구에 영향을 미치므로 다리아를 응원해야 합니다...', '모든 문화는 억압받지 않고 존중받아야 합니다...']
            },
            {
                q: '다리아에게 전하고 싶은 응원이나 러시아 당국에 보내는 입장을 나만의 말로 적어 보세요:',
                starters: ['친애하는 다리아 님, 멀리서도 선주민 문화와 지구를 걱정하며 응원합니다...', '땅과 기후를 지키는 것은 테러리즘이 아닙니다. 다리아를 석방하세요...', '국제 무대에 용감히 서 주셔서 감사합니다. 당신은 혼자가 아닙니다...']
            }
        ],
        'humphrey-polepole': [
            {
                q: '험프리는 정부를 비판했다는 이유로 집에서 납치돼 「강제 실종」되었고, 연로한 어머니는 아직도 생사를 모릅니다. 가장 마음에 와닿은 부분은 무엇인가요?',
                starters: ['연로한 어머니가 매일 소식을 기다리며 애태우는 모습을 떠올리니...', '정부를 비판했다고 집에서 흔적도 없이 사라진다는 것이...', '정부가 사실조차 인정하지 않고 행방을 숨기는 점이 가장 무섭습니다...']
            },
            {
                q: '「강제 실종」이 왜 국제인권법에서 가장 잔혹한 침해 중 하나로 꼽힐까요? 우리 주변에 일어난다면 세상이 어떻게 응답하길 바랄까요?',
                starters: ['가족의 생사조차 모르는 것은 끝없는 고문과 같기 때문에...', '우리 곁에서 이런 일이 일어난다면 세상이 결코 잊지 않기를...', '시민은 공포 없이 정부를 비판할 권리가 있어야 합니다...']
            },
            {
                q: '험프리의 어머니와 가족에게 전하는 위로, 또는 탄자니아 정부에 진실을 요구하는 말을 써 보세요:',
                starters: ['친애하는 험프리 님 가족분들께, 우리는 그를 잊지 않고 함께 진실을 묻겠습니다...', '존경하는 탄자니아 대통령님, 험프리의 행방을 즉시 공개하고 석방해 주세요...', '기다리는 어머님께 이 엽서가 작은 힘이 되길 바랍니다...']
            }
        ],
        'imaan-and-hadi': [
            {
                q: '이만과 하디는 함께 인권 소송을 하며 사랑에 빠진 변호사 부부인데, SNS에서 소수자를 연대했다는 이유로 함께 중형을 받고 떨어지게 되었습니다. 어떤 생각이 들었나요?',
                starters: ['온라인에서 약자를 대변했다고 부부가 모두 투옥되다니...', '함께 정의를 지키던 부부가 강제로 떨어지게 되어 마음이...', '우리도 매일 SNS에 글을 쓰는데 글 하나로 중형을 받는다니...']
            },
            {
                q: '「온라인 표현의 자유」와 「법으로 비판의 입을 막는 것」의 경계는 어디라고 생각하나요?',
                starters: ['온라인에서 약자와 연대하고 권력을 감시하는 것은 시민의 당연한 권리...', '변호사마저 온라인에서 진실을 말했다고 처벌받으면 아무도...', '사이버 법률이 정부 비판을 막는 도구가 되어서는 안 됩니다...']
            },
            {
                q: '용감한 두 부부에게 보내는 축복이나 파키스탄 당국에 보내는 촉구를 나만의 말로 적어 보세요:',
                starters: ['친애하는 이만 님과 하디 님, 함께 정의를 지킨 용기에 감동했습니다...', '온라인에서 진실을 말하는 것은 범죄가 아닙니다. 두 분을 석방하세요...', '건강히 버텨 하루빨리 자유를 되찾고 다시 손을 맞잡으시길 빕니다...']
            }
        ],
        'marwa-arafa': [
            {
                q: '마르와는 구금된 아이들과 가족을 도왔다는 이유로 두 살 딸 앞에서 체포되어 6년째 딸의 성장을 지켜보지 못하고 있습니다. 어떤 장면이 가장 먼저 떠올랐나요?',
                starters: ['두 살 어린 딸이 엄마가 끌려가는 모습을 지켜봤을 생각을 하니...', '어느새 여덟 살이 된 딸과 빼앗긴 6년의 시간이...', '선한 마음으로 남을 도왔는데 6년이나 갇혀 있다니 너무 부당합니다...']
            },
            {
                q: '「아동 권리」와 「어머니」의 관점에서 볼 때, 공정한 재판 없는 장기 구금이 한 가정에 어떤 상처를 남긴다고 생각하나요?',
                starters: ['아이가 엄마의 품을 필요로 하는 어린 시절은 단 한 번뿐인데...', '약자와 아이를 돕는 공감은 인류의 가장 소중한 가치입니다...', '증거 없이 6년간 구금하는 것은 모녀의 권리를 심각하게 침해합니다...']
            },
            {
                q: '마르와와 8살 딸에게 전하는 따뜻한 응원, 또는 이집트 당국에 석방을 촉구하는 글을 써 보세요:',
                starters: ['친애하는 마르와 님과 귀여운 따님께, 멀리서 큰 포옹을 보냅니다...', '수감자와 아이를 돕는 것은 범죄가 아닙니다. 마르와를 집으로 돌려보내세요...', '세상은 두 분을 잊지 않았습니다. 하루빨리 재회하시길 기원합니다...']
            }
        ],
        'owen-chow': [
            {
                q: '오언 차우는 23세에 평화로운 비공식 예비선거에 참여했다가 12년 넘는 중형과 3년간의 독방 감금을 겪었습니다. 이 사례를 보고 어떤 마음이 들었나요?',
                starters: ['23세의 빛나는 청춘에 평화적 정치 참여로 12년 형을 받다니...', '3년간 독방에 갇혀 독서마저 제한받았다는 이야기를 듣고...', '자유가 사라져 가는 현실을 보며 많은 생각이 들었습니다...']
            },
            {
                q: '오언 차우는 「수감자에게도 지식을 얻을 권리가 있으며 사상의 자유를 제한해서는 안 된다」고 말했습니다. 어떤 공감이 드나요?',
                starters: ['생각하고 책을 읽는 것은 담장 안에서도 지켜져야 할 기본 존엄입니다...', '평화롭게 선거에 참여하는 것은 민주 사회에서 자연스러운 권리입니다...', '우리가 누리는 표현의 자유가 결코 당연한 것이 아님을 깨달았습니다...']
            },
            {
                q: '담장을 넘어 오언 차우에게 전하고 싶은 응원, 또는 홍콩 당국에 보내는 요구를 적어 보세요:',
                starters: ['친애하는 오언 차우 님, 멀리서도 계속 지켜보며 응원하고 있습니다...', '평화로운 예비선거 참여는 범죄가 아닙니다. 즉시 석방해 주세요...', '이 작은 빛이 담장을 넘어 닿길 바랍니다. 꼭 건강을 챙기세요...']
            }
        ],
        'rokiatou-doumbia': [
            {
                q: '「로즈 비 셰르」 로키아투는 취약 여성을 돕고 식량을 나누던 활동가였는데, 라이브 방송에서 물가가 너무 비싸다고 말했다가 10년 중형을 받았습니다. 어떤 점이 가장 안타깝나요?',
                starters: ['물가가 비싸다고 말한 것만으로 10년 징역형이라니 너무...', '어려운 여성들을 돕던 따뜻한 분이 민생의 진실을 말했다고 투옥되다니...', '우리도 평소에 물가 걱정을 하는데 진실이 국가 모욕이라니...']
            },
            {
                q: '시민이 고물가와 생활고를 비판하는 것은 「국가 명예 훼손」일까요, 「고향에 대한 애정」일까요? 왜 그렇게 생각하나요?',
                starters: ['시민의 고통을 말하는 것은 나라를 사랑하고 개선을 바라기 때문입니다...', '힘들다는 말조차 못 하게 하면 문제는 해결되지 않고 덮일 뿐입니다...', '누구나 온라인에서 삶의 어려움을 자유롭게 말할 권리가 있습니다...']
            },
            {
                q: '「로즈 비 셰르」에게 전하는 응원이나 말리 당국에 석방을 촉구하는 진심을 적어 보세요:',
                starters: ['친애하는 로즈 비 셰르 님, 서민과 여성을 대변해 주셔서 감사합니다...', '시민의 먹거리를 걱정하는 것은 죄가 아닙니다. 로키아투를 석방하세요...', '멀리서도 응원합니다. 건강하시고 하루빨리 자유를 되찾으시길 바랍니다...']
            }
        ],
        'ruth-lopez': [
            {
                q: '루스는 오랜 기간 정부 부패를 폭로하다 국가 비상사태 아래 심야 기습 체포되어 40시간 넘게 가족과 연락이 끊겼습니다. 가장 인상 깊었던 점은 무엇인가요?',
                starters: ['위험을 무릅쓰고 부패를 폭로한 그녀의 용기가 정말 존경스럽습니다...', '한밤중에 끌려가 40시간 넘게 행방조차 모를 때 가족의 공포가...', '부패를 고발한 사람이 오히려 감옥에 갇히다니 너무 부당합니다...']
            },
            {
                q: '사회에 루스처럼 정부를 감시하고 부패를 폭로하는 사람이 없다면 어떤 일이 벌어질까요?',
                starters: ['부패를 고발할 사람이 없다면 권력은 국민에게 책임을 지지 않을 것입니다...', '비상사태를 핑계로 변호사를 체포해서는 안 됩니다...', '청렴과 투명성을 지키는 용기 있는 사람들 편에 서야 합니다...']
            },
            {
                q: '루스와 가족에게 보내는 연대, 또는 엘살바도르 검찰총장에게 보내는 요구를 적어 보세요:',
                starters: ['친애하는 루스 님, 어려운 시기에도 진실 편에 서 주셔서 감사합니다...', '반부패와 인권 옹호는 범죄가 아닙니다. 루스 로페스를 즉시 석방하세요...', '진실은 담장 안에 가둘 수 없습니다. 우리가 함께합니다...']
            }
        ]
    };

    const GENERIC_PROMPTS = {
        zh: [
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
                starters: ['我想對當事人說：我們沒有忘記你...', '和平發聲從來不是犯罪，請立即釋放...', '願這張明信片能帶給你一點光與勇氣...']
            }
        ],
        en: [
            {
                q: 'After reading this story and watching the film, which detail shocked, moved, or felt most unfair to you?',
                starters: ['What shocked me most is...', 'What feels deeply unfair is...', 'Thinking about them and their family, I feel...']
            },
            {
                q: 'If this happened to you or someone you love, which basic human right was taken away, and how would you hope the world responds?',
                starters: ['I believe everyone deserves...', 'If this happened near me, I would hope the world...', 'This reminds me that freedom and human rights...']
            },
            {
                q: 'Finally, write a heartfelt message in your own words to the individual (or the authorities):',
                starters: ['I want to tell them: we have not forgotten you...', 'Peaceful expression is never a crime—please release...', 'May this postcard bring you a little light and courage...']
            }
        ],
        ko: [
            {
                q: '이 사례의 이야기와 영상을 본 뒤, 어떤 부분이 가장 충격적이거나 안타깝고 부당하게 느껴졌나요?',
                starters: ['가장 충격적이었던 점은...', '너무 부당하다고 느낀 부분은...', '당사자와 가족의 상황을 떠올리니...']
            },
            {
                q: '만약 나와 소중한 사람에게 이런 일이 일어난다면 어떤 기본 인권이 침해된 것이며, 세상이 어떻게 응답하길 바랄까요?',
                starters: ['모든 사람은 마땅히 ...을(를) 누려야 한다고 생각합니다', '우리 주변에서 일어난다면 세상이...', '자유와 인권이 결코 당연하지 않다는 것을 느꼈습니다...']
            },
            {
                q: '마지막으로 당사자(또는 당국)에게 전하고 싶은 진심을 나만의 말로 적어 보세요:',
                starters: ['당사자분께 전하고 싶습니다. 우리는 당신을 잊지 않았습니다...', '평화로운 발언은 범죄가 아닙니다. 즉시 석방해 주세요...', '이 엽서가 작은 빛과 용기가 되기를 바랍니다...']
            }
        ]
    };

    function getActiveLang(lang) {
        if (lang === 'en' || lang === 'ko' || lang === 'zh') return lang;
        return (global.I18n && typeof global.I18n.getLang === 'function') ? global.I18n.getLang() : 'zh';
    }

    function getPromptsForCase(caseId, lang) {
        const l = getActiveLang(lang);
        const bank = l === 'en' ? CASE_REFLECTION_PROMPTS_EN : (l === 'ko' ? CASE_REFLECTION_PROMPTS_KO : CASE_REFLECTION_PROMPTS_ZH);
        return bank[caseId] || GENERIC_PROMPTS[l] || GENERIC_PROMPTS.zh;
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

    function composeOfflinePostcard(caseData, answers, mood, targetType = 'solidarity', lang) {
        const l = getActiveLang(lang);
        const a1 = (answers[0] || '').trim();
        const a2 = (answers[1] || '').trim();
        const a3 = (answers[2] || '').trim();

        if (l === 'en') {
            if (targetType === 'authority') {
                const toTitle = (caseData.postcard && caseData.postcard.authorityTo) || `Authorities of ${caseData.region}`;
                const parts = [];
                parts.push(`Dear ${toTitle},`);
                parts.push(`I am writing with deep concern regarding ${caseData.nameEn || caseData.name} in ${caseData.region}.`);
                if (a1) parts.push(a1);
                if (a2) parts.push(a2);
                if (a3) parts.push(a3);
                else parts.push(`Please uphold international human rights obligations and release ${caseData.nameEn || caseData.name} immediately.`);
                parts.push('Yours sincerely,');
                return parts.join('\n');
            }
            const parts = [];
            parts.push(`Dear ${caseData.nameEn || caseData.name} and family,`);
            const moodLine = mood ? `Hearing your story made me feel ${mood}.` : 'Hearing your story moved me deeply.';
            parts.push(a1 ? `${moodLine} ${a1}` : moodLine);
            if (a2) parts.push(a2);
            if (a3) parts.push(a3);
            else parts.push('Please stay strong—we stand with you and you are not alone!');
            parts.push('With warmest solidarity,');
            return parts.join('\n');
        }

        if (l === 'ko') {
            if (targetType === 'authority') {
                const toTitle = (caseData.postcard && caseData.postcard.authorityTo) || `${caseData.region} 당국`;
                const parts = [];
                parts.push(`존경하는 ${toTitle}께:`);
                parts.push(`저는 ${caseData.region}의 ${caseData.name}(${caseData.nameEn}) 사건에 깊은 우려를 표합니다.`);
                if (a1) parts.push(a1);
                if (a2) parts.push(a2);
                if (a3) parts.push(a3);
                else parts.push(`국제 인권 의무를 준수하여 ${caseData.name}님을 즉각 석방하고 안전과 공정한 재판을 보장해 주십시오.`);
                parts.push('진심으로 촉구합니다.');
                return parts.join('\n');
            }
            const parts = [];
            parts.push(`친애하는 ${caseData.name}님과 가족분들께:`);
            const moodLine = mood ? `당신의 이야기를 듣고 마음이 ${mood}으로 가득했습니다.` : '당신의 이야기를 듣고 멀리서도 깊이 마음 쓰고 있습니다.';
            parts.push(a1 ? `${moodLine} ${a1}` : moodLine);
            if (a2) parts.push(a2);
            if (a3) parts.push(a3);
            else parts.push('꼭 건강하시고 희망을 잃지 마세요. 당신은 혼자가 아닙니다!');
            parts.push('진심을 담아 응원하는 친구가');
            return parts.join('\n');
        }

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

    async function callGeminiFacilitator({ apiKey, model, caseData, mood, history, userMessage, lang }) {
        const l = getActiveLang(lang);
        const replyLangInstruction = l === 'en'
            ? 'Respond warmly and concisely in English (about 60–110 words).'
            : (l === 'ko'
                ? '반드시 자연스럽고 따뜻한 한국어(존댓말)로 간결하게 답변하세요 (약 80~150자).'
                : '一律使用繁體中文，回覆精簡親切（約 80～140 字）。');

        let historyText = '';
        history.forEach(item => {
            if (item.role === 'user') historyText += `Student: ${item.text}\n`;
            if (item.role === 'bot' || item.role === 'assistant') historyText += `Guide: ${item.text}\n`;
        });

        const moodCtx = mood ? `\n(The student marked their current feeling as: "${mood}". Gently acknowledge this feeling first.)` : '';

        const systemPrompt = `You are a warm Human Rights Reflection Guide for "Write for Rights 2026", helping students reflect on a real human rights case before writing their own solidarity postcard.

[Current Case]
- Region & Person: ${caseData.region} | ${caseData.name} (${caseData.nameEn})
- Core Appeal: ${caseData.badge}
- Summary: ${caseData.shortSummary}
- Quote: ${caseData.quote}
- Rights at Stake: ${(caseData.rights || []).map(r => r.title).join(', ')}

[Guidelines]
1. Be warm, empathetic, and never preachy: validate the student's thoughts and feelings first.
2. Socratic / ORID reflection: ask only ONE specific, approachable follow-up question each turn to help them move from story -> empathy -> heartfelt message.
3. Do not write the entire postcard for them yet; guide them to express their own voice. ${replyLangInstruction}
4. At the very end of your reply, provide 3 short suggested next thoughts in the same language (each under 16 words/chars), strictly on the last line formatted as:
[SUGGESTION] Idea 1 | Idea 2 | Idea 3

[Conversation So Far]
${historyText}
Student's latest message: "${userMessage}"${moodCtx}
Your warm response:`;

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
            ? `A formal appeal letter to authorities (${caseData.postcard.authorityTo})`
            : `A warm solidarity letter to the individual and family (${caseData.postcard.solidarityTo})`;

        let langRule = 'Write in warm, sincere Traditional Chinese (55–120 characters) so it fits cleanly on a postcard.';
        if (language === 'en') {
            langRule = 'Write in natural, concise English (40–70 words, under 400 characters) so it fits cleanly on a postcard.';
        } else if (language === 'ko') {
            langRule = 'Write in natural, sincere Korean (60–140 characters) so it fits cleanly on a postcard.';
        } else if (language === 'bilingual') {
            langRule = 'Write a short English paragraph (25–40 words) followed by a newline and Traditional Chinese (40–65 characters), keeping it concise for a postcard.';
        }

        const prompt = `You are helping a student turn their own real reflection into a personalized "Write for Rights 2026" solidarity postcard.

[Case] ${caseData.region} | ${caseData.name} (${caseData.nameEn})
[Recipient] ${targetDesc}
[Student's Real Reflections]
${studentInputs}

[Requirements]
1. Faithfully preserve the student's own perspective, feelings, and voice—do not sound like a generic template.
2. ${langRule}
3. Output ONLY the postcard body text itself—no "To:", "From:", headings, quotation marks, or extra commentary.`;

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
            throw new Error('Teacher Gemini API key not set');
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
        en: 'English',
        ko: 'Korean (한국어)',
        fr: 'French (Français)',
        es: 'Spanish (Español)',
        ar: 'Arabic (العربية)',
        ru: 'Russian (Русский)',
        'zh-TW': 'Traditional Chinese (繁體中文)'
    };

    async function translatePostcardText({ apiKey, model = 'gemini-2.5-flash', text, targetLang = 'en', caseData = null, bilingual = false }) {
        const cleanText = String(text || '').trim();
        if (!cleanText) throw new Error('No text to translate');
        const langName = TRANSLATE_LANG_NAMES[targetLang] || targetLang;
        const caseCtx = caseData ? `Case context: ${caseData.region} ${caseData.name} (${caseData.nameEn}).` : '';
        const prompt = `You are a professional human rights letter translator assisting a "Write for Rights 2026" student in translating their postcard into natural, polite, and accurate ${langName}. ${caseCtx}

[Original Text]
${cleanText}

[Requirements]
1. Preserve the writer's sincere tone (firm and respectful for authorities; warm and heartfelt for individuals/families).
2. Accurately render proper names and place names.
3. Keep the translation concise so it fits on a postcard (under 80 words for Western languages, under 150 chars for CJK).
4. ${bilingual ? `Output the ${langName} translation first, followed by two newlines and the original text.` : `Output ONLY the translated ${langName} text without quotes, titles, or commentary.`}`;

        return callGeminiRaw({ apiKey, model, prompt, temperature: 0.35, maxOutputTokens: 640 });
    }

    async function translateSelectionStrict({ apiKey, model = 'gemini-2.5-flash', text, targetLang = 'zh-TW' }) {
        const cleanText = String(text || '').trim();
        if (!cleanText) throw new Error('No text to translate');
        const langName = TRANSLATE_LANG_NAMES[targetLang] || targetLang;
        const prompt = `Translate the following [Original] accurately into ${langName}.
Strict rules:
1. Translate ONLY the original word/phrase/sentence. Never expand, explain, or add names not present in the original.
2. If it is a single word or short phrase, output only the concise translated equivalent.
3. Output ONLY the translation without quotes, notes, or prefixes.

[Original]
${cleanText}`;

        return callGeminiRaw({ apiKey, model, prompt, temperature: 0.15, maxOutputTokens: 320 });
    }

    async function lookupDictionaryWithGemini({ apiKey, model = 'gemini-2.5-flash', query, contextText = '', lang }) {
        const cleanQuery = String(query || '').trim();
        if (!cleanQuery) throw new Error('Please select text first');
        const l = getActiveLang(lang);
        const outLang = l === 'en' ? 'English' : (l === 'ko' ? 'Korean' : 'Traditional Chinese');
        const ctxLine = contextText ? `\n[Context] ${String(contextText).slice(0, 220)}` : '';
        const prompt = `You are a friendly bilingual dictionary and human rights educator. Concisely explain the selected word/phrase in ${outLang}:

[Query] ${cleanQuery}${ctxLine}

[Format concisely within 150 words]
• Part of speech / Language: ...
• Core meaning: ...
• Meaning in this human rights context: ...
• Example sentence: ...`;

        return callGeminiRaw({ apiKey, model, prompt, temperature: 0.3, maxOutputTokens: 360 });
    }

    async function translateFreeWithDetect({ text, targetLang = 'zh-TW' }) {
        const cleanText = String(text || '').trim();
        if (!cleanText) throw new Error('No text to translate');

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

        const hasCJK = /[\u4e00-\u9fff]/.test(cleanText);
        const hasKo = /[\uac00-\ud7af]/.test(cleanText);
        const srcLang = hasKo ? 'ko' : (hasCJK ? 'zh-TW' : 'en');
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

        throw new Error('Translation service temporarily unreachable.');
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
