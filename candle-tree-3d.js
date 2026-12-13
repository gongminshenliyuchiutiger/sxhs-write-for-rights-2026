// 2026 寫信馬拉松｜3D 蠟燭樹希望森林獨立模組（由 index.html 載入，支援無縫雙視圖切換）
(function () {
    const TREE_VIEW_TEMPLATE = "\n\n<div id=\"scene-container\"></div>\n<div class=\"toast-notice\" id=\"tree-toast-notice\"></div>\n\n<!-- 頂部控制列 -->\n<div class=\"top-bar\" role=\"banner\">\n    <div class=\"brand-group\">\n        <button type=\"button\" class=\"btn-back\" onclick=\"CandleTreeView.close()\" title=\"返回 2026 寫信馬拉松主頁\">\n            <i class=\"fa-solid fa-arrow-left\"></i>\n            <span class=\"back-text\">寫明信片</span>\n        </button>\n        <div class=\"page-title-wrap\">\n            <div class=\"page-title\">\n                <svg class=\"candle-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 2C10.4 4.1 9.6 5.6 9.6 6.9a2.4 2.4 0 0 0 4.8 0C14.4 5.6 13.6 4.1 12 2zm-.6 7.8h1.2V11h-1.2V9.8zM8.5 11.5h7a1 1 0 0 1 1 1V20h1.5v2H6v-2h1.5v-7.5a1 1 0 0 1 1-1zm1.5 2.5v2.2c0 .6.4 1 1 1s1-.4 1-1V14h-2z\"/></svg>\n                2026 3D 蠟燭樹希望森林\n            </div>\n            <div class=\"stats-line\">\n                <span class=\"stats-desktop-only\"><i class=\"fa-solid fa-tree\"></i> 8 棵案例樹環繞中央大蠟燭</span>\n                <span class=\"stats-desktop-only\">·</span>\n                <span class=\"stats-pill\" id=\"total-cards-count\">已掛上 0 張明信片</span>\n            </div>\n        </div>\n    </div>\n\n    <div class=\"toolbar-actions\">\n        <button type=\"button\" class=\"tool-btn desktop-tool\" id=\"btn-lofi-music\" onclick=\"toggleLofiMusic()\" data-tip=\"Lo-Fi 輕音樂\" aria-label=\"Lo-Fi 輕音樂\">\n            <i class=\"fa-solid fa-music\" id=\"lofi-icon\"></i>\n            <span class=\"btn-label\" id=\"lofi-label\">Lo-Fi 音樂</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool\" onclick=\"openQrModal()\" data-tip=\"QR Code 掃碼寫信\" aria-label=\"QR Code 掃碼寫信\">\n            <i class=\"fa-solid fa-qrcode\"></i>\n            <span class=\"btn-label\">QR Code</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool\" onclick=\"refreshForestData()\" data-tip=\"重新整理\" aria-label=\"重新整理\">\n            <i class=\"fa-solid fa-arrows-rotate\" id=\"refresh-icon\"></i>\n            <span class=\"btn-label\">重新整理</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool\" onclick=\"exportCardsJson()\" data-tip=\"匯出 JSON\" aria-label=\"匯出 JSON\">\n            <i class=\"fa-solid fa-file-export\"></i>\n            <span class=\"btn-label\">匯出 JSON</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool\" onclick=\"openImportModal()\" data-tip=\"匯入 JSON\" aria-label=\"匯入 JSON\">\n            <i class=\"fa-solid fa-file-import\"></i>\n            <span class=\"btn-label\">匯入 JSON</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool\" id=\"btn-teacher-ai\" style=\"display:none;\" onclick=\"openTeacherAiModal()\" data-tip=\"AI 金鑰設定：免金鑰引導（點此設定）\" aria-label=\"設定教師 Gemini AI 金鑰\">\n            <i class=\"fa-solid fa-key\"></i>\n            <span class=\"btn-label\">AI 金鑰</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool\" id=\"btn-reflection-mode\" style=\"display:none;\" onclick=\"toggleReflectionModeSetting()\" data-tip=\"反思門檻：溫和版（點此切換）\" aria-label=\"切換反思嚴格或溫和模式\">\n            <i class=\"fa-solid fa-comments\" id=\"reflection-mode-icon\"></i>\n            <span class=\"btn-label\" id=\"reflection-mode-label\">溫和版</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool\" id=\"btn-batch-edit\" style=\"display:none;\" onclick=\"openBatchEditModal()\" data-tip=\"批次修改\" aria-label=\"批次修改\">\n            <i class=\"fa-solid fa-list-check\"></i>\n            <span class=\"btn-label\">批次修改</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool\" id=\"btn-export-media\" style=\"display:none;\" onclick=\"openMediaExportModal()\" data-tip=\"匯出圖檔 / PDF\" aria-label=\"匯出圖檔 / PDF\">\n            <i class=\"fa-solid fa-images\"></i>\n            <span class=\"btn-label\">匯出圖檔/PDF</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool\" id=\"btn-drag-toggle\" style=\"display:none;\" onclick=\"toggleDragMode()\" data-tip=\"3D 拖曳移動：關\" aria-label=\"3D 拖曳移動\">\n            <i class=\"fa-solid fa-arrows-up-down-left-right\"></i>\n            <span class=\"btn-label\" id=\"drag-toggle-label\">拖曳移動：關</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn desktop-tool danger-tool\" id=\"btn-clear-all\" style=\"display:none;\" onclick=\"confirmClearAllData()\" data-tip=\"清空學生資料\" aria-label=\"清空學生資料\">\n            <i class=\"fa-solid fa-trash-can\"></i>\n            <span class=\"btn-label\">清空全部</span>\n        </button>\n        <button type=\"button\" class=\"tool-btn btn-mobile-menu\" id=\"btn-mobile-menu\" onclick=\"toggleMobileToolsDrawer()\" data-tip=\"功能選單\" aria-label=\"功能選單\">\n            <i class=\"fa-solid fa-sliders\"></i>\n        </button>\n        <button type=\"button\" class=\"tool-btn\" id=\"btn-admin\" onclick=\"handleAdminButtonClick()\" data-tip=\"管理員登入\" aria-label=\"管理員登入\">\n            <i class=\"fa-solid fa-lock\" id=\"admin-icon\"></i>\n            <span class=\"btn-label\" id=\"admin-label\">管理員</span>\n        </button>\n    </div>\n</div>\n\n<!-- 小畫面收合式毛玻璃功能選單 -->\n<div class=\"mobile-tools-drawer\" id=\"mobile-tools-drawer\">\n    <div class=\"drawer-section-label\">一般功能</div>\n    <button type=\"button\" class=\"drawer-item\" id=\"mobile-drawer-lofi-btn\" onclick=\"toggleLofiMusic();\">\n        <i class=\"fa-solid fa-music\"></i> <span id=\"mobile-lofi-label\">Lo-Fi 輕音樂：關</span>\n    </button>\n    <button type=\"button\" class=\"drawer-item\" onclick=\"closeMobileToolsDrawer(); openQrModal();\">\n        <i class=\"fa-solid fa-qrcode\"></i> 學生掃描 QR Code 寫明信片\n    </button>\n    <button type=\"button\" class=\"drawer-item\" onclick=\"closeMobileToolsDrawer(); refreshForestData();\">\n        <i class=\"fa-solid fa-arrows-rotate\"></i> 重新整理樹上資料\n    </button>\n    <button type=\"button\" class=\"drawer-item\" onclick=\"closeMobileToolsDrawer(); exportCardsJson();\">\n        <i class=\"fa-solid fa-file-export\"></i> 匯出 JSON 備份檔\n    </button>\n    <button type=\"button\" class=\"drawer-item\" onclick=\"closeMobileToolsDrawer(); openImportModal();\">\n        <i class=\"fa-solid fa-file-import\"></i> 匯入 JSON 檔案\n    </button>\n\n    <div id=\"mobile-admin-drawer-section\" style=\"display:none; flex-direction:column; gap:6px; margin-top:4px; padding-top:6px; border-top:1px dashed rgba(255,224,102,0.3);\">\n        <div class=\"drawer-section-label\" style=\"color:var(--primary-yellow);\">管理員專屬工具</div>\n        <button type=\"button\" class=\"drawer-item\" id=\"mobile-drawer-ai-btn\" onclick=\"closeMobileToolsDrawer(); openTeacherAiModal();\">\n            <i class=\"fa-solid fa-key\"></i> <span id=\"mobile-ai-label\">AI 金鑰設定：免金鑰引導</span>\n        </button>\n        <button type=\"button\" class=\"drawer-item\" id=\"mobile-drawer-reflection-btn\" onclick=\"toggleReflectionModeSetting();\">\n            <i class=\"fa-solid fa-comments\"></i> <span id=\"mobile-reflection-label\">反思門檻：溫和版</span>\n        </button>\n        <button type=\"button\" class=\"drawer-item\" onclick=\"closeMobileToolsDrawer(); openBatchEditModal();\">\n            <i class=\"fa-solid fa-list-check\"></i> 批次修改明信片\n        </button>\n        <button type=\"button\" class=\"drawer-item\" onclick=\"closeMobileToolsDrawer(); openMediaExportModal();\">\n            <i class=\"fa-solid fa-images\"></i> 匯出圖檔 / PDF\n        </button>\n        <button type=\"button\" class=\"drawer-item\" id=\"mobile-drawer-drag-btn\" onclick=\"toggleDragMode(); closeMobileToolsDrawer();\">\n            <i class=\"fa-solid fa-arrows-up-down-left-right\"></i> <span id=\"mobile-drag-label\">3D 拖曳移動：關</span>\n        </button>\n        <button type=\"button\" class=\"drawer-item danger-item\" onclick=\"closeMobileToolsDrawer(); confirmClearAllData();\">\n            <i class=\"fa-solid fa-trash-can\"></i> 一鍵清空全部資料\n        </button>\n    </div>\n</div>\n\n<!-- 操作提示 -->\n<div class=\"hint-banner\" id=\"hint-banner\">\n    <i class=\"fa-solid fa-hand-pointer\"></i>\n    <span>拖曳旋轉視角 · 滾輪縮放 · 點按明信片閱讀內容</span>\n</div>\n\n<!-- 空白時溫馨提示 -->\n<div class=\"empty-state-badge\" id=\"empty-state-badge\">\n    <i class=\"fa-solid fa-seedling\" style=\"color: var(--primary-yellow);\"></i>\n    <span>森林目前等待第一張聲援明信片！請前往 <a href=\"#postcard-generator\" onclick=\"event.preventDefault(); CandleTreeView.close(true);\">製作明信片</a> 掛上樹，或點擊右上角匯入 JSON。</span>\n</div>\n\n<!-- 底部 8 棵樹導覽列與頁尾 -->\n<div class=\"bottom-dock\">\n    <div class=\"tree-nav-wrap\">\n        <button type=\"button\" class=\"tree-scroll-btn\" onclick=\"scrollTreeNav(-260)\" title=\"向左滑動\" aria-label=\"向左滑動\"><i class=\"fa-solid fa-chevron-left\"></i></button>\n        <div class=\"tree-nav-scroll\" id=\"tree-nav-scroll\">\n            <!-- 由 JS 動態產生全景 + 8 棵樹按鈕 -->\n        </div>\n        <button type=\"button\" class=\"tree-scroll-btn\" onclick=\"scrollTreeNav(260)\" title=\"向右滑動\" aria-label=\"向右滑動\"><i class=\"fa-solid fa-chevron-right\"></i></button>\n    </div>\n    <div class=\"site-footer\" role=\"contentinfo\">\n        <a href=\"https://www.facebook.com/happyliyuchilltiger/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"footer-fb-link\">\n            <i class=\"fa-brands fa-facebook\"></i>\n            快樂鯉魚秋老虎\n        </a>\n        <div class=\"footer-copyright\">Copyright © Liyuchiutiger Gongminshen</div>\n    </div>\n</div>\n\n<!-- 1. 明信片閱讀／管理員編輯 Modal -->\n<div class=\"modal-backdrop\" id=\"card-modal\">\n    <div class=\"modal-box\">\n        <div class=\"modal-header\">\n            <div class=\"modal-title\" id=\"card-modal-title\">\n                <i class=\"fa-solid fa-envelope-open-text\"></i>\n                <span>聲援明信片</span>\n            </div>\n            <button type=\"button\" class=\"modal-close\" onclick=\"closeCardModal()\" aria-label=\"關閉\">\n                <i class=\"fa-solid fa-xmark\"></i>\n            </button>\n        </div>\n\n        <div class=\"postcard-viewer\">\n            <div class=\"pv-watermark\" aria-hidden=\"true\"><svg class=\"candle-svg\" viewBox=\"0 0 24 24\"><path d=\"M12 2C10.4 4.1 9.6 5.6 9.6 6.9a2.4 2.4 0 0 0 4.8 0C14.4 5.6 13.6 4.1 12 2zm-.6 7.8h1.2V11h-1.2V9.8zM8.5 11.5h7a1 1 0 0 1 1 1V20h1.5v2H6v-2h1.5v-7.5a1 1 0 0 1 1-1zm1.5 2.5v2.2c0 .6.4 1 1 1s1-.4 1-1V14h-2z\"/></svg></div>\n            <div class=\"pv-left\">\n                <div class=\"pv-to\" id=\"pv-to\"></div>\n                <div class=\"pv-body\" id=\"pv-body\"></div>\n                <div class=\"pv-from\" id=\"pv-from\"></div>\n            </div>\n            <div class=\"pv-right\">\n                <div class=\"pv-stamp\">\n                    <i class=\"fa-solid fa-stamp\"></i>\n                    <span>POST</span>\n                </div>\n                <div class=\"pv-address\" id=\"pv-address\"></div>\n            </div>\n        </div>\n\n        <div class=\"card-meta-bar\">\n            <span id=\"pv-case-info\"></span>\n            <span id=\"pv-time-info\"></span>\n        </div>\n\n        <!-- 同案例上下張快速切換（支援鍵盤 ↑ / ↓ 方向鍵） -->\n        <div class=\"same-case-switcher\" id=\"same-case-switcher\">\n            <button type=\"button\" class=\"mini-chip-btn\" id=\"btn-prev-same-case\" onclick=\"switchSameCaseCard(-1)\" style=\"padding:6px 12px; font-size:0.82rem;\">\n                <i class=\"fa-solid fa-arrow-up\"></i> 上一張\n            </button>\n            <div class=\"same-case-counter\">\n                <span id=\"same-case-counter-text\">第 1 / 1 張</span>\n                <span class=\"same-case-hint\">（可按鍵盤 ↑ / ↓ 切換）</span>\n            </div>\n            <button type=\"button\" class=\"mini-chip-btn\" id=\"btn-next-same-case\" onclick=\"switchSameCaseCard(1)\" style=\"padding:6px 12px; font-size:0.82rem;\">\n                下一張 <i class=\"fa-solid fa-arrow-down\"></i>\n            </button>\n        </div>\n\n        <!-- 管理員編輯區（登入後才顯示） -->\n        <div class=\"admin-panel\" id=\"admin-edit-panel\" style=\"display:none;\">\n            <div class=\"admin-panel-title\">\n                <i class=\"fa-solid fa-pen-to-square\"></i> 管理員編輯與移動位置\n            </div>\n\n            <div class=\"form-grid\">\n                <div class=\"form-group\">\n                    <label for=\"edit-case\">所屬案例樹</label>\n                    <select id=\"edit-case\" class=\"form-input\"></select>\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"edit-to\">收件對象 (To)</label>\n                    <input type=\"text\" id=\"edit-to\" class=\"form-input\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"edit-font-family\">字體</label>\n                    <select id=\"edit-font-family\" class=\"form-input\">\n                        <option value=\"'Klee One', cursive\">手寫風</option>\n                        <option value=\"'Caveat', cursive\">英文草寫</option>\n                        <option value=\"'Noto Sans TC', sans-serif\">標準黑體</option>\n                        <option value=\"'Courier New', monospace\">打字機風</option>\n                    </select>\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"edit-font-size\">文字大小</label>\n                    <select id=\"edit-font-size\" class=\"form-input\">\n                        <option value=\"1.2rem\">大 (強調)</option>\n                        <option value=\"1rem\">中 (標準)</option>\n                        <option value=\"0.9rem\">小 (寫多一點)</option>\n                        <option value=\"0.8rem\">特小 (長文專用)</option>\n                        <option value=\"0.7rem\">極小 (塞滿滿)</option>\n                    </select>\n                </div>\n                <div class=\"form-group full\">\n                    <label for=\"edit-body\">內文 (Message)</label>\n                    <textarea id=\"edit-body\" class=\"form-input\"></textarea>\n                </div>\n                <div class=\"form-group full\">\n                    <label for=\"edit-from\">署名 (From)</label>\n                    <input type=\"text\" id=\"edit-from\" class=\"form-input\">\n                </div>\n            </div>\n\n            <div class=\"range-group\">\n                <div class=\"range-row\">\n                    <label for=\"edit-pos-angle\"><i class=\"fa-solid fa-rotate\"></i> 環繞角度</label>\n                    <input type=\"range\" id=\"edit-pos-angle\" min=\"0\" max=\"360\" step=\"1\">\n                    <span class=\"range-val\" id=\"val-pos-angle\">0°</span>\n                </div>\n                <div class=\"range-row\">\n                    <label for=\"edit-pos-height\"><i class=\"fa-solid fa-arrows-up-down\"></i> 掛載高度</label>\n                    <input type=\"range\" id=\"edit-pos-height\" min=\"1.8\" max=\"6.2\" step=\"0.05\">\n                    <span class=\"range-val\" id=\"val-pos-height\">3.5</span>\n                </div>\n                <div class=\"range-row\">\n                    <label for=\"edit-pos-radius\"><i class=\"fa-solid fa-arrows-left-right\"></i> 離樹心距</label>\n                    <input type=\"range\" id=\"edit-pos-radius\" min=\"0.8\" max=\"2.8\" step=\"0.05\">\n                    <span class=\"range-val\" id=\"val-pos-radius\">1.8</span>\n                </div>\n            </div>\n\n            <div class=\"modal-actions\">\n                <button type=\"button\" class=\"btn-danger\" onclick=\"deleteCurrentCard()\">\n                    <i class=\"fa-solid fa-trash-can\"></i> 刪除此明信片\n                </button>\n                <button type=\"button\" class=\"btn-secondary\" onclick=\"closeCardModal()\">\n                    <i class=\"fa-solid fa-xmark\"></i> 取消\n                </button>\n                <button type=\"button\" class=\"btn-primary\" onclick=\"saveCurrentCardEdits()\">\n                    <i class=\"fa-solid fa-floppy-disk\"></i> 儲存修改\n                </button>\n            </div>\n        </div>\n    </div>\n</div>\n\n<!-- 2. 管理員登入 Modal（不顯示密碼提示） -->\n<div class=\"modal-backdrop\" id=\"login-modal\">\n    <div class=\"modal-box small\">\n        <div class=\"modal-header\">\n            <div class=\"modal-title\">\n                <i class=\"fa-solid fa-shield-halved\"></i> 管理員登入\n            </div>\n            <button type=\"button\" class=\"modal-close\" onclick=\"closeLoginModal()\" aria-label=\"關閉\">\n                <i class=\"fa-solid fa-xmark\"></i>\n            </button>\n        </div>\n        <form onsubmit=\"submitAdminLogin(event)\">\n            <div class=\"form-group\">\n                <label for=\"admin-password-input\">請輸入管理員密碼</label>\n                <input type=\"password\" id=\"admin-password-input\" class=\"form-input\" autocomplete=\"off\" required>\n                <div class=\"error-msg\" id=\"login-error-msg\"></div>\n            </div>\n            <div class=\"modal-actions\">\n                <button type=\"button\" class=\"btn-secondary\" onclick=\"closeLoginModal()\">取消</button>\n                <button type=\"submit\" class=\"btn-primary\">\n                    <i class=\"fa-solid fa-unlock-keyhole\"></i> 登入\n                </button>\n            </div>\n        </form>\n    </div>\n</div>\n\n<!-- 3. 匯入 JSON Modal（一般人皆可使用） -->\n<div class=\"modal-backdrop\" id=\"import-modal\">\n    <div class=\"modal-box small\">\n        <div class=\"modal-header\">\n            <div class=\"modal-title\">\n                <i class=\"fa-solid fa-file-import\"></i> 匯入明信片 JSON 檔\n            </div>\n            <button type=\"button\" class=\"modal-close\" onclick=\"closeImportModal()\" aria-label=\"關閉\">\n                <i class=\"fa-solid fa-xmark\"></i>\n            </button>\n        </div>\n        <div class=\"form-group\">\n            <label for=\"import-mode\">匯入方式</label>\n            <select id=\"import-mode\" class=\"form-input\">\n                <option value=\"merge\">合併匯入（保留現有明信片，補進新作品）</option>\n                <option value=\"replace\">覆蓋匯入（完整還原為此 JSON 檔內容）</option>\n            </select>\n        </div>\n        <div class=\"form-group\">\n            <label for=\"import-file-input\">選擇 .json 檔案</label>\n            <input type=\"file\" id=\"import-file-input\" class=\"form-input\" accept=\".json,application/json\">\n            <div class=\"error-msg\" id=\"import-error-msg\"></div>\n        </div>\n        <div class=\"modal-actions\">\n            <button type=\"button\" class=\"btn-secondary\" onclick=\"closeImportModal()\">取消</button>\n            <button type=\"button\" class=\"btn-primary\" onclick=\"executeImportJson()\">\n                <i class=\"fa-solid fa-upload\"></i> 開始匯入\n            </button>\n        </div>\n    </div>\n</div>\n\n<!-- 4. 管理員進階篩選匯出圖檔與 PDF Modal -->\n<div class=\"modal-backdrop\" id=\"media-export-modal\">\n    <div class=\"modal-box\" style=\"max-width: 760px;\">\n        <div class=\"modal-header\">\n            <div class=\"modal-title\">\n                <i class=\"fa-solid fa-images\"></i> 匯出明信片（圖檔 / PDF）\n            </div>\n            <button type=\"button\" class=\"modal-close\" onclick=\"closeMediaExportModal()\" aria-label=\"關閉\">\n                <i class=\"fa-solid fa-xmark\"></i>\n            </button>\n        </div>\n\n        <!-- 步驟 1：選擇案例與是否包含範例 -->\n        <div class=\"filter-box\">\n            <div class=\"filter-row-header\">\n                <span><i class=\"fa-solid fa-filter\"></i> 1. 篩選案例（可單選或複選）</span>\n                <div class=\"filter-mini-actions\">\n                    <button type=\"button\" class=\"mini-chip-btn\" onclick=\"setExportAllCases(true)\">全選案例</button>\n                    <button type=\"button\" class=\"mini-chip-btn\" onclick=\"setExportAllCases(false)\">取消全選</button>\n                </div>\n            </div>\n            <div class=\"case-check-grid\" id=\"export-case-checks\"></div>\n            <div class=\"sample-toggle-row\">\n                <label class=\"sample-toggle-label\">\n                    <input type=\"checkbox\" id=\"export-include-samples\" checked onchange=\"renderExportStudentList(true)\">\n                    <span>包含範例明信片（8 案預設範例）</span>\n                </label>\n                <input type=\"text\" id=\"export-search-input\" class=\"form-input\" style=\"max-width:220px; padding:5px 10px; font-size:0.82rem;\" placeholder=\"搜尋學生署名或內容...\" oninput=\"renderExportStudentList(false)\">\n            </div>\n        </div>\n\n        <!-- 步驟 2：全名單勾選要匯出的學生 -->\n        <div class=\"filter-row-header\" style=\"margin-bottom:6px;\">\n            <span>\n                <i class=\"fa-solid fa-users\"></i> 2. 勾選要匯出的學生名單（已勾選 <strong id=\"export-selected-count\">0</strong> / <span id=\"export-visible-count\">0</span> 張）\n            </span>\n            <div class=\"filter-mini-actions\">\n                <button type=\"button\" class=\"mini-chip-btn\" onclick=\"setExportStudentsChecked(true)\">全選名單</button>\n                <button type=\"button\" class=\"mini-chip-btn\" onclick=\"setExportStudentsChecked(false)\">取消全選</button>\n            </div>\n        </div>\n        <div class=\"student-checklist\" id=\"export-student-list\"></div>\n\n        <!-- 步驟 3：選擇匯出格式 -->\n        <div class=\"export-grid\">\n            <button type=\"button\" class=\"export-option-card\" onclick=\"runBatchExport('png-merged')\">\n                <i class=\"fa-solid fa-table-cells-large\"></i>\n                <span class=\"export-option-title\">合併為一張長圖（PNG）</span>\n                <span class=\"export-option-desc\">將勾選的明信片整齊拼貼成一張高解析度總覽圖檔。</span>\n            </button>\n            <button type=\"button\" class=\"export-option-card\" onclick=\"runBatchExport('png-individual')\">\n                <i class=\"fa-solid fa-file-zipper\"></i>\n                <span class=\"export-option-title\">個別明信片圖檔（PNG 打包 ZIP）</span>\n                <span class=\"export-option-desc\">將勾選的每張明信片各自存成獨立 PNG 並打包 ZIP。</span>\n            </button>\n            <button type=\"button\" class=\"export-option-card\" onclick=\"runBatchExport('pdf-merged')\">\n                <i class=\"fa-solid fa-file-pdf\"></i>\n                <span class=\"export-option-title\">合併為一份多頁 PDF</span>\n                <span class=\"export-option-desc\">每頁一張橫式 A4 高畫質明信片，直接列印超方便。</span>\n            </button>\n            <button type=\"button\" class=\"export-option-card\" onclick=\"runBatchExport('pdf-individual')\">\n                <i class=\"fa-solid fa-folder-open\"></i>\n                <span class=\"export-option-title\">個別 PDF 檔案（PDF 打包 ZIP）</span>\n                <span class=\"export-option-desc\">將勾選的每張明信片各自存成獨立 PDF 並打包 ZIP。</span>\n            </button>\n        </div>\n        <div class=\"export-progress\" id=\"export-progress-text\"></div>\n        <div class=\"modal-actions\">\n            <button type=\"button\" class=\"btn-secondary\" onclick=\"closeMediaExportModal()\">關閉</button>\n        </div>\n    </div>\n</div>\n\n<!-- 5. 管理員批次修改明信片 Modal -->\n<div class=\"modal-backdrop\" id=\"batch-edit-modal\">\n    <div class=\"modal-box\" style=\"max-width: 760px;\">\n        <div class=\"modal-header\">\n            <div class=\"modal-title\">\n                <i class=\"fa-solid fa-list-check\"></i> 批次修改／管理明信片內容\n            </div>\n            <button type=\"button\" class=\"modal-close\" onclick=\"closeBatchEditModal()\" aria-label=\"關閉\">\n                <i class=\"fa-solid fa-xmark\"></i>\n            </button>\n        </div>\n\n        <div class=\"filter-box\">\n            <div class=\"filter-row-header\">\n                <span><i class=\"fa-solid fa-users-gear\"></i> 1. 逐張直接編輯學生原本內容，或勾選進行統一批次處理（已勾選 <strong id=\"batch-selected-count\">0</strong> 張）</span>\n                <div class=\"filter-mini-actions\">\n                    <button type=\"button\" class=\"mini-chip-btn\" onclick=\"toggleAllInlineEditors(true)\">全部展開編輯</button>\n                    <button type=\"button\" class=\"mini-chip-btn\" onclick=\"toggleAllInlineEditors(false)\">全部收合</button>\n                    <button type=\"button\" class=\"mini-chip-btn\" onclick=\"setBatchChecked('all')\">全選</button>\n                    <button type=\"button\" class=\"mini-chip-btn\" onclick=\"setBatchChecked('samples')\">僅選範例</button>\n                    <button type=\"button\" class=\"mini-chip-btn\" onclick=\"setBatchChecked('students')\">僅選學生</button>\n                    <button type=\"button\" class=\"mini-chip-btn\" onclick=\"setBatchChecked('none')\">取消全選</button>\n                </div>\n            </div>\n            <div style=\"display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;\">\n                <select id=\"batch-filter-case\" class=\"form-input\" style=\"flex:1; min-width:180px; padding:6px 10px; font-size:0.84rem;\" onchange=\"renderBatchEditList()\">\n                    <option value=\"all\">顯示全部 8 個案例</option>\n                </select>\n                <input type=\"text\" id=\"batch-search-input\" class=\"form-input\" style=\"flex:1; min-width:180px; padding:6px 10px; font-size:0.84rem;\" placeholder=\"搜尋學生署名或內文...\" oninput=\"renderBatchEditList()\">\n            </div>\n            <div class=\"student-checklist\" id=\"batch-card-list\" style=\"max-height:310px; margin-bottom:10px;\"></div>\n            <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;\">\n                <span style=\"font-size:0.8rem; color:#d6c7d9;\" id=\"inline-dirty-hint\">點擊任一張卡片右側「展開編輯」即可直接修改該學生原本內容</span>\n                <button type=\"button\" class=\"btn-primary\" style=\"padding:7px 14px; font-size:0.84rem;\" onclick=\"saveAllInlineEdits()\">\n                    <i class=\"fa-solid fa-floppy-disk\"></i> 儲存全部逐張修改\n                </button>\n            </div>\n        </div>\n\n        <div class=\"filter-box\" style=\"margin-bottom:0;\">\n            <div class=\"filter-row-header\">\n                <span><i class=\"fa-solid fa-pen-to-square\"></i> 2. 設定要批次套用的修改（留空或「不變更」的欄位會保持原樣）</span>\n            </div>\n            <div class=\"form-grid\">\n                <div class=\"form-group\">\n                    <label for=\"batch-case\">改掛至指定案例樹</label>\n                    <select id=\"batch-case\" class=\"form-input\">\n                        <option value=\"\">（不變更）</option>\n                    </select>\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"batch-to\">統一修改收件對象 (To)</label>\n                    <input type=\"text\" id=\"batch-to\" class=\"form-input\" placeholder=\"留空表示不變更\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"batch-font-family\">統一修改字體</label>\n                    <select id=\"batch-font-family\" class=\"form-input\">\n                        <option value=\"\">（不變更）</option>\n                        <option value=\"'Klee One', cursive\">手寫風</option>\n                        <option value=\"'Caveat', cursive\">英文草寫</option>\n                        <option value=\"'Noto Sans TC', sans-serif\">標準黑體</option>\n                        <option value=\"'Courier New', monospace\">打字機風</option>\n                    </select>\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"batch-font-size\">統一修改文字大小</label>\n                    <select id=\"batch-font-size\" class=\"form-input\">\n                        <option value=\"\">（不變更）</option>\n                        <option value=\"1.2rem\">大 (強調)</option>\n                        <option value=\"1rem\">中 (標準)</option>\n                        <option value=\"0.9rem\">小 (寫多一點)</option>\n                        <option value=\"0.8rem\">特小 (長文專用)</option>\n                        <option value=\"0.7rem\">極小 (塞滿滿)</option>\n                    </select>\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"batch-from-replace\">統一修改署名 (From)</label>\n                    <input type=\"text\" id=\"batch-from-replace\" class=\"form-input\" placeholder=\"留空表示不變更\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"batch-from-prefix\">或替原署名加上前綴（如班級）</label>\n                    <input type=\"text\" id=\"batch-from-prefix\" class=\"form-input\" placeholder=\"例如：雙溪高中 101 \">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"batch-find-text\">內文尋找文字</label>\n                    <input type=\"text\" id=\"batch-find-text\" class=\"form-input\" placeholder=\"輸入想取代的舊字詞\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"batch-replace-text\">取代為新文字</label>\n                    <input type=\"text\" id=\"batch-replace-text\" class=\"form-input\" placeholder=\"輸入新字詞（可留空刪除該字詞）\">\n                </div>\n                <div class=\"form-group full\" style=\"margin-bottom:0;\">\n                    <label for=\"batch-body-overwrite\">或直接覆寫內文（留空則保留原內文／僅執行上方尋找取代）</label>\n                    <textarea id=\"batch-body-overwrite\" class=\"form-input\" style=\"min-height:64px;\" placeholder=\"留空表示不整段覆寫\"></textarea>\n                </div>\n            </div>\n        </div>\n\n        <div class=\"modal-actions\">\n            <button type=\"button\" class=\"btn-danger\" onclick=\"executeBatchDelete()\">\n                <i class=\"fa-solid fa-trash-can\"></i> 批次刪除已勾選\n            </button>\n            <button type=\"button\" class=\"btn-secondary\" onclick=\"closeBatchEditModal()\">關閉</button>\n            <button type=\"button\" class=\"btn-primary\" onclick=\"executeBatchUpdate()\">\n                <i class=\"fa-solid fa-floppy-disk\"></i> 套用批次修改\n            </button>\n        </div>\n    </div>\n</div>\n\n<!-- 6. 學生掃描 QR Code 浮動小視窗（無全螢幕遮罩，不影響觀看 3D 蠟燭樹，可拖曳） -->\n<div class=\"qr-floating-panel\" id=\"qr-modal\">\n    <div class=\"qr-floating-header\" id=\"qr-floating-header\" title=\"按住此處可自由拖曳位置\">\n        <span class=\"qr-floating-title\">\n            <i class=\"fa-solid fa-qrcode\"></i> 掃碼寫明信片\n        </span>\n        <div class=\"qr-floating-controls\">\n            <button type=\"button\" class=\"qr-icon-btn\" onclick=\"toggleQrSettingsDrawer()\" title=\"展開或收合目標設定\">\n                <i class=\"fa-solid fa-gear\"></i>\n            </button>\n            <button type=\"button\" class=\"qr-icon-btn\" onclick=\"closeQrModal()\" title=\"關閉\">\n                <i class=\"fa-solid fa-xmark\"></i>\n            </button>\n        </div>\n    </div>\n\n    <div style=\"margin-bottom:8px; text-align:center;\">\n        <span class=\"p2p-status-pill connecting\" id=\"qr-p2p-badge\" style=\"font-size:0.74rem; padding:3px 9px;\">\n            <span class=\"p2p-dot\"></span>\n            <span id=\"qr-p2p-status-text\">啟動 P2P 即時收件...</span>\n        </span>\n    </div>\n\n    <div class=\"qr-display-wrap\">\n        <div class=\"qr-card-frame\">\n            <div id=\"qr-code-box\"></div>\n            <div class=\"qr-card-caption\" id=\"qr-card-caption\">掃描寫下你的 2026 聲援明信片</div>\n        </div>\n    </div>\n\n    <div style=\"display:flex; gap:6px; justify-content:center; margin-top:8px;\">\n        <button type=\"button\" class=\"mini-chip-btn\" onclick=\"copyQrUrl()\">\n            <i class=\"fa-solid fa-copy\"></i> 複製網址\n        </button>\n        <button type=\"button\" class=\"mini-chip-btn\" onclick=\"downloadQrPng()\">\n            <i class=\"fa-solid fa-download\"></i> 下載圖檔\n        </button>\n        <button type=\"button\" class=\"mini-chip-btn\" onclick=\"toggleQrSettingsDrawer()\">\n            <i class=\"fa-solid fa-sliders\"></i> 切換案例\n        </button>\n    </div>\n\n    <div id=\"qr-teacher-shortcut\" style=\"margin-top:8px; padding-top:8px; border-top:1px dashed rgba(255,224,102,0.28); text-align:center;\">\n        <button type=\"button\" class=\"mini-chip-btn\" id=\"qr-teacher-shortcut-btn\" onclick=\"handleQrTeacherShortcut()\" style=\"width:100%; padding:6px 10px; font-size:0.78rem; color:var(--primary-yellow); border-color:rgba(255,224,102,0.45);\">\n            <i class=\"fa-solid fa-key\"></i> <span id=\"qr-teacher-shortcut-text\">教師登入：綁定 AI 金鑰 / 反思模式</span>\n        </button>\n    </div>\n\n    <div class=\"qr-settings-drawer\" id=\"qr-settings-drawer\">\n        <div class=\"qr-local-warning\" id=\"qr-local-warning\">\n            <i class=\"fa-solid fa-triangle-exclamation\"></i>\n            本機 <code>file://</code> 模式請於下方填入已上線網址，系統會自動記憶。\n        </div>\n\n        <div class=\"form-group\" style=\"margin-bottom:8px;\">\n            <label for=\"qr-target-select\" style=\"font-size:0.76rem;\">掃描目標</label>\n            <select id=\"qr-target-select\" class=\"form-input\" style=\"padding:6px 8px; font-size:0.8rem;\" onchange=\"updateQrCodeDisplay()\"></select>\n        </div>\n\n        <div class=\"form-group\" style=\"margin-bottom:8px;\">\n            <label for=\"qr-base-url\" style=\"font-size:0.76rem;\">網站根網址</label>\n            <input type=\"url\" id=\"qr-base-url\" class=\"form-input\" style=\"padding:6px 8px; font-size:0.78rem;\" placeholder=\"https://你的帳號.github.io/sxhs-write-for-rights-2026/\" oninput=\"saveCustomBaseUrl(); updateQrCodeDisplay();\">\n        </div>\n\n        <label class=\"sample-toggle-label\" style=\"font-size:0.76rem; margin-bottom:8px;\">\n            <input type=\"checkbox\" id=\"p2p-auto-focus\" checked>\n            <span>收到新卡片時自動飛往該樹</span>\n        </label>\n\n        <div id=\"qr-admin-mode-row\" style=\"display:none; margin-bottom:8px;\">\n            <label for=\"qr-reflection-mode-select\" style=\"font-size:0.76rem; display:block; color:#d6c7d9; margin-bottom:4px; font-weight:700;\">學生掃碼反思模式（管理員設定）</label>\n            <select id=\"qr-reflection-mode-select\" class=\"form-input\" style=\"padding:6px 8px; font-size:0.78rem;\" onchange=\"setReflectionModeFromSelect(this.value)\">\n                <option value=\"gentle\">溫和版（留白＋禁照抄範本＋引導反思）</option>\n                <option value=\"strict\">嚴格版（完成帶領人反思才解鎖送出）</option>\n            </select>\n        </div>\n\n        <div class=\"qr-url-preview\" id=\"qr-url-preview\"></div>\n    </div>\n</div>\n\n\n<!-- 7. 管理員專屬：教師 Gemini AI 金鑰設定 Modal（金鑰僅留於老師大屏，絕不外流給學生） -->\n<div class=\"modal-backdrop\" id=\"teacher-ai-modal\">\n    <div class=\"modal-box\" style=\"max-width: 520px;\">\n        <div class=\"modal-header\">\n            <div class=\"modal-title\">\n                <i class=\"fa-solid fa-key\"></i> 教師端 AI 帶領人金鑰設定\n            </div>\n            <button type=\"button\" class=\"modal-close\" onclick=\"closeTeacherAiModal()\" aria-label=\"關閉\">\n                <i class=\"fa-solid fa-xmark\"></i>\n            </button>\n        </div>\n        <div style=\"background:rgba(255,224,102,0.12); border:1px solid rgba(255,224,102,0.4); border-radius:10px; padding:10px 12px; font-size:0.84rem; color:#fff8eb; line-height:1.55; margin-bottom:14px;\">\n            <i class=\"fa-solid fa-shield-halved\" style=\"color:var(--primary-yellow); margin-right:6px;\"></i>\n            <strong>安全架構：</strong>金鑰僅存於這臺大螢幕電腦，<strong>絕不會寫入 QR Code 或傳給學生手機</strong>。\n            <br>• <strong>有輸入金鑰</strong>：學生掃碼自動啟用「Gemini AI 自由陪聊」（經由本大屏安全代理呼叫）。\n            <br>• <strong>未輸入金鑰</strong>：學生掃碼自動使用「免金鑰反思引導（3 題）」，學生無法自行切換。\n        </div>\n        <div class=\"form-group\">\n            <label for=\"teacher-gemini-key\" style=\"display:flex; justify-content:space-between; align-items:center;\">\n                <span>Google Gemini API 金鑰（留空即為免金鑰模式）</span>\n                <a href=\"#\" onclick=\"event.preventDefault(); document.getElementById('teacher-key-guide').classList.toggle('open');\" style=\"color:var(--primary-yellow); font-size:0.8rem; text-decoration:underline;\">(如何免費取得？)</a>\n            </label>\n            <input type=\"password\" id=\"teacher-gemini-key\" class=\"form-input\" placeholder=\"貼上 Google AI Studio API Key（留空則停用 AI 改用 3 題引導）\" autocomplete=\"off\">\n            <div class=\"qr-settings-drawer\" id=\"teacher-key-guide\" style=\"margin-top:8px; padding:10px 12px; background:rgba(255,255,255,0.05); border-radius:8px; border:1px dashed rgba(255,224,102,0.35); font-size:0.8rem; line-height:1.65; color:#e2d7e6;\">\n                <strong style=\"color:var(--primary-yellow);\">5 步驟免費取得 Google Gemini API 金鑰：</strong>\n                <ol style=\"padding-left:18px; margin-top:4px;\">\n                    <li>前往 <a href=\"https://aistudio.google.com/app/apikey\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:var(--primary-yellow); text-decoration:underline;\">Google AI Studio API 金鑰頁面</a>。</li>\n                    <li>使用老師自己的 Google 帳號登入。</li>\n                    <li>點擊頁面上的 <strong>「建立 API 金鑰」(Create API key)</strong>。</li>\n                    <li>複製產生的新金鑰，貼回上方輸入框並按「儲存設定」即可！</li>\n                    <li>金鑰只存在這臺大屏電腦，學生手機無法看到也無法複製。</li>\n                </ol>\n            </div>\n        </div>\n        <div class=\"form-group\">\n            <label for=\"teacher-gemini-model\">使用模型</label>\n            <select id=\"teacher-gemini-model\" class=\"form-input\">\n                <option value=\"gemini-2.5-flash\">Gemini 2.5 Flash（預設推薦）</option>\n                <option value=\"gemini-3.5-flash\">Gemini 3.5 Flash</option>\n                <option value=\"gemini-3.1-flash-lite\">Gemini 3.1 Flash Lite</option>\n                <option value=\"gemini-2.0-flash\">Gemini 2.0 Flash</option>\n            </select>\n        </div>\n        <div class=\"modal-actions\">\n            <button type=\"button\" class=\"btn-danger\" onclick=\"clearTeacherAiKey()\">\n                <i class=\"fa-solid fa-eraser\"></i> 清除金鑰（切回免金鑰）\n            </button>\n            <button type=\"button\" class=\"btn-secondary\" onclick=\"closeTeacherAiModal()\">取消</button>\n            <button type=\"button\" class=\"btn-primary\" onclick=\"saveTeacherAiSettings()\">\n                <i class=\"fa-solid fa-floppy-disk\"></i> 儲存設定\n            </button>\n        </div>\n    </div>\n</div>\n";

    function mountTreeDom() {
        let root = document.getElementById('tree-view-root');
        if (!root) {
            root = document.createElement('div');
            root.id = 'tree-view-root';
            document.body.appendChild(root);
        }
        root.innerHTML = TREE_VIEW_TEMPLATE;
    }

    mountTreeDom();


    // =========================================
    // 1. 全域狀態與 8 棵樹配置
    // =========================================
    const TREE_RING_RADIUS = 12.2;
    const TREE_ACCENT_COLORS = [
        0xffd166, // 01 突尼西亞
        0x4ecdc4, // 02 俄羅斯
        0xff9f1c, // 03 坦尚尼亞
        0xc77dff, // 04 巴基斯坦
        0x06d6a0, // 05 埃及
        0xffff00, // 06 香港
        0xff6b6b, // 07 馬利
        0x38bdf8  // 08 薩爾瓦多
    ];

    const ADMIN_SESSION_KEY = 'sxhs_w4r_2026_admin_session';
    let isAdmin = sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    let isDragMode = false;
    let activeFocusCaseId = 'all';
    let newlyAddedCardId = null;
    let activeModalCardId = null;

    // Three.js 核心變數
    let scene, camera, renderer, controls;
    let centralFlameGroup, centralPointLight, ambientParticles;
    const miniFlames = [];           // 8 棵蠟燭樹枝梢的小火苗
    const treeMap = new Map();       // caseId -> { group, x, z, labelSprite, accentColor, caseData }
    const cardMeshMap = new Map();   // cardId -> { group, hitMesh, cardData, baseY, phase }

    // 鏡頭平滑飛行目標
    let cameraAnim = null;

    // Raycaster 與 3D 拖曳狀態
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let hoveredCardId = null;
    let draggingCardId = null;

    // =========================================
    // 2. 工具函式
    // =========================================
    function showTreeToast(msg) {
        const toast = document.getElementById('tree-toast-notice');
        toast.innerHTML = `<i class="fa-solid fa-circle-check" style="margin-right:7px;"></i>${msg}`;
        toast.classList.add('show');
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
    }

    function getCaseById(caseId) {
        return WRITE_FOR_RIGHTS_2026_CASES.find(c => c.id === caseId) || WRITE_FOR_RIGHTS_2026_CASES[0];
    }

    // 處理從 index.html 帶過來的 URL payload（確保 file:// 跨頁也能順利掛上樹）
    function ingestUrlPayload() {
        const params = new URLSearchParams(window.location.search);
        const focus = params.get('focus');
        const newId = params.get('new');
        const payload = params.get('payload');

        if (payload) {
            const decoded = CandleTreeStorage.decodeCardFromUrl(payload);
            if (decoded && decoded.id) {
                const existing = CandleTreeStorage.getCards();
                if (!existing.some(c => c.id === decoded.id)) {
                    CandleTreeStorage.addCard(decoded);
                }
            }
        }
        if (newId) newlyAddedCardId = newId;
        if (focus && WRITE_FOR_RIGHTS_2026_CASES.some(c => c.id === focus)) {
            activeFocusCaseId = focus;
        }

        // 清乾淨 URL 參數，避免重新整理重複觸發
        if ((payload || newId) && window.history && window.history.replaceState) {
            const cleanUrl = focus ? `index.html?view=tree&focus=${encodeURIComponent(focus)}` : 'index.html?view=tree';
            window.history.replaceState(null, '', cleanUrl);
        }
    }

    // =========================================
    // 3. Three.js 3D 場景建置
    // =========================================
    function initThreeScene() {
        const container = document.getElementById('scene-container');
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x362742, 0.011);

        const isPortrait = window.innerHeight > window.innerWidth;
        camera = new THREE.PerspectiveCamera(isPortrait ? 56 : 48, window.innerWidth / window.innerHeight, 0.1, 180);
        camera.position.set(0, isPortrait ? 16 : 14.5, isPortrait ? 33 : 27);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(renderer.domElement);

        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.maxPolarAngle = Math.PI / 2 - 0.04;
        controls.minDistance = 5;
        controls.maxDistance = 46;
        controls.target.set(0, 3.2, 0);

        // 溫馨暖暮光源（暖杏色天光＋暖木色大地反光）
        const hemiLight = new THREE.HemisphereLight(0xffe7c7, 0x6b4f3d, 1.15);
        scene.add(hemiLight);

        const dirLight = new THREE.DirectionalLight(0xffdfb0, 0.85);
        dirLight.position.set(14, 24, 16);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 1024;
        dirLight.shadow.mapSize.height = 1024;
        scene.add(dirLight);

        buildGroundAndSky();
        buildCentralBarbedCandle();
        buildEightCaseTrees();

        // 事件監聽
        window.addEventListener('resize', onWindowResize);
        const dom = renderer.domElement;
        dom.addEventListener('pointerdown', onPointerDown);
        dom.addEventListener('pointermove', onPointerMove);
        dom.addEventListener('pointerup', onPointerUp);

        animate();
    }

    function buildGroundAndSky() {
        // 溫馨暖石色圓形希望庭園廣場
        const groundGeo = new THREE.CircleGeometry(32, 64);
        const groundMat = new THREE.MeshStandardMaterial({
            color: 0x352b40,
            roughness: 0.9,
            metalness: 0.05
        });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        scene.add(ground);

        // 中央暖米石階圓盤
        const innerPlaza = new THREE.Mesh(
            new THREE.CircleGeometry(6.2, 48),
            new THREE.MeshStandardMaterial({ color: 0x473852, roughness: 0.88 })
        );
        innerPlaza.rotation.x = -Math.PI / 2;
        innerPlaza.position.y = 0.015;
        scene.add(innerPlaza);

        // 地面柔和暖金圓環
        const outerRingGeo = new THREE.RingGeometry(TREE_RING_RADIUS - 0.14, TREE_RING_RADIUS + 0.14, 96);
        const outerRingMat = new THREE.MeshBasicMaterial({
            color: 0xffe082,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.3
        });
        const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
        outerRing.rotation.x = -Math.PI / 2;
        outerRing.position.y = 0.025;
        scene.add(outerRing);

        // 溫柔飄浮的暖金螢火微光粒子
        const particleCount = 260;
        const positions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            const r = 2 + Math.random() * 28;
            const theta = Math.random() * Math.PI * 2;
            positions[i * 3] = Math.cos(theta) * r;
            positions[i * 3 + 1] = 0.6 + Math.random() * 16;
            positions[i * 3 + 2] = Math.sin(theta) * r;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const pMat = new THREE.PointsMaterial({
            color: 0xffe599,
            size: 0.2,
            transparent: true,
            opacity: 0.78
        });
        ambientParticles = new THREE.Points(pGeo, pMat);
        scene.add(ambientParticles);
    }

    // 中央大蠟燭（溫馨奶油白巨燭＋柔和古銅刺網意象）
    function buildCentralBarbedCandle() {
        const candleGroup = new THREE.Group();

        // 暖深銅階梯底座
        const base1 = new THREE.Mesh(
            new THREE.CylinderGeometry(2.6, 3.0, 0.55, 32),
            new THREE.MeshStandardMaterial({ color: 0x3b2f3d, roughness: 0.55, metalness: 0.35 })
        );
        base1.position.y = 0.275;
        base1.receiveShadow = true;
        candleGroup.add(base1);

        const baseRing = new THREE.Mesh(
            new THREE.TorusGeometry(2.65, 0.09, 12, 48),
            new THREE.MeshBasicMaterial({ color: 0xffe066 })
        );
        baseRing.rotation.x = Math.PI / 2;
        baseRing.position.y = 0.55;
        candleGroup.add(baseRing);

        // 溫潤奶油白蠟燭主體
        const bodyMat = new THREE.MeshStandardMaterial({
            color: 0xfffaf0,
            emissive: 0x6b4a18,
            emissiveIntensity: 0.22,
            roughness: 0.42
        });
        const candleBody = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.72, 6.2, 32), bodyMat);
        candleBody.position.y = 3.65;
        candleBody.castShadow = true;
        candleBody.receiveShadow = true;
        candleGroup.add(candleBody);

        // 頂部融蠟邊緣
        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(1.48, 0.18, 12, 32),
            bodyMat
        );
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 6.72;
        candleGroup.add(rim);

        // 環繞蠟燭的柔和古銅「刺網」意象（呼應國際特赦組織標誌）
        const wireMat = new THREE.MeshStandardMaterial({ color: 0x6d584f, metalness: 0.65, roughness: 0.38 });
        const wirePoints = [];
        const turns = 4;
        const steps = 150;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = t * Math.PI * 2 * turns;
            const rad = 1.75 - t * 0.12 + Math.sin(t * 22) * 0.025;
            const y = 1.35 + t * 4.4;
            wirePoints.push(new THREE.Vector3(Math.cos(ang) * rad, y, Math.sin(ang) * rad));
        }
        const wireCurve = new THREE.CatmullRomCurve3(wirePoints);
        const wireGeo = new THREE.TubeGeometry(wireCurve, 130, 0.04, 8, false);
        const wireMesh = new THREE.Mesh(wireGeo, wireMat);
        candleGroup.add(wireMesh);

        // 刺網上的細緻小節點
        const barbGeo = new THREE.ConeGeometry(0.048, 0.28, 5);
        for (let i = 10; i < steps - 10; i += 10) {
            const pt = wirePoints[i];
            const barb1 = new THREE.Mesh(barbGeo, wireMat);
            barb1.position.copy(pt);
            barb1.rotation.set(Math.PI / 3, i * 0.6, Math.PI / 4);
            candleGroup.add(barb1);

            const barb2 = new THREE.Mesh(barbGeo, wireMat);
            barb2.position.copy(pt);
            barb2.rotation.set(-Math.PI / 3, i * 0.6, -Math.PI / 4);
            candleGroup.add(barb2);
        }

        // 燭芯
        const wick = new THREE.Mesh(
            new THREE.CylinderGeometry(0.05, 0.06, 0.55, 8),
            new THREE.MeshBasicMaterial({ color: 0x3b2c20 })
        );
        wick.position.y = 6.95;
        candleGroup.add(wick);

        // 溫暖動態火苗群組
        centralFlameGroup = new THREE.Group();
        centralFlameGroup.position.set(0, 7.65, 0);

        const outerFlame = new THREE.Mesh(
            new THREE.ConeGeometry(0.62, 1.9, 20),
            new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.9 })
        );
        outerFlame.position.y = 0.25;
        centralFlameGroup.add(outerFlame);

        const innerFlame = new THREE.Mesh(
            new THREE.ConeGeometry(0.34, 1.25, 16),
            new THREE.MeshBasicMaterial({ color: 0xfff5b8 })
        );
        innerFlame.position.y = 0.05;
        centralFlameGroup.add(innerFlame);

        const glowHalo = new THREE.Mesh(
            new THREE.SphereGeometry(1.55, 20, 20),
            new THREE.MeshBasicMaterial({ color: 0xffdf80, transparent: true, opacity: 0.22 })
        );
        glowHalo.position.y = 0.25;
        centralFlameGroup.add(glowHalo);

        candleGroup.add(centralFlameGroup);

        // 中央溫暖點光源
        centralPointLight = new THREE.PointLight(0xffdca0, 2.8, 42, 1.2);
        centralPointLight.position.set(0, 8.2, 0);
        centralPointLight.castShadow = true;
        candleGroup.add(centralPointLight);

        scene.add(candleGroup);
    }

    // 建立單棵案例樹的懸浮文字標牌（Canvas Texture）
    function createTreeLabelTexture(caseData, count, accentHex) {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 176;
        const ctx = canvas.getContext('2d');

        // 圓角黑底卡片
        ctx.fillStyle = 'rgba(12, 16, 26, 0.92)';
        roundRect(ctx, 10, 10, 492, 156, 24);
        ctx.fill();

        ctx.lineWidth = 6;
        ctx.strokeStyle = '#' + accentHex.toString(16).padStart(6, '0');
        roundRect(ctx, 10, 10, 492, 156, 24);
        ctx.stroke();

        // 國別與編號
        ctx.fillStyle = '#FFFF00';
        ctx.font = 'bold 34px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`CASE ${caseData.number} · ${caseData.region}`, 256, 58);

        // 主角名字
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 44px "Noto Sans TC", sans-serif';
        ctx.fillText(caseData.name, 256, 110);

        // 明信片數量
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 28px "Noto Sans TC", sans-serif';
        ctx.fillText(`已掛上 ${count} 張明信片`, 256, 150);

        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
    }

    function roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    // 建立環繞中央大蠟燭的 8 棵「溫馨暖光蠟燭樹」（圓潤暖葉雲朵＋暖木枝枒＋金色燭杯微光，無宗教／萬聖節感）
    function buildEightCaseTrees() {
        const total = WRITE_FOR_RIGHTS_2026_CASES.length;
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x9c6f4e, roughness: 0.78, metalness: 0.08 });
        const branchMat = new THREE.MeshStandardMaterial({ color: 0xb0805c, roughness: 0.72, metalness: 0.08 });
        const cupMat = new THREE.MeshStandardMaterial({ color: 0xf4c44e, roughness: 0.3, metalness: 0.6 });
        const waxMat = new THREE.MeshStandardMaterial({
            color: 0xfffaf0,
            emissive: 0x6b4a18,
            emissiveIntensity: 0.2,
            roughness: 0.42
        });
        const foliagePalettes = [0x6b9080, 0x7da688, 0x8fb996, 0x749c75];

        WRITE_FOR_RIGHTS_2026_CASES.forEach((caseData, idx) => {
            const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
            const x = Math.cos(angle) * TREE_RING_RADIUS;
            const z = Math.sin(angle) * TREE_RING_RADIUS;
            const accentColor = TREE_ACCENT_COLORS[idx % TREE_ACCENT_COLORS.length];

            const group = new THREE.Group();
            group.position.set(x, 0, z);

            // 溫馨暖石底座與光環
            const plinth = new THREE.Mesh(
                new THREE.CylinderGeometry(1.45, 1.72, 0.28, 28),
                new THREE.MeshStandardMaterial({ color: 0x4c3f54, roughness: 0.75 })
            );
            plinth.position.y = 0.14;
            plinth.receiveShadow = true;
            plinth.userData = { treeCaseId: caseData.id };
            group.add(plinth);

            const padRing = new THREE.Mesh(
                new THREE.RingGeometry(1.76, 2.08, 36),
                new THREE.MeshBasicMaterial({ color: accentColor, side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
            );
            padRing.rotation.x = -Math.PI / 2;
            padRing.position.y = 0.03;
            group.add(padRing);

            // 溫潤淺楓木主樹幹
            const mainTrunk = new THREE.Mesh(
                new THREE.CylinderGeometry(0.22, 0.44, 4.9, 16),
                trunkMat
            );
            mainTrunk.position.y = 2.6;
            mainTrunk.castShadow = true;
            mainTrunk.userData = { treeCaseId: caseData.id };
            group.add(mainTrunk);

            // 圓潤柔美的繪本雲朵葉團（圍繞枝枒，溫馨且絕非聖誕樹圓錐）
            const leafMat = new THREE.MeshStandardMaterial({
                color: foliagePalettes[idx % foliagePalettes.length],
                emissive: 0x1b2e22,
                emissiveIntensity: 0.25,
                roughness: 0.82,
                flatShading: true
            });
            const cloudPuffs = [
                { x: 0, y: 4.55, z: 0, r: 1.05 },
                { x: 0.95, y: 3.9, z: 0.45, r: 0.82 },
                { x: -0.9, y: 3.95, z: 0.55, r: 0.8 },
                { x: 0.5, y: 3.85, z: -0.95, r: 0.82 },
                { x: -0.65, y: 4.05, z: -0.8, r: 0.76 }
            ];
            cloudPuffs.forEach(p => {
                const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(p.r, 1), leafMat);
                puff.position.set(p.x, p.y, p.z);
                puff.scale.set(1.12, 0.84, 1.12);
                puff.castShadow = true;
                puff.receiveShadow = true;
                puff.userData = { treeCaseId: caseData.id };
                group.add(puff);
            });

            // 枝梢溫馨微光小蠟燭
            const addMiniCandle = (cx, cy, cz, scale = 1, phaseOffset = 0) => {
                const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.14 * scale, 0.12 * scale, 14), cupMat);
                cup.position.set(cx, cy, cz);
                cup.userData = { treeCaseId: caseData.id };
                group.add(cup);

                const candleH = 0.62 * scale;
                const miniWax = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.11 * scale, 0.12 * scale, candleH, 12),
                    waxMat
                );
                miniWax.position.set(cx, cy + candleH / 2 + 0.04 * scale, cz);
                miniWax.userData = { treeCaseId: caseData.id };
                group.add(miniWax);

                const flame = new THREE.Mesh(
                    new THREE.ConeGeometry(0.09 * scale, 0.32 * scale, 10),
                    new THREE.MeshBasicMaterial({ color: 0xffd166 })
                );
                flame.position.set(cx, cy + candleH + 0.22 * scale, cz);
                group.add(flame);

                const glow = new THREE.Mesh(
                    new THREE.SphereGeometry(0.28 * scale, 12, 12),
                    new THREE.MeshBasicMaterial({ color: 0xffe49e, transparent: true, opacity: 0.28 })
                );
                glow.position.copy(flame.position);
                group.add(glow);

                miniFlames.push({ mesh: flame, baseY: flame.position.y, phase: phaseOffset });
            };

            // 樹冠頂端溫暖主燭
            addMiniCandle(0, 5.45, 0, 1.22, idx * 1.1);

            // 兩層柔和伸展的暖木枝枒，枝梢點亮溫馨小蠟燭
            const branchConfigs = [
                { count: 5, startY: 2.3, endY: 3.45, reach: 2.15, offsetDeg: 0, scale: 0.95 },
                { count: 4, startY: 3.65, endY: 4.85, reach: 1.5, offsetDeg: 40, scale: 0.88 }
            ];

            branchConfigs.forEach((cfg, layerIdx) => {
                for (let b = 0; b < cfg.count; b++) {
                    const deg = (b / cfg.count) * 360 + cfg.offsetDeg + idx * 17;
                    const rad = (deg * Math.PI) / 180;
                    const midR = cfg.reach * 0.58;
                    const endX = Math.cos(rad) * cfg.reach;
                    const endZ = Math.sin(rad) * cfg.reach;

                    const curve = new THREE.CatmullRomCurve3([
                        new THREE.Vector3(0, cfg.startY, 0),
                        new THREE.Vector3(Math.cos(rad) * midR, cfg.startY + (cfg.endY - cfg.startY) * 0.35, Math.sin(rad) * midR),
                        new THREE.Vector3(endX, cfg.endY, endZ)
                    ]);
                    const branchGeo = new THREE.TubeGeometry(curve, 16, 0.085 - layerIdx * 0.015, 8, false);
                    const branchMesh = new THREE.Mesh(branchGeo, branchMat);
                    branchMesh.castShadow = true;
                    branchMesh.userData = { treeCaseId: caseData.id };
                    group.add(branchMesh);

                    addMiniCandle(endX, cfg.endY + 0.04, endZ, cfg.scale, idx * 1.7 + layerIdx * 3 + b * 0.8);
                }
            });

            // 懸浮案例標牌
            const labelMat = new THREE.SpriteMaterial({
                map: createTreeLabelTexture(caseData, 0, accentColor),
                transparent: true
            });
            const labelSprite = new THREE.Sprite(labelMat);
            labelSprite.position.set(0, 7.35, 0);
            labelSprite.scale.set(4.1, 1.42, 1);
            group.add(labelSprite);

            scene.add(group);
            treeMap.set(caseData.id, { group, x, z, labelSprite, accentColor, caseData });
        });
    }

    // 中英文智慧自動換行（不截斷英文單字，並保留手動換行）
    function wrapCanvasText(ctx, text, maxWidth) {
        const paragraphs = String(text || '').split(/\r?\n/);
        const lines = [];
        paragraphs.forEach(para => {
            if (!para) {
                lines.push('');
                return;
            }
            // 以空白或單一中日韓字元切分 token，避免英文單字被硬劈開
            const tokens = para.match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]|[^\s\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]+\s*|\s+/g) || [para];
            let current = '';
            tokens.forEach(tok => {
                const test = current + tok;
                if (ctx.measureText(test).width > maxWidth && current.trim().length > 0) {
                    lines.push(current.trimEnd());
                    current = tok.trimStart();
                } else {
                    current = test;
                }
            });
            if (current.length > 0) lines.push(current.trimEnd());
        });
        return lines;
    }

    // 繪製高解析度明信片 Canvas（共用給 3D 貼圖與管理員一鍵匯出 PNG / PDF）
    function renderPostcardCanvas(card, isHighlighted = false, scale = 1) {
        const W = 640;
        const H = 440;
        const canvas = document.createElement('canvas');
        canvas.width = W * scale;
        canvas.height = H * scale;
        const ctx = canvas.getContext('2d');
        ctx.scale(scale, scale);

        // 象牙白明信片紙底
        ctx.fillStyle = '#fdfbf7';
        ctx.fillRect(0, 0, W, H);

        // 淡點狀紙紋
        ctx.fillStyle = '#e5dfd3';
        for (let x = 20; x < W; x += 24) {
            for (let y = 20; y < H; y += 24) {
                ctx.fillRect(x, y, 2, 2);
            }
        }

        // 外框
        ctx.strokeStyle = isHighlighted ? '#e6b800' : '#222222';
        ctx.lineWidth = isHighlighted ? 14 : 8;
        ctx.strokeRect(5, 5, W - 10, H - 10);

        // 中央分隔線（左 62% 文字區，右 38% 郵票與地址區）
        const splitX = 396;
        ctx.strokeStyle = '#d4cbb8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(splitX, 24);
        ctx.lineTo(splitX, H - 24);
        ctx.stroke();

        // === 左側：收件對象 (To) ===
        const leftX = 26;
        const leftW = splitX - leftX - 18;
        ctx.fillStyle = '#000000';
        ctx.textBaseline = 'top';

        let toFontSize = 20;
        ctx.font = `900 ${toFontSize}px "Noto Sans TC", sans-serif`;
        let toLines = wrapCanvasText(ctx, 'To: ' + (card.to || ''), leftW);
        if (toLines.length > 2) {
            toFontSize = 16;
            ctx.font = `900 ${toFontSize}px "Noto Sans TC", sans-serif`;
            toLines = wrapCanvasText(ctx, 'To: ' + (card.to || ''), leftW);
        }
        let cursorY = 24;
        toLines.forEach(line => {
            ctx.fillText(line, leftX, cursorY);
            cursorY += toFontSize * 1.3;
        });
        cursorY += 8;

        // === 左側底部：署名 (From) ===
        const fromFontSize = 18;
        ctx.font = `700 ${fromFontSize}px "Noto Sans TC", sans-serif`;
        const fromLines = wrapCanvasText(ctx, 'From: ' + (card.from || ''), leftW);
        const fromBlockH = fromLines.length * (fromFontSize * 1.3);
        const fromStartY = H - 22 - fromBlockH;

        ctx.fillStyle = '#000000';
        ctx.textAlign = 'right';
        fromLines.forEach((line, i) => {
            ctx.fillText(line, splitX - 18, fromStartY + i * (fromFontSize * 1.3));
        });
        ctx.textAlign = 'left';

        // === 左側中間：完整內文（依使用者選擇字體與字級，過長自動微縮確保完全不截斷） ===
        const bodyMaxH = Math.max(80, fromStartY - cursorY - 10);
        const remNum = parseFloat(card.fontSize) || 1;
        let bodyPx = Math.round(remNum * 22);
        const fontFam = card.fontFamily || '"Klee One", cursive';

        let bodyLines = [];
        let lineH = bodyPx * 1.4;
        while (bodyPx >= 11) {
            ctx.font = `${bodyPx}px ${fontFam}, "Noto Sans TC", sans-serif`;
            lineH = bodyPx * 1.38;
            bodyLines = wrapCanvasText(ctx, card.body || '', leftW);
            if (bodyLines.length * lineH <= bodyMaxH) break;
            bodyPx -= 1;
        }

        ctx.fillStyle = '#1f2937';
        bodyLines.forEach((line, idx) => {
            const y = cursorY + idx * lineH;
            if (y + bodyPx <= fromStartY - 4) {
                ctx.fillText(line, leftX, y);
            }
        });

        // === 右側：郵票框 ===
        const stampW = 74;
        const stampH = 86;
        const stampX = W - 26 - stampW;
        const stampY = 24;
        ctx.fillStyle = '#fff59d';
        ctx.fillRect(stampX, stampY, stampW, stampH);
        ctx.strokeStyle = '#666';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(stampX, stampY, stampW, stampH);
        ctx.setLineDash([]);
        ctx.fillStyle = '#555';
        ctx.font = 'bold 16px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('POST', stampX + stampW / 2, stampY + 34);
        ctx.textAlign = 'left';

        // === 右側：地址線與完整收件對象 ===
        const rightX = splitX + 18;
        const rightW = W - rightX - 24;
        const addrStartY = 148;
        const addrStep = 42;
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
            const ly = addrStartY + i * addrStep + 26;
            if (ly < H - 24) {
                ctx.beginPath();
                ctx.moveTo(rightX, ly);
                ctx.lineTo(W - 24, ly);
                ctx.stroke();
            }
        }

        ctx.fillStyle = '#222222';
        ctx.font = '18px "Courier New", "Noto Sans TC", monospace';
        const addrLines = wrapCanvasText(ctx, card.to || '', rightW);
        addrLines.slice(0, 6).forEach((line, i) => {
            ctx.fillText(line, rightX + 2, addrStartY + i * addrStep + 2);
        });

        // 右下角註記案例名稱
        const cInfo = getCaseById(card.caseId);
        ctx.fillStyle = '#777777';
        ctx.font = 'bold 13px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`2026 W4R · ${cInfo.region} ${cInfo.name}`, W - 24, H - 30);
        ctx.textAlign = 'left';

        return canvas;
    }

    function createPostcardMeshTexture(card, isHighlighted) {
        const canvas = renderPostcardCanvas(card, isHighlighted, 1);
        const tex = new THREE.CanvasTexture(canvas);
        tex.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
        tex.needsUpdate = true;
        return tex;
    }

    // 依照目前資料重新同步所有樹上的 3D 明信片
    function syncAllCardsToScene() {
        const cards = CandleTreeStorage.getCards();

        // 清除舊明信片 Mesh
        cardMeshMap.forEach(entry => {
            const treeObj = treeMap.get(entry.cardData.caseId);
            if (treeObj && entry.group.parent) {
                entry.group.parent.remove(entry.group);
            }
        });
        cardMeshMap.clear();

        // 統計各棵樹張數
        const countByCase = {};
        WRITE_FOR_RIGHTS_2026_CASES.forEach(c => { countByCase[c.id] = 0; });

        cards.forEach((card, idx) => {
            const treeObj = treeMap.get(card.caseId);
            if (!treeObj) return;
            countByCase[card.caseId] = (countByCase[card.caseId] || 0) + 1;

            const holder = new THREE.Group();
            const isNew = card.id === newlyAddedCardId;

            // 垂掛金色細線
            const stringMesh = new THREE.Mesh(
                new THREE.CylinderGeometry(0.012, 0.012, 0.36, 6),
                new THREE.MeshBasicMaterial({ color: 0xffdd55 })
            );
            stringMesh.position.y = 0.42;
            holder.add(stringMesh);

            // 明信片卡片本體（使用清晰不偏黃的自發光基礎材質，確保夜空中文字依然銳利可讀）
            const tex = createPostcardMeshTexture(card, isNew);
            const cardGeo = new THREE.BoxGeometry(1.06, 0.73, 0.045);
            const frontMat = new THREE.MeshBasicMaterial({
                map: tex
            });
            const sideMat = new THREE.MeshStandardMaterial({ color: 0xe6dcc5 });
            const cardMesh = new THREE.Mesh(cardGeo, [sideMat, sideMat, sideMat, sideMat, frontMat, frontMat]);
            cardMesh.castShadow = true;
            cardMesh.userData = { cardId: card.id };
            holder.add(cardMesh);

            positionCardHolder(holder, card.position);
            treeObj.group.add(holder);

            cardMeshMap.set(card.id, {
                group: holder,
                hitMesh: cardMesh,
                cardData: card,
                baseY: card.position.height,
                phase: idx * 0.9
            });
        });

        // 更新各棵樹標牌上的張數
        treeMap.forEach((treeObj, caseId) => {
            const count = countByCase[caseId] || 0;
            if (treeObj.labelSprite.material.map) {
                treeObj.labelSprite.material.map.dispose();
            }
            treeObj.labelSprite.material.map = createTreeLabelTexture(treeObj.caseData, count, treeObj.accentColor);
            treeObj.labelSprite.material.needsUpdate = true;
        });

        // 更新中央大蠟燭亮度（越多明信片越明亮）
        if (centralPointLight) {
            centralPointLight.intensity = Math.min(2.4 + cards.length * 0.12, 5.2);
        }

        // 更新頂部總數與空狀態提示
        document.getElementById('total-cards-count').textContent = `已掛上 ${cards.length} 張明信片`;
        document.getElementById('empty-state-badge').classList.toggle('hidden', cards.length > 0);

        renderBottomTreeNav(countByCase);
    }

    function positionCardHolder(holder, pos) {
        const rad = (pos.angle * Math.PI) / 180;
        const x = Math.cos(rad) * pos.radius;
        const z = Math.sin(rad) * pos.radius;
        holder.position.set(x, pos.height, z);
        // 卡片正面朝向樹冠外側
        holder.rotation.set(0, -rad + Math.PI / 2, 0);
    }

    // =========================================
    // 4. 底部 8 棵樹導覽列與鏡頭飛行
    // =========================================
    function renderBottomTreeNav(countByCase) {
        const nav = document.getElementById('tree-nav-scroll');
        const total = Object.values(countByCase).reduce((a, b) => a + b, 0);

        let html = `
            <button type="button" class="tree-chip ${activeFocusCaseId === 'all' ? 'active' : ''}" onclick="focusOverview()">
                <i class="fa-solid fa-earth-asia"></i> 全景
                <span class="tree-chip-count">${total}</span>
            </button>
        `;
        WRITE_FOR_RIGHTS_2026_CASES.forEach(c => {
            const cnt = countByCase[c.id] || 0;
            html += `
                <button type="button" class="tree-chip ${activeFocusCaseId === c.id ? 'active' : ''}" onclick="focusOnTree('${c.id}')">
                    <i class="fa-solid fa-tree"></i> ${c.region}・${c.name}
                    <span class="tree-chip-count">${cnt}</span>
                </button>
            `;
        });
        nav.innerHTML = html;
    }

    function flyCameraTo(targetPos, targetLookAt) {
        cameraAnim = {
            startPos: camera.position.clone(),
            endPos: targetPos.clone(),
            startTarget: controls.target.clone(),
            endTarget: targetLookAt.clone(),
            progress: 0
        };
    }

    function focusOverview() {
        activeFocusCaseId = 'all';
        const isPortrait = window.innerHeight > window.innerWidth;
        flyCameraTo(
            new THREE.Vector3(0, isPortrait ? 16 : 14.5, isPortrait ? 33 : 27),
            new THREE.Vector3(0, 3.2, 0)
        );
        updateActiveNavChip();
    }

    function focusOnTree(caseId) {
        const treeObj = treeMap.get(caseId);
        if (!treeObj) return;
        activeFocusCaseId = caseId;

        // 從樹的外側面向樹與中央大蠟燭（直立小畫面自動稍退讓整棵樹完整入鏡）
        const isPortrait = window.innerHeight > window.innerWidth;
        const dist = isPortrait ? 10.6 : 8.6;
        const dirOut = new THREE.Vector3(treeObj.x, 0, treeObj.z).normalize();
        const camPos = new THREE.Vector3(
            treeObj.x + dirOut.x * dist,
            isPortrait ? 5.8 : 5.4,
            treeObj.z + dirOut.z * dist
        );
        const lookAt = new THREE.Vector3(treeObj.x, 3.9, treeObj.z);
        flyCameraTo(camPos, lookAt);
        updateActiveNavChip();
    }

    function updateActiveNavChip() {
        const cards = CandleTreeStorage.getCards();
        const countByCase = {};
        WRITE_FOR_RIGHTS_2026_CASES.forEach(c => { countByCase[c.id] = 0; });
        cards.forEach(c => { countByCase[c.caseId] = (countByCase[c.caseId] || 0) + 1; });
        renderBottomTreeNav(countByCase);
    }

    // =========================================
    // 5. 滑鼠／觸控互動（點按明信片 & 管理員 3D 拖曳移動）
    // =========================================
    function updatePointerFromEvent(ev) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function getIntersectedCardId() {
        raycaster.setFromCamera(pointer, camera);
        const hitMeshes = [];
        cardMeshMap.forEach(entry => hitMeshes.push(entry.hitMesh));
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length > 0) {
            return hits[0].object.userData.cardId;
        }
        return null;
    }

    function onPointerDown(ev) {
        pointerDownPos = { x: ev.clientX, y: ev.clientY };
        updatePointerFromEvent(ev);

        if (isAdmin && isDragMode) {
            const hitId = getIntersectedCardId();
            if (hitId) {
                draggingCardId = hitId;
                controls.enabled = false;
                renderer.domElement.style.cursor = 'grabbing';
            }
        }
    }

    function onPointerMove(ev) {
        updatePointerFromEvent(ev);

        // 管理員 3D 拖曳明信片移動位置
        if (draggingCardId && isAdmin && isDragMode) {
            const entry = cardMeshMap.get(draggingCardId);
            if (!entry) return;
            const treeObj = treeMap.get(entry.cardData.caseId);
            if (!treeObj) return;

            // 以鏡頭垂直平面計算 3D 射線交點，再換算為該棵樹的 (angle, height, radius)
            raycaster.setFromCamera(pointer, camera);
            const camDir = new THREE.Vector3();
            camera.getWorldDirection(camDir);
            const treeCenter = new THREE.Vector3(treeObj.x, entry.cardData.position.height, treeObj.z);
            const dragPlane = new THREE.Plane().setFromNormalAndCoplanarPoint(camDir.negate(), treeCenter);
            const intersectPt = new THREE.Vector3();
            if (raycaster.ray.intersectPlane(dragPlane, intersectPt)) {
                const localX = intersectPt.x - treeObj.x;
                const localZ = intersectPt.z - treeObj.z;
                const newHeight = Math.max(1.8, Math.min(6.2, intersectPt.y));
                let newAngle = (Math.atan2(localZ, localX) * 180) / Math.PI;
                if (newAngle < 0) newAngle += 360;
                const normalizedH = (newHeight - 1.8) / 4.4;
                const autoRadius = Math.max(0.95, Math.min(2.6, 2.3 - normalizedH * 1.15));

                entry.cardData.position = {
                    angle: Math.round(newAngle * 10) / 10,
                    height: Math.round(newHeight * 100) / 100,
                    radius: Math.round(autoRadius * 100) / 100
                };
                entry.baseY = entry.cardData.position.height;
                positionCardHolder(entry.group, entry.cardData.position);
            }
            return;
        }

        // Hover 游標與微放大效果
        const hitId = getIntersectedCardId();
        if (hitId !== hoveredCardId) {
            if (hoveredCardId && cardMeshMap.has(hoveredCardId)) {
                cardMeshMap.get(hoveredCardId).group.scale.set(1, 1, 1);
            }
            hoveredCardId = hitId;
            if (hoveredCardId && cardMeshMap.has(hoveredCardId)) {
                cardMeshMap.get(hoveredCardId).group.scale.set(1.14, 1.14, 1.14);
                renderer.domElement.style.cursor = (isAdmin && isDragMode) ? 'grab' : 'pointer';
            } else {
                renderer.domElement.style.cursor = 'default';
            }
        }
    }

    function onPointerUp(ev) {
        if (draggingCardId) {
            const entry = cardMeshMap.get(draggingCardId);
            if (entry) {
                CandleTreeStorage.updateCard(draggingCardId, { position: entry.cardData.position });
                showTreeToast('已更新明信片在樹上的位置！');
            }
            draggingCardId = null;
            controls.enabled = true;
            renderer.domElement.style.cursor = 'default';
            return;
        }

        // 判斷是否為點擊（非旋轉拖曳）
        const dx = ev.clientX - pointerDownPos.x;
        const dy = ev.clientY - pointerDownPos.y;
        if (Math.hypot(dx, dy) > 6) return;

        updatePointerFromEvent(ev);
        const hitCardId = getIntersectedCardId();
        if (hitCardId) {
            openCardModal(hitCardId);
            return;
        }

        // 若點到某棵樹本體，聚焦該棵樹
        raycaster.setFromCamera(pointer, camera);
        const treeMeshes = [];
        treeMap.forEach(t => {
            t.group.children.forEach(ch => {
                if (ch.userData && ch.userData.treeCaseId) treeMeshes.push(ch);
            });
        });
        const treeHits = raycaster.intersectObjects(treeMeshes, false);
        if (treeHits.length > 0) {
            focusOnTree(treeHits[0].object.userData.treeCaseId);
        }
    }

    function onWindowResize() {
        const isPortrait = window.innerHeight > window.innerWidth;
        camera.fov = isPortrait ? 56 : 48;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    // 動畫主迴圈
    const clock = new THREE.Clock();
    let __treeAnimRunning = false;
    function startTreeAnimLoop() { if (__treeAnimRunning) return; __treeAnimRunning = true; animate(); }
    function animate() {
        if (!__isTreeViewOpen) { __treeAnimRunning = false; return; }
        requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        // 鏡頭平滑飛行
        if (cameraAnim) {
            cameraAnim.progress += 0.045;
            const t = Math.min(cameraAnim.progress, 1);
            const ease = 1 - Math.pow(1 - t, 3);
            camera.position.lerpVectors(cameraAnim.startPos, cameraAnim.endPos, ease);
            controls.target.lerpVectors(cameraAnim.startTarget, cameraAnim.endTarget, ease);
            if (t >= 1) cameraAnim = null;
        }

        // 中央大蠟燭與 8 棵蠟燭樹枝梢火苗動態搖曳
        if (centralFlameGroup) {
            const flicker = 1 + Math.sin(elapsed * 9) * 0.06 + Math.cos(elapsed * 15) * 0.04;
            centralFlameGroup.scale.set(1, flicker, 1);
            centralFlameGroup.rotation.z = Math.sin(elapsed * 4.5) * 0.06;
        }
        miniFlames.forEach(item => {
            const f = 1 + Math.sin(elapsed * 8 + item.phase) * 0.1;
            item.mesh.scale.set(1, f, 1);
            item.mesh.position.y = item.baseY + (f - 1) * 0.08;
        });

        // 飄浮光點緩緩旋轉上升
        if (ambientParticles) {
            ambientParticles.rotation.y = elapsed * 0.03;
        }

        // 樹上明信片隨微風輕輕擺動
        cardMeshMap.forEach((entry, id) => {
            if (id === draggingCardId) return;
            entry.group.position.y = entry.baseY + Math.sin(elapsed * 1.8 + entry.phase) * 0.05;
            entry.group.rotation.z = Math.sin(elapsed * 1.5 + entry.phase) * 0.045;
        });

        controls.update();
        renderer.render(scene, camera);
    }

    // =========================================
    // 6. 明信片閱讀與管理員編輯 Modal
    // =========================================
    function populateEditCaseSelect() {
        const sel = document.getElementById('edit-case');
        sel.innerHTML = WRITE_FOR_RIGHTS_2026_CASES.map(c =>
            `<option value="${c.id}">CASE ${c.number}｜${c.region}・${c.name}</option>`
        ).join('');
    }

    function openCardModal(cardId) {
        const card = CandleTreeStorage.getCards().find(c => c.id === cardId);
        if (!card) return;
        activeModalCardId = cardId;

        const caseData = getCaseById(card.caseId);
        document.getElementById('card-modal-title').innerHTML =
            `<i class="fa-solid fa-envelope-open-text"></i><span>${caseData.region}・${caseData.name} 聲援明信片</span>`;

        renderPostcardPreviewInModal(card);

        const dateStr = card.createdAt ? new Date(card.createdAt).toLocaleString('zh-TW') : '';
        document.getElementById('pv-case-info').innerHTML =
            `<i class="fa-solid fa-tree" style="color:var(--primary-yellow); margin-right:5px;"></i>掛載樹：CASE ${caseData.number} ${caseData.region}（${caseData.name}）`;
        document.getElementById('pv-time-info').innerHTML =
            dateStr ? `<i class="fa-regular fa-clock" style="margin-right:5px;"></i>${dateStr}` : '';

        // 更新同案例上下張計數器
        const sameCaseCards = CandleTreeStorage.getCards().filter(c => c.caseId === card.caseId);
        const posIdx = sameCaseCards.findIndex(c => c.id === card.id);
        const counterText = document.getElementById('same-case-counter-text');
        const btnPrev = document.getElementById('btn-prev-same-case');
        const btnNext = document.getElementById('btn-next-same-case');
        if (counterText) {
            counterText.textContent = `${caseData.region}・${caseData.name}｜第 ${posIdx + 1} / ${sameCaseCards.length} 張`;
        }
        const canSwitch = sameCaseCards.length > 1;
        if (btnPrev) btnPrev.disabled = !canSwitch;
        if (btnNext) btnNext.disabled = !canSwitch;

        // 若已登入管理員，展開編輯表單
        const adminPanel = document.getElementById('admin-edit-panel');
        if (isAdmin) {
            adminPanel.style.display = 'block';
            document.getElementById('edit-case').value = card.caseId;
            document.getElementById('edit-to').value = card.to;
            document.getElementById('edit-body').value = card.body;
            document.getElementById('edit-from').value = card.from;
            document.getElementById('edit-font-family').value = card.fontFamily;
            document.getElementById('edit-font-size').value = card.fontSize;

            document.getElementById('edit-pos-angle').value = card.position.angle;
            document.getElementById('edit-pos-height').value = card.position.height;
            document.getElementById('edit-pos-radius').value = card.position.radius;
            updateRangeLabels();
        } else {
            adminPanel.style.display = 'none';
        }

        document.getElementById('card-modal').classList.add('open');
    }

    function renderPostcardPreviewInModal(card) {
        document.getElementById('pv-to').textContent = 'To: ' + card.to;
        const bodyEl = document.getElementById('pv-body');
        bodyEl.textContent = card.body;
        bodyEl.style.fontFamily = card.fontFamily;
        bodyEl.style.fontSize = card.fontSize;
        document.getElementById('pv-from').textContent = 'From: ' + card.from;
        document.getElementById('pv-address').textContent = card.to;
    }

    function updateRangeLabels() {
        document.getElementById('val-pos-angle').textContent = `${Math.round(document.getElementById('edit-pos-angle').value)}°`;
        document.getElementById('val-pos-height').textContent = Number(document.getElementById('edit-pos-height').value).toFixed(2);
        document.getElementById('val-pos-radius').textContent = Number(document.getElementById('edit-pos-radius').value).toFixed(2);
    }

    // 編輯欄位即時預覽（包含 3D 位置即時移動）
    ['edit-to', 'edit-body', 'edit-from', 'edit-font-family', 'edit-font-size'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
            renderPostcardPreviewInModal({
                to: document.getElementById('edit-to').value,
                body: document.getElementById('edit-body').value,
                from: document.getElementById('edit-from').value,
                fontFamily: document.getElementById('edit-font-family').value,
                fontSize: document.getElementById('edit-font-size').value
            });
        });
    });

    ['edit-pos-angle', 'edit-pos-height', 'edit-pos-radius'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
            updateRangeLabels();
            if (!activeModalCardId || !cardMeshMap.has(activeModalCardId)) return;
            const entry = cardMeshMap.get(activeModalCardId);
            const livePos = {
                angle: Number(document.getElementById('edit-pos-angle').value),
                height: Number(document.getElementById('edit-pos-height').value),
                radius: Number(document.getElementById('edit-pos-radius').value)
            };
            entry.baseY = livePos.height;
            positionCardHolder(entry.group, livePos);
        });
    });

    function saveCurrentCardEdits() {
        if (!isAdmin || !activeModalCardId) return;
        const newCaseId = document.getElementById('edit-case').value;
        const updated = CandleTreeStorage.updateCard(activeModalCardId, {
            caseId: newCaseId,
            to: document.getElementById('edit-to').value.trim(),
            body: document.getElementById('edit-body').value.trim(),
            from: document.getElementById('edit-from').value.trim(),
            fontFamily: document.getElementById('edit-font-family').value,
            fontSize: document.getElementById('edit-font-size').value,
            position: {
                angle: Number(document.getElementById('edit-pos-angle').value),
                height: Number(document.getElementById('edit-pos-height').value),
                radius: Number(document.getElementById('edit-pos-radius').value)
            }
        });
        if (updated) {
            syncAllCardsToScene();
            closeCardModal();
            showTreeToast('明信片內容與位置已儲存！');
        }
    }

    function deleteCurrentCard() {
        if (!isAdmin || !activeModalCardId) return;
        if (!confirm('確定要刪除這張明信片嗎？此動作無法復原（建議先匯出 JSON 備份）。')) return;
        CandleTreeStorage.deleteCard(activeModalCardId);
        syncAllCardsToScene();
        closeCardModal();
        showTreeToast('已刪除明信片！');
    }

    function closeCardModal() {
        document.getElementById('card-modal').classList.remove('open');
        activeModalCardId = null;
        // 若未儲存就關閉，恢復成 storage 狀態
        syncAllCardsToScene();
    }

    function switchSameCaseCard(delta) {
        if (!activeModalCardId) return;
        const allCards = CandleTreeStorage.getCards();
        const current = allCards.find(c => c.id === activeModalCardId);
        if (!current) return;
        const sameCaseCards = allCards.filter(c => c.caseId === current.caseId);
        if (sameCaseCards.length <= 1) return;
        const idx = sameCaseCards.findIndex(c => c.id === current.id);
        const nextIdx = (idx + delta + sameCaseCards.length) % sameCaseCards.length;
        openCardModal(sameCaseCards[nextIdx].id);
    }

    // 閱讀明信片視窗開啟時，支援鍵盤 ↑ / ↓ 上下鍵切換同案例不同張明信片
    document.addEventListener('keydown', (ev) => {
        const cardModal = document.getElementById('card-modal');
        if (!cardModal || !cardModal.classList.contains('open')) return;
        const tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if (ev.key === 'ArrowUp') {
            ev.preventDefault();
            switchSameCaseCard(-1);
        } else if (ev.key === 'ArrowDown') {
            ev.preventDefault();
            switchSameCaseCard(1);
        } else if (ev.key === 'Escape') {
            closeCardModal();
        }
    });

    // =========================================
    // 7. 管理員登入／登出與 3D 拖曳開關
    // =========================================
    function handleAdminButtonClick() {
        if (isAdmin) {
            isAdmin = false;
            isDragMode = false;
            sessionStorage.removeItem(ADMIN_SESSION_KEY);
            updateAdminUI();
            showTreeToast('已登出管理員模式');
            return;
        }
        document.getElementById('admin-password-input').value = '';
        document.getElementById('login-error-msg').textContent = '';
        document.getElementById('login-modal').classList.add('open');
        setTimeout(() => document.getElementById('admin-password-input').focus(), 80);
    }

    function closeLoginModal() {
        document.getElementById('login-modal').classList.remove('open');
    }

    function submitAdminLogin(ev) {
        ev.preventDefault();
        const pwd = document.getElementById('admin-password-input').value;
        if (CandleTreeStorage.verifyAdminPassword(pwd)) {
            isAdmin = true;
            sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
            closeLoginModal();
            updateAdminUI();
            showTreeToast('管理員登入成功！現在可點選明信片編輯、刪除或拖曳移動位置。');
        } else {
            document.getElementById('login-error-msg').textContent = '密碼錯誤，請重新輸入。';
            document.getElementById('admin-password-input').select();
        }
    }

    function refreshForestData() {
        const icon = document.getElementById('refresh-icon');
        if (icon) {
            icon.classList.add('fa-spin');
            setTimeout(() => icon.classList.remove('fa-spin'), 550);
        }
        syncAllCardsToScene();
        showTreeToast('已重新整理全部 8 棵蠟燭樹資料！');
    }

    function toggleLofiMusic() {
        if (typeof LofiMusicPlayer === 'undefined') return;
        const playing = LofiMusicPlayer.toggle();
        updateLofiUI(playing);
        showTreeToast(playing ? '已開啟溫馨 Lo-Fi 輕音樂' : '已暫停 Lo-Fi 輕音樂');
    }

    function updateLofiUI(playing) {
        const btn = document.getElementById('btn-lofi-music');
        const label = document.getElementById('lofi-label');
        const mBtn = document.getElementById('mobile-drawer-lofi-btn');
        const mLabel = document.getElementById('mobile-lofi-label');
        if (btn) {
            btn.classList.toggle('music-playing', playing);
            btn.setAttribute('data-tip', playing ? 'Lo-Fi 播放中（點擊暫停）' : 'Lo-Fi 輕音樂');
        }
        if (label) label.textContent = playing ? 'Lo-Fi 播放中' : 'Lo-Fi 音樂';
        if (mBtn) mBtn.classList.toggle('active-state', playing);
        if (mLabel) mLabel.textContent = playing ? 'Lo-Fi 輕音樂：播放中' : 'Lo-Fi 輕音樂：關';
    }

    function toggleDragMode() {
        if (!isAdmin) return;
        isDragMode = !isDragMode;
        updateAdminUI();
        showTreeToast(isDragMode ? '已開啟 3D 拖曳移動模式：可直接按住明信片拖曳調整位置！' : '已關閉拖曳移動模式，恢復點按閱讀。');
    }

    function updateAdminUI() {
        const btnAdmin = document.getElementById('btn-admin');
        const adminIcon = document.getElementById('admin-icon');
        const adminLabel = document.getElementById('admin-label');
        const btnDrag = document.getElementById('btn-drag-toggle');
        const btnTeacherAi = document.getElementById('btn-teacher-ai');
        const btnReflection = document.getElementById('btn-reflection-mode');
        const btnBatchEdit = document.getElementById('btn-batch-edit');
        const btnExportMedia = document.getElementById('btn-export-media');
        const btnClearAll = document.getElementById('btn-clear-all');
        const dragLabel = document.getElementById('drag-toggle-label');
        const hintBanner = document.getElementById('hint-banner');

        btnAdmin.classList.toggle('admin-active', isAdmin);
        btnAdmin.setAttribute('data-tip', isAdmin ? '登出管理員' : '管理員登入');
        adminIcon.className = isAdmin ? 'fa-solid fa-unlock' : 'fa-solid fa-lock';
        adminLabel.textContent = isAdmin ? '登出管理員' : '管理員';

        btnDrag.style.display = isAdmin ? 'inline-flex' : 'none';
        if (btnTeacherAi) btnTeacherAi.style.display = 'inline-flex';
        if (btnReflection) btnReflection.style.display = 'inline-flex';
        btnBatchEdit.style.display = isAdmin ? 'inline-flex' : 'none';
        btnExportMedia.style.display = isAdmin ? 'inline-flex' : 'none';
        btnClearAll.style.display = isAdmin ? 'inline-flex' : 'none';
        btnDrag.classList.toggle('drag-active', isAdmin && isDragMode);
        btnDrag.setAttribute('data-tip', isDragMode ? '3D 拖曳移動：開' : '3D 拖曳移動：關');
        dragLabel.textContent = isDragMode ? '拖曳移動：開' : '拖曳移動：關';

        // 同步小畫面收合選單內的管理員區塊
        const mobileAdminSec = document.getElementById('mobile-admin-drawer-section');
        const mobileDragBtn = document.getElementById('mobile-drawer-drag-btn');
        const mobileDragLabel = document.getElementById('mobile-drag-label');
        if (mobileAdminSec) mobileAdminSec.style.display = isAdmin ? 'flex' : 'none';
        if (mobileDragBtn) mobileDragBtn.classList.toggle('active-state', isAdmin && isDragMode);
        if (mobileDragLabel) mobileDragLabel.textContent = isDragMode ? '3D 拖曳移動：開' : '3D 拖曳移動：關';
        const qrAdminModeRow = document.getElementById('qr-admin-mode-row');
        if (qrAdminModeRow) qrAdminModeRow.style.display = 'block';
        updateReflectionModeUI();
        updateTeacherAiUI();

        if (isAdmin && isDragMode) {
            hintBanner.innerHTML = '<i class="fa-solid fa-arrows-up-down-left-right"></i><span>管理員拖曳模式：直接按住樹上明信片拖曳移動位置</span>';
        } else if (isAdmin) {
            hintBanner.innerHTML = '<i class="fa-solid fa-user-shield"></i><span>管理員模式：點按明信片可編輯、刪除或微調位置</span>';
        } else {
            hintBanner.innerHTML = '<i class="fa-solid fa-hand-pointer"></i><span>拖曳旋轉視角 · 滾輪縮放 · 點按明信片閱讀內容</span>';
        }
    }


    function openTeacherAiModal() {
        const cfg = CandleTreeStorage.getTeacherAiConfig();
        document.getElementById('teacher-gemini-key').value = cfg.apiKey;
        document.getElementById('teacher-gemini-model').value = cfg.model;
        document.getElementById('teacher-ai-modal').classList.add('open');
    }
    function closeTeacherAiModal() {
        document.getElementById('teacher-ai-modal').classList.remove('open');
    }
    function saveTeacherAiSettings() {
        const key = document.getElementById('teacher-gemini-key').value.trim();
        const model = document.getElementById('teacher-gemini-model').value;
        CandleTreeStorage.setTeacherAiConfig(key, model);
        updateTeacherAiUI();
        updateQrCodeDisplay();
        closeTeacherAiModal();
        if (typeof window.syncMainPageWithTeacherSettings === 'function') {
            window.syncMainPageWithTeacherSettings();
        }
        showTreeToast(key
            ? '已儲存教師 Gemini AI 金鑰！學生掃碼與本頁將自動啟用 AI 自由陪聊（金鑰不外洩）。'
            : '目前未設定金鑰，學生將自動使用「免金鑰反思引導（3 題）」。');
    }
    function clearTeacherAiKey() {
        const model = document.getElementById('teacher-gemini-model').value;
        CandleTreeStorage.setTeacherAiConfig('', model);
        document.getElementById('teacher-gemini-key').value = '';
        updateTeacherAiUI();
        updateQrCodeDisplay();
        closeTeacherAiModal();
        if (typeof window.syncMainPageWithTeacherSettings === 'function') {
            window.syncMainPageWithTeacherSettings();
        }
        showTreeToast('已清除 API 金鑰，學生端將自動切回「免金鑰反思引導」。');
    }
    function updateTeacherAiUI() {
        const enabled = CandleTreeStorage.hasTeacherApiKey();
        const btn = document.getElementById('btn-teacher-ai');
        const mBtn = document.getElementById('mobile-drawer-ai-btn');
        const mLabel = document.getElementById('mobile-ai-label');
        const qrShortcutText = document.getElementById('qr-teacher-shortcut-text');
        if (btn) {
            btn.classList.toggle('music-playing', enabled);
            btn.setAttribute('data-tip', enabled ? 'AI 金鑰：已啟用 Gemini AI 陪聊' : 'AI 金鑰：未設定（免金鑰引導）');
        }
        if (mBtn) mBtn.classList.toggle('active-state', enabled);
        if (mLabel) mLabel.textContent = enabled ? 'AI 金鑰：Gemini AI 已啟用' : 'AI 金鑰：免金鑰引導';
        if (qrShortcutText) {
            qrShortcutText.textContent = enabled
                ? 'AI 陪聊：Gemini AI 已啟用（點此修改金鑰）'
                : 'AI 陪聊：免金鑰 3 題引導（點此設定 AI 金鑰）';
        }
    }
    function handleQrTeacherShortcut() {
        openTeacherAiModal();
    }
    function toggleReflectionModeSetting() {
        const curr = CandleTreeStorage.getReflectionMode();
        const next = curr === 'strict' ? 'gentle' : 'strict';
        CandleTreeStorage.setReflectionMode(next);
        updateReflectionModeUI();
        updateQrCodeDisplay();
        if (typeof window.syncMainPageWithTeacherSettings === 'function') {
            window.syncMainPageWithTeacherSettings();
        }
        showTreeToast(next === 'strict'
            ? '已切換為【嚴格版】：學生須完成帶領人反思才解鎖送出'
            : '已切換為【溫和版】：明信片留白＋禁照抄範本＋引導反思');
    }
    function setReflectionModeFromSelect(mode) {
        CandleTreeStorage.setReflectionMode(mode);
        updateReflectionModeUI();
        updateQrCodeDisplay();
        if (typeof window.syncMainPageWithTeacherSettings === 'function') {
            window.syncMainPageWithTeacherSettings();
        }
    }
    function updateReflectionModeUI() {
        const mode = CandleTreeStorage.getReflectionMode();
        const isStrict = mode === 'strict';
        const btn = document.getElementById('btn-reflection-mode');
        const mBtn = document.getElementById('mobile-drawer-reflection-btn');
        const mLabel = document.getElementById('mobile-reflection-label');
        const sel = document.getElementById('qr-reflection-mode-select');
        if (btn) {
            btn.classList.toggle('music-playing', isStrict);
            btn.setAttribute('data-tip', isStrict ? '反思門檻：嚴格版（完成反思才解鎖）' : '反思門檻：溫和版（點此切換嚴格版）');
        }
        if (mBtn) mBtn.classList.toggle('active-state', isStrict);
        if (mLabel) mLabel.textContent = isStrict ? '反思門檻：嚴格版' : '反思門檻：溫和版';
        if (sel) sel.value = mode;
    }

    function toggleMobileToolsDrawer() {
        const drawer = document.getElementById('mobile-tools-drawer');
        if (drawer) drawer.classList.toggle('open');
    }

    function closeMobileToolsDrawer() {
        const drawer = document.getElementById('mobile-tools-drawer');
        if (drawer) drawer.classList.remove('open');
    }

    // 點擊畫面其他區域時自動收合小畫面工具選單
    document.addEventListener('pointerdown', (e) => {
        const drawer = document.getElementById('mobile-tools-drawer');
        const btn = document.getElementById('btn-mobile-menu');
        if (drawer && drawer.classList.contains('open')) {
            if (!drawer.contains(e.target) && (!btn || !btn.contains(e.target))) {
                drawer.classList.remove('open');
            }
        }
    });

    // =========================================
    // 8. 管理員一鍵清空 & 一鍵匯出全部明信片（PNG / PDF：合併或個別）
    // =========================================
    function confirmClearAllData() {
        if (!isAdmin) return;
        const cards = CandleTreeStorage.getCards();
        const studentCount = cards.filter(c => !c.isSample).length;
        if (!confirm(`確定要清空全部 ${studentCount} 張學生明信片與所有自訂設定嗎？\n（清空後仍會保留 8 棵樹各 1 張預設範例明信片；建議先匯出 JSON 備份！）`)) {
            return;
        }
        CandleTreeStorage.clearAllData();
        newlyAddedCardId = null;
        isDragMode = false;
        updateAdminUI();
        syncAllCardsToScene();
        focusOverview();
        showTreeToast('已清空學生資料並保留 8 棵樹範例明信片！');
    }

    // === 進階篩選匯出狀態與邏輯（範例開關、案例複選、學生全名單勾選） ===
    const exportSelectedIds = new Set();

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function openMediaExportModal() {
        if (!isAdmin) return;
        // 建立 8 個案例複選晶片（預設全選）
        const caseWrap = document.getElementById('export-case-checks');
        caseWrap.innerHTML = WRITE_FOR_RIGHTS_2026_CASES.map(c => `
            <label class="case-check-label">
                <input type="checkbox" class="export-case-cb" value="${c.id}" checked onchange="renderExportStudentList(true)">
                <span>${c.number} ${c.region}・${c.name}</span>
            </label>
        `).join('');

        document.getElementById('export-include-samples').checked = true;
        document.getElementById('export-search-input').value = '';
        document.getElementById('export-progress-text').textContent = '';

        // 預設勾選所有目前符合條件的卡片
        exportSelectedIds.clear();
        CandleTreeStorage.getCards().forEach(c => exportSelectedIds.add(c.id));
        renderExportStudentList(true);

        document.getElementById('media-export-modal').classList.add('open');
    }

    function closeMediaExportModal() {
        document.getElementById('media-export-modal').classList.remove('open');
    }

    function setExportAllCases(checked) {
        document.querySelectorAll('.export-case-cb').forEach(cb => { cb.checked = checked; });
        renderExportStudentList(true);
    }

    function getExportFilteredCards() {
        const selectedCaseIds = new Set(
            Array.from(document.querySelectorAll('.export-case-cb:checked')).map(cb => cb.value)
        );
        const includeSamples = document.getElementById('export-include-samples').checked;
        const keyword = (document.getElementById('export-search-input').value || '').trim().toLowerCase();

        return CandleTreeStorage.getCards().filter(card => {
            if (!selectedCaseIds.has(card.caseId)) return false;
            if (!includeSamples && card.isSample) return false;
            if (keyword) {
                const hay = `${card.from} ${card.to} ${card.body}`.toLowerCase();
                if (!hay.includes(keyword)) return false;
            }
            return true;
        });
    }

    function renderExportStudentList(syncSelectVisible = false) {
        const filtered = getExportFilteredCards();
        if (syncSelectVisible) {
            exportSelectedIds.clear();
            filtered.forEach(c => exportSelectedIds.add(c.id));
        }
        const listEl = document.getElementById('export-student-list');
        if (filtered.length === 0) {
            listEl.innerHTML = '<div class="empty-list-msg">目前篩選條件下沒有符合的明信片。</div>';
        } else {
            listEl.innerHTML = filtered.map(card => {
                const cInfo = getCaseById(card.caseId);
                const checked = exportSelectedIds.has(card.id) ? 'checked' : '';
                const sampleTag = card.isSample ? '<span class="sample-pill">範例</span>' : '';
                return `
                    <label class="student-item">
                        <input type="checkbox" value="${card.id}" ${checked} onchange="toggleExportStudent('${card.id}', this.checked)">
                        <div class="student-item-main">
                            <div class="student-item-top">
                                <span class="student-case-pill">${cInfo.region}・${cInfo.name}</span>
                                <span>${escapeHtml(card.from || '未署名')}</span>
                                ${sampleTag}
                            </div>
                            <div class="student-item-snippet">To: ${escapeHtml(card.to)} ｜ ${escapeHtml(card.body)}</div>
                        </div>
                    </label>
                `;
            }).join('');
        }
        updateExportCounts(filtered);
    }

    function toggleExportStudent(cardId, isChecked) {
        if (isChecked) exportSelectedIds.add(cardId);
        else exportSelectedIds.delete(cardId);
        updateExportCounts(getExportFilteredCards());
    }

    function setExportStudentsChecked(checked) {
        const filtered = getExportFilteredCards();
        filtered.forEach(c => {
            if (checked) exportSelectedIds.add(c.id);
            else exportSelectedIds.delete(c.id);
        });
        renderExportStudentList(false);
    }

    function updateExportCounts(filtered) {
        const visibleIds = new Set(filtered.map(c => c.id));
        let selectedVisible = 0;
        exportSelectedIds.forEach(id => { if (visibleIds.has(id)) selectedVisible++; });
        document.getElementById('export-selected-count').textContent = selectedVisible;
        document.getElementById('export-visible-count').textContent = filtered.length;
    }

    function getSelectedExportCards() {
        return getExportFilteredCards().filter(c => exportSelectedIds.has(c.id));
    }

    // === 管理員批次修改明信片狀態與邏輯（支援逐張直接改原內容 + 統一批次處理） ===
    const batchSelectedIds = new Set();
    const batchExpandedIds = new Set();
    const batchInlineDrafts = new Map(); // cardId -> { caseId, to, body, from, fontFamily, fontSize }

    function openBatchEditModal() {
        if (!isAdmin) return;
        const filterSel = document.getElementById('batch-filter-case');
        const targetSel = document.getElementById('batch-case');
        const caseOptions = WRITE_FOR_RIGHTS_2026_CASES.map(c =>
            `<option value="${c.id}">CASE ${c.number}｜${c.region}・${c.name}</option>`
        ).join('');
        filterSel.innerHTML = `<option value="all">顯示全部 8 個案例</option>` + caseOptions;
        targetSel.innerHTML = `<option value="">（不變更）</option>` + caseOptions;

        // 重置表單欄位與暫存草稿
        document.getElementById('batch-search-input').value = '';
        document.getElementById('batch-to').value = '';
        document.getElementById('batch-font-family').value = '';
        document.getElementById('batch-font-size').value = '';
        document.getElementById('batch-from-replace').value = '';
        document.getElementById('batch-from-prefix').value = '';
        document.getElementById('batch-find-text').value = '';
        document.getElementById('batch-replace-text').value = '';
        document.getElementById('batch-body-overwrite').value = '';

        batchSelectedIds.clear();
        batchExpandedIds.clear();
        batchInlineDrafts.clear();
        renderBatchEditList();
        document.getElementById('batch-edit-modal').classList.add('open');
    }

    function closeBatchEditModal() {
        document.getElementById('batch-edit-modal').classList.remove('open');
    }

    function getBatchFilteredCards() {
        const caseVal = document.getElementById('batch-filter-case').value;
        const keyword = (document.getElementById('batch-search-input').value || '').trim().toLowerCase();
        return CandleTreeStorage.getCards().filter(card => {
            if (caseVal !== 'all' && card.caseId !== caseVal) return false;
            if (keyword) {
                const hay = `${card.from} ${card.to} ${card.body}`.toLowerCase();
                if (!hay.includes(keyword)) return false;
            }
            return true;
        });
    }

    function renderBatchEditList() {
        const filtered = getBatchFilteredCards();
        const listEl = document.getElementById('batch-card-list');
        if (filtered.length === 0) {
            listEl.innerHTML = '<div class="empty-list-msg">目前沒有符合條件的明信片。</div>';
        } else {
            const fontOptions = [
                { v: "'Klee One', cursive", t: '手寫風' },
                { v: "'Caveat', cursive", t: '英文草寫' },
                { v: "'Noto Sans TC', sans-serif", t: '標準黑體' },
                { v: "'Courier New', monospace", t: '打字機風' }
            ];
            const sizeOptions = [
                { v: '1.2rem', t: '大 (強調)' },
                { v: '1rem', t: '中 (標準)' },
                { v: '0.9rem', t: '小 (寫多一點)' },
                { v: '0.8rem', t: '特小 (長文專用)' },
                { v: '0.7rem', t: '極小 (塞滿滿)' }
            ];

            listEl.innerHTML = filtered.map(card => {
                const draft = batchInlineDrafts.get(card.id) || card;
                const isModified = batchInlineDrafts.has(card.id);
                const isExpanded = batchExpandedIds.has(card.id);
                const cInfo = getCaseById(draft.caseId);
                const checked = batchSelectedIds.has(card.id) ? 'checked' : '';
                const sampleTag = card.isSample ? '<span class="sample-pill">範例</span>' : '';
                const modTag = isModified ? '<span class="modified-badge">已修改未存</span>' : '';

                const caseOptsHtml = WRITE_FOR_RIGHTS_2026_CASES.map(c =>
                    `<option value="${c.id}" ${c.id === draft.caseId ? 'selected' : ''}>${c.number} ${c.region}・${c.name}</option>`
                ).join('');
                const fontOptsHtml = fontOptions.map(o =>
                    `<option value="${escapeHtml(o.v)}" ${o.v === draft.fontFamily ? 'selected' : ''}>${o.t}</option>`
                ).join('');
                const sizeOptsHtml = sizeOptions.map(o =>
                    `<option value="${o.v}" ${o.v === draft.fontSize ? 'selected' : ''}>${o.t}</option>`
                ).join('');

                return `
                    <div class="batch-inline-card ${isModified ? 'modified' : ''}" data-card-id="${card.id}">
                        <div class="batch-inline-head">
                            <input type="checkbox" value="${card.id}" ${checked} onchange="toggleBatchCard('${card.id}', this.checked)">
                            <div class="student-item-main" style="cursor:pointer;" onclick="toggleInlineEditor('${card.id}')">
                                <div class="student-item-top">
                                    <span class="student-case-pill">${cInfo.region}・${cInfo.name}</span>
                                    <span>${escapeHtml(draft.from || '未署名')}</span>
                                    ${sampleTag}
                                    ${modTag}
                                </div>
                                <div class="student-item-snippet">To: ${escapeHtml(draft.to)} ｜ ${escapeHtml(draft.body)}</div>
                            </div>
                            <button type="button" class="mini-chip-btn" onclick="toggleInlineEditor('${card.id}')">
                                <i class="fa-solid ${isExpanded ? 'fa-chevron-up' : 'fa-pen'}"></i> ${isExpanded ? '收合' : '編輯此張'}
                            </button>
                        </div>
                        <div class="batch-inline-editor ${isExpanded ? 'open' : ''}">
                            <div class="batch-inline-grid">
                                <div>
                                    <label>所屬案例樹</label>
                                    <select class="form-input" onchange="updateInlineDraft('${card.id}', 'caseId', this.value)">${caseOptsHtml}</select>
                                </div>
                                <div>
                                    <label>署名 (From)</label>
                                    <input type="text" class="form-input" value="${escapeHtml(draft.from)}" oninput="updateInlineDraft('${card.id}', 'from', this.value)">
                                </div>
                                <div>
                                    <label>收件對象 (To)</label>
                                    <input type="text" class="form-input" value="${escapeHtml(draft.to)}" oninput="updateInlineDraft('${card.id}', 'to', this.value)">
                                </div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
                                    <div>
                                        <label>字體</label>
                                        <select class="form-input" onchange="updateInlineDraft('${card.id}', 'fontFamily', this.value)">${fontOptsHtml}</select>
                                    </div>
                                    <div>
                                        <label>字級</label>
                                        <select class="form-input" onchange="updateInlineDraft('${card.id}', 'fontSize', this.value)">${sizeOptsHtml}</select>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label>內文 (Message)</label>
                                <textarea class="form-input" oninput="updateInlineDraft('${card.id}', 'body', this.value)">${escapeHtml(draft.body)}</textarea>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }
        document.getElementById('batch-selected-count').textContent = batchSelectedIds.size;
        updateInlineDirtyHint();
    }

    function toggleInlineEditor(cardId) {
        if (batchExpandedIds.has(cardId)) batchExpandedIds.delete(cardId);
        else batchExpandedIds.add(cardId);
        renderBatchEditList();
    }

    function toggleAllInlineEditors(expand) {
        const filtered = getBatchFilteredCards();
        if (expand) filtered.forEach(c => batchExpandedIds.add(c.id));
        else batchExpandedIds.clear();
        renderBatchEditList();
    }

    function updateInlineDraft(cardId, field, value) {
        const original = CandleTreeStorage.getCards().find(c => c.id === cardId);
        if (!original) return;
        const current = batchInlineDrafts.get(cardId) || {
            caseId: original.caseId,
            to: original.to,
            body: original.body,
            from: original.from,
            fontFamily: original.fontFamily,
            fontSize: original.fontSize
        };
        current[field] = value;
        batchInlineDrafts.set(cardId, current);

        // 標記該卡片為已修改（不重繪整張表避免輸入框失焦）
        const cardEl = document.querySelector(`.batch-inline-card[data-card-id="${cardId}"]`);
        if (cardEl) cardEl.classList.add('modified');
        updateInlineDirtyHint();
    }

    function updateInlineDirtyHint() {
        const hint = document.getElementById('inline-dirty-hint');
        if (!hint) return;
        if (batchInlineDrafts.size > 0) {
            hint.innerHTML = `<strong style="color:var(--primary-yellow);">目前有 ${batchInlineDrafts.size} 張明信片已編輯，記得點擊右側「儲存全部逐張修改」！</strong>`;
        } else {
            hint.textContent = '點擊任一張卡片右側「編輯此張」或「全部展開編輯」即可直接修改各學生原本內容';
        }
    }

    function saveAllInlineEdits() {
        if (!isAdmin) return;
        if (batchInlineDrafts.size === 0) {
            showTreeToast('尚未有逐張修改的內容喔！');
            return;
        }
        let saved = 0;
        batchInlineDrafts.forEach((draft, cardId) => {
            const res = CandleTreeStorage.updateCard(cardId, {
                caseId: draft.caseId,
                to: String(draft.to || '').trim(),
                body: String(draft.body || '').trim(),
                from: String(draft.from || '').trim(),
                fontFamily: draft.fontFamily,
                fontSize: draft.fontSize
            });
            if (res) saved++;
        });
        batchInlineDrafts.clear();
        syncAllCardsToScene();
        renderBatchEditList();
        showTreeToast(`已一次儲存 ${saved} 張明信片的內容修改！`);
    }

    function toggleBatchCard(cardId, isChecked) {
        if (isChecked) batchSelectedIds.add(cardId);
        else batchSelectedIds.delete(cardId);
        document.getElementById('batch-selected-count').textContent = batchSelectedIds.size;
    }

    function setBatchChecked(mode) {
        const filtered = getBatchFilteredCards();
        if (mode === 'none') {
            batchSelectedIds.clear();
        } else if (mode === 'all') {
            filtered.forEach(c => batchSelectedIds.add(c.id));
        } else if (mode === 'samples') {
            batchSelectedIds.clear();
            filtered.filter(c => c.isSample).forEach(c => batchSelectedIds.add(c.id));
        } else if (mode === 'students') {
            batchSelectedIds.clear();
            filtered.filter(c => !c.isSample).forEach(c => batchSelectedIds.add(c.id));
        }
        renderBatchEditList();
    }

    function executeBatchUpdate() {
        if (!isAdmin) return;
        const ids = Array.from(batchSelectedIds);
        if (ids.length === 0) {
            showTreeToast('請先勾選至少一張要批次修改的明信片！');
            return;
        }
        const caseId = document.getElementById('batch-case').value;
        const toVal = document.getElementById('batch-to').value.trim();
        const fontFamily = document.getElementById('batch-font-family').value;
        const fontSize = document.getElementById('batch-font-size').value;
        const fromReplace = document.getElementById('batch-from-replace').value.trim();
        const fromPrefix = document.getElementById('batch-from-prefix').value;
        const findText = document.getElementById('batch-find-text').value;
        const replaceText = document.getElementById('batch-replace-text').value;
        const bodyOverwrite = document.getElementById('batch-body-overwrite').value.trim();

        const hasAnyChange = Boolean(
            caseId || toVal || fontFamily || fontSize || fromReplace || fromPrefix || findText || bodyOverwrite
        );
        if (!hasAnyChange) {
            showTreeToast('請至少填寫一項要批次修改的內容！');
            return;
        }

        const count = CandleTreeStorage.batchUpdateCards(ids, (card) => {
            const patch = {};
            if (caseId) patch.caseId = caseId;
            if (toVal) patch.to = toVal;
            if (fontFamily) patch.fontFamily = fontFamily;
            if (fontSize) patch.fontSize = fontSize;
            if (fromReplace) {
                patch.from = fromReplace;
            } else if (fromPrefix) {
                patch.from = fromPrefix + (card.from || '');
            }
            if (bodyOverwrite) {
                patch.body = bodyOverwrite;
            } else if (findText) {
                patch.body = String(card.body || '').split(findText).join(replaceText);
            }
            return patch;
        });

        syncAllCardsToScene();
        renderBatchEditList();
        showTreeToast(`已成功批次修改 ${count} 張明信片！`);
    }

    function executeBatchDelete() {
        if (!isAdmin) return;
        const ids = Array.from(batchSelectedIds);
        if (ids.length === 0) {
            showTreeToast('請先勾選要刪除的明信片！');
            return;
        }
        if (!confirm(`確定要批次刪除已勾選的 ${ids.length} 張明信片嗎？此動作無法復原。`)) return;
        const removed = CandleTreeStorage.batchDeleteCards(ids);
        batchSelectedIds.clear();
        syncAllCardsToScene();
        renderBatchEditList();
        showTreeToast(`已批次刪除 ${removed} 張明信片！`);
    }

    function sanitizeFilename(str) {
        return String(str || 'card').replace(/[\\/:*?"<>|\s]+/g, '_').slice(0, 28);
    }

    function getDateStamp() {
        const now = new Date();
        return `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    }

    function triggerBlobDownload(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    async function runBatchExport(mode) {
        if (!isAdmin) return;
        const cards = getSelectedExportCards();
        const progEl = document.getElementById('export-progress-text');

        if (cards.length === 0) {
            progEl.textContent = '請至少勾選一張要匯出的明信片！';
            return;
        }

        const stamp = getDateStamp();
        progEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 正在繪製高解析度明信片，請稍候...';
        await new Promise(r => setTimeout(r, 60));

        try {
            if (mode === 'png-merged') {
                // 合併成一張兩欄高解析度長圖 PNG
                const cols = cards.length === 1 ? 1 : 2;
                const rows = Math.ceil(cards.length / cols);
                const cardW = 640;
                const cardH = 440;
                const pad = 36;
                const gap = 28;
                const headerH = 96;

                const outCanvas = document.createElement('canvas');
                outCanvas.width = pad * 2 + cols * cardW + (cols - 1) * gap;
                outCanvas.height = headerH + pad + rows * cardH + (rows - 1) * gap + pad;
                const ctx = outCanvas.getContext('2d');

                ctx.fillStyle = '#2d223b';
                ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);

                ctx.fillStyle = '#FFE066';
                ctx.font = '900 34px "Noto Sans TC", sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(`2026 寫信馬拉松｜3D 蠟燭樹聲援明信片總覽（共 ${cards.length} 張）`, outCanvas.width / 2, 58);

                cards.forEach((card, i) => {
                    const c = i % cols;
                    const r = Math.floor(i / cols);
                    const x = pad + c * (cardW + gap);
                    const y = headerH + pad + r * (cardH + gap);
                    const cardCanvas = renderPostcardCanvas(card, false, 1);
                    ctx.drawImage(cardCanvas, x, y, cardW, cardH);
                });

                outCanvas.toBlob(blob => {
                    triggerBlobDownload(blob, `W4R_2026_All_Postcards_Merged_${stamp}.png`);
                    progEl.textContent = `已完成合併長圖匯出（共 ${cards.length} 張明信片）！`;
                    showTreeToast('已下載合併明信片總覽圖檔！');
                }, 'image/png');
                return;
            }

            if (mode === 'png-individual') {
                if (typeof JSZip === 'undefined') throw new Error('JSZip 尚未載入完成');
                const zip = new JSZip();
                for (let i = 0; i < cards.length; i++) {
                    const card = cards[i];
                    const cInfo = getCaseById(card.caseId);
                    const canvas = renderPostcardCanvas(card, false, 2);
                    const dataUrl = canvas.toDataURL('image/png');
                    const base64 = dataUrl.split(',')[1];
                    const fname = `${String(i + 1).padStart(2, '0')}_${cInfo.region}_${sanitizeFilename(cInfo.name)}_${sanitizeFilename(card.from)}.png`;
                    zip.file(fname, base64, { base64: true });
                }
                const blob = await zip.generateAsync({ type: 'blob' });
                triggerBlobDownload(blob, `W4R_2026_Postcards_PNG_${stamp}.zip`);
                progEl.textContent = `已打包匯出 ${cards.length} 張個別 PNG 圖檔！`;
                showTreeToast(`已下載 ${cards.length} 張個別 PNG 圖檔（ZIP）！`);
                return;
            }

            if (mode === 'pdf-merged') {
                if (!window.jspdf || !window.jspdf.jsPDF) throw new Error('jsPDF 尚未載入完成');
                const { jsPDF } = window.jspdf;
                const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
                const pageW = pdf.internal.pageSize.getWidth();
                const pageH = pdf.internal.pageSize.getHeight();
                const drawW = 248;
                const drawH = drawW * (440 / 640);
                const offsetX = (pageW - drawW) / 2;
                const offsetY = (pageH - drawH) / 2;

                cards.forEach((card, i) => {
                    if (i > 0) pdf.addPage();
                    const canvas = renderPostcardCanvas(card, false, 2);
                    const imgData = canvas.toDataURL('image/jpeg', 0.95);
                    pdf.addImage(imgData, 'JPEG', offsetX, offsetY, drawW, drawH);
                });

                pdf.save(`W4R_2026_All_Postcards_Merged_${stamp}.pdf`);
                progEl.textContent = `已完成合併多頁 PDF 匯出（共 ${cards.length} 頁）！`;
                showTreeToast(`已下載合併多頁 PDF（共 ${cards.length} 頁）！`);
                return;
            }

            if (mode === 'pdf-individual') {
                if (!window.jspdf || !window.jspdf.jsPDF || typeof JSZip === 'undefined') {
                    throw new Error('PDF 或 ZIP 函式庫尚未載入完成');
                }
                const { jsPDF } = window.jspdf;
                const zip = new JSZip();

                for (let i = 0; i < cards.length; i++) {
                    const card = cards[i];
                    const cInfo = getCaseById(card.caseId);
                    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
                    const pageW = pdf.internal.pageSize.getWidth();
                    const pageH = pdf.internal.pageSize.getHeight();
                    const drawW = 248;
                    const drawH = drawW * (440 / 640);
                    const canvas = renderPostcardCanvas(card, false, 2);
                    const imgData = canvas.toDataURL('image/jpeg', 0.95);
                    pdf.addImage(imgData, 'JPEG', (pageW - drawW) / 2, (pageH - drawH) / 2, drawW, drawH);

                    const pdfArrayBuffer = pdf.output('arraybuffer');
                    const fname = `${String(i + 1).padStart(2, '0')}_${cInfo.region}_${sanitizeFilename(cInfo.name)}_${sanitizeFilename(card.from)}.pdf`;
                    zip.file(fname, pdfArrayBuffer);
                }

                const blob = await zip.generateAsync({ type: 'blob' });
                triggerBlobDownload(blob, `W4R_2026_Postcards_PDF_${stamp}.zip`);
                progEl.textContent = `已打包匯出 ${cards.length} 份個別 PDF 檔案！`;
                showTreeToast(`已下載 ${cards.length} 份個別 PDF 檔案（ZIP）！`);
            }
        } catch (err) {
            console.error(err);
            progEl.textContent = '匯出失敗：' + err.message;
        }
    }

    // =========================================
    // 9. JSON 匯出／匯入（一般人皆可使用）
    // =========================================
    function exportCardsJson() {
        const payload = CandleTreeStorage.exportJSONPayload();
        const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const now = new Date();
        const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
        const a = document.createElement('a');
        a.href = url;
        a.download = `w4r-2026-candle-tree-${stamp}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showTreeToast('已匯出 3D 蠟燭樹明信片 JSON 檔！');
    }

    function openImportModal() {
        document.getElementById('import-file-input').value = '';
        document.getElementById('import-error-msg').textContent = '';
        document.getElementById('import-modal').classList.add('open');
    }

    function closeImportModal() {
        document.getElementById('import-modal').classList.remove('open');
    }

    function executeImportJson() {
        const fileInput = document.getElementById('import-file-input');
        const mode = document.getElementById('import-mode').value;
        const errEl = document.getElementById('import-error-msg');
        errEl.textContent = '';

        if (!fileInput.files || fileInput.files.length === 0) {
            errEl.textContent = '請先選擇一個 .json 檔案。';
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const res = CandleTreeStorage.importJSONPayload(reader.result, mode);
                syncAllCardsToScene();
                closeImportModal();
                if (res.mode === 'replace') {
                    showTreeToast(`已覆蓋還原完成，目前共 ${res.total} 張明信片！`);
                } else {
                    showTreeToast(`合併匯入完成！新增 ${res.added} 張，目前共 ${res.total} 張明信片！`);
                }
            } catch (e) {
                errEl.textContent = '匯入失敗：' + e.message;
            }
        };
        reader.onerror = () => {
            errEl.textContent = '讀取檔案時發生錯誤，請重試。';
        };
        reader.readAsText(fileInput.files[0], 'utf-8');
    }

    // =========================================
    // 10. 免帳號 P2P 直傳大螢幕（PeerJS 收件端）＋ 學生掃描 QR Code 功能
    // =========================================
    const CUSTOM_BASE_URL_KEY = 'sxhs_w4r_2026_custom_base_url';
    const P2P_ROOM_SESSION_KEY = 'sxhs_w4r_2026_p2p_room_id';
    const P2P_ACTIVE_HOST_KEY = 'sxhs_w4r_2026_active_host_room';
    let currentQrUrl = '';
    let hostRoomId = '';
    function setP2PStatusUI(state, text) {
        const badge = document.getElementById('qr-p2p-badge');
        const label = document.getElementById('qr-p2p-status-text');
        if (!badge || !label) return;
        badge.classList.remove('online', 'connecting', 'offline');
        badge.classList.add(state);
        label.textContent = text;
    }

    function bindSharedBigScreenHost() {
        if (typeof BigScreenHost === 'undefined') return;
        BigScreenHost.onStatusChange((state, text, roomId) => {
            hostRoomId = roomId || '';
            setP2PStatusUI(state, text);
            updateQrCodeDisplay();
        });
        BigScreenHost.onCardReceived((saved) => {
            newlyAddedCardId = saved.id;
            if (__treeInitialized) {
                syncAllCardsToScene();
                const autoFocusEl = document.getElementById('p2p-auto-focus');
                if (__isTreeViewOpen && (!autoFocusEl || autoFocusEl.checked)) {
                    focusOnTree(saved.caseId);
                }
            }
        });
    }

    function getDefaultBaseUrl() {
        const saved = localStorage.getItem(CUSTOM_BASE_URL_KEY);
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            const url = new URL('.', window.location.href);
            return url.href;
        }
        return saved || 'https://gongminshenliyuchiutiger.github.io/sxhs-write-for-rights-2026/';
    }

    function saveCustomBaseUrl() {
        const val = (document.getElementById('qr-base-url').value || '').trim();
        if (val) localStorage.setItem(CUSTOM_BASE_URL_KEY, val);
    }

    function openQrModal() {
        const sel = document.getElementById('qr-target-select');
        const caseOpts = WRITE_FOR_RIGHTS_2026_CASES.map(c =>
            `<option value="case:${c.id}">指定案例 ${c.number}｜${c.region}・${c.name}（送出直傳此大螢幕）</option>`
        ).join('');
        sel.innerHTML = `
            <option value="write-all">全部 8 案自由選｜學生掃碼寫信直傳此大螢幕</option>
            ${caseOpts}
            <option value="tree-all">3D 蠟燭樹希望森林｜手機瀏覽全部 8 棵樹</option>
        `;
        sel.value = 'write-all';

        const baseInput = document.getElementById('qr-base-url');
        baseInput.value = getDefaultBaseUrl();
        const isLocal = !(window.location.protocol === 'http:' || window.location.protocol === 'https:');
        document.getElementById('qr-local-warning').style.display = isLocal ? 'block' : 'none';

        updateQrCodeDisplay();
        document.getElementById('qr-modal').classList.add('open');
    }

    function closeQrModal() {
        document.getElementById('qr-modal').classList.remove('open');
    }

    function updateQrCodeDisplay() {
        const targetSel = document.getElementById('qr-target-select');
        const baseInput = document.getElementById('qr-base-url');
        if (!targetSel || !targetSel.value || !baseInput) return;

        let base = (baseInput.value || '').trim();
        if (!base) base = getDefaultBaseUrl();
        if (!base.endsWith('/')) base += '/';

        const rMode = CandleTreeStorage.getReflectionMode();
        const aiMode = CandleTreeStorage.hasTeacherApiKey() ? 'gemini' : 'offline';
        const qParts = [];
        if (hostRoomId) qParts.push(`room=${encodeURIComponent(hostRoomId)}`);
        qParts.push(`mode=${encodeURIComponent(rMode)}`);
        qParts.push(`ai=${aiMode}`);
        const roomParam = `?${qParts.join('&')}`;
        const target = document.getElementById('qr-target-select').value;
        let finalUrl = `${base}index.html${roomParam}#postcard-generator`;
        let caption = '掃描寫明信片｜即時掛上大螢幕蠟燭樹';

        if (target === 'tree-all') {
            finalUrl = base + 'index.html?view=tree';
            caption = '2026 3D 蠟燭樹希望森林';
        } else if (target.startsWith('case:')) {
            const cid = target.slice(5);
            const c = getCaseById(cid);
            finalUrl = `${base}index.html${roomParam}#case=${encodeURIComponent(cid)}`;
            caption = `CASE ${c.number}｜${c.region}・${c.name}（直傳大螢幕）`;
        }

        currentQrUrl = finalUrl;
        document.getElementById('qr-card-caption').textContent = caption;
        document.getElementById('qr-url-preview').textContent = finalUrl;

        const box = document.getElementById('qr-code-box');
        box.innerHTML = '';
        if (typeof QRCode !== 'undefined') {
            new QRCode(box, {
                text: finalUrl,
                width: 176,
                height: 176,
                colorDark: '#111111',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.M
            });
        }
    }

    function toggleQrSettingsDrawer() {
        const d = document.getElementById('qr-settings-drawer');
        if (d) d.classList.toggle('open');
    }

    // 讓浮動 QR Code 小視窗可自由拖曳到任何角落
    (function enableQrPanelDrag() {
        const panel = document.getElementById('qr-modal');
        const handle = document.getElementById('qr-floating-header');
        if (!panel || !handle) return;
        let dragging = false, ox = 0, oy = 0;

        handle.addEventListener('pointerdown', (e) => {
            if (e.target.closest('button')) return;
            e.stopPropagation();
            dragging = true;
            const rect = panel.getBoundingClientRect();
            ox = e.clientX - rect.left;
            oy = e.clientY - rect.top;
            panel.style.left = rect.left + 'px';
            panel.style.top = rect.top + 'px';
            panel.style.right = 'auto';
            handle.setPointerCapture(e.pointerId);
        });
        handle.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            e.stopPropagation();
            const maxX = window.innerWidth - panel.offsetWidth;
            const maxY = window.innerHeight - panel.offsetHeight;
            panel.style.left = Math.max(4, Math.min(maxX - 4, e.clientX - ox)) + 'px';
            panel.style.top = Math.max(4, Math.min(maxY - 4, e.clientY - oy)) + 'px';
        });
        const endDrag = (e) => {
            if (!dragging) return;
            dragging = false;
            if (handle.hasPointerCapture && handle.hasPointerCapture(e.pointerId)) {
                handle.releasePointerCapture(e.pointerId);
            }
        };
        handle.addEventListener('pointerup', endDrag);
        handle.addEventListener('pointercancel', endDrag);
    })();

    function copyQrUrl() {
        if (!currentQrUrl) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(currentQrUrl).then(() => showTreeToast('已複製分享網址！'));
        } else {
            const tmp = document.createElement('textarea');
            tmp.value = currentQrUrl;
            document.body.appendChild(tmp);
            tmp.select();
            document.execCommand('copy');
            tmp.remove();
            showTreeToast('已複製分享網址！');
        }
    }

    function downloadQrPng() {
        const box = document.getElementById('qr-code-box');
        const qrCanvas = box.querySelector('canvas');
        const qrImg = box.querySelector('img');
        const caption = document.getElementById('qr-card-caption').textContent;

        const out = document.createElement('canvas');
        out.width = 520;
        out.height = 600;
        const ctx = out.getContext('2d');

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, out.width, out.height);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, out.width - 16, out.height - 16);

        ctx.fillStyle = '#FFE066';
        ctx.fillRect(13, 13, out.width - 26, 68);
        ctx.fillStyle = '#111111';
        ctx.font = '900 24px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('2026 寫信馬拉松｜掃描寫明信片', out.width / 2, 56);

        if (qrCanvas) {
            ctx.drawImage(qrCanvas, 60, 102, 400, 400);
        } else if (qrImg) {
            ctx.drawImage(qrImg, 60, 102, 400, 400);
        }

        ctx.fillStyle = '#111111';
        ctx.font = 'bold 20px "Noto Sans TC", sans-serif';
        ctx.fillText(caption, out.width / 2, 548);

        out.toBlob(blob => {
            triggerBlobDownload(blob, `W4R_2026_QRCode_${getDateStamp()}.png`);
            showTreeToast('已下載高解析度 QR Code 圖檔！');
        }, 'image/png');
    }

    // 點擊 Modal 外部遮罩關閉
    ['card-modal', 'login-modal', 'import-modal', 'media-export-modal', 'batch-edit-modal', 'qr-modal', 'teacher-ai-modal'].forEach(id => {
        document.getElementById(id).addEventListener('click', (ev) => {
            if (ev.target.id === id) {
                if (id === 'card-modal') closeCardModal();
                if (id === 'login-modal') closeLoginModal();
                if (id === 'import-modal') closeImportModal();
                if (id === 'media-export-modal') closeMediaExportModal();
                if (id === 'batch-edit-modal') closeBatchEditModal();
                if (id === 'qr-modal') closeQrModal();
                if (id === 'teacher-ai-modal') closeTeacherAiModal();
            }
        });
    });

    // 共用主頁可自由拖曳吉祥物

    // =========================================
    // 9. 單頁雙視圖控制（按需延遲啟動 Three.js，關閉時自動暫停省電）
    // =========================================
    let __treeInitialized = false;
    let __isTreeViewOpen = false;

    function scrollTreeNav(delta) {
        const nav = document.getElementById('tree-nav-scroll');
        if (nav) nav.scrollBy({ left: delta, behavior: 'smooth' });
    }

    (function bindTreeNavWheel() {
        const nav = document.getElementById('tree-nav-scroll');
        if (!nav) return;
        nav.addEventListener('wheel', (e) => {
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                e.preventDefault();
                nav.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    })();

    function ensureTreeInitialized() {
        if (__treeInitialized) return;
        __treeInitialized = true;
        populateEditCaseSelect();
        initThreeScene();
        updateAdminUI();
        syncAllCardsToScene();
        bindSharedBigScreenHost();
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                if (__treeInitialized) syncAllCardsToScene();
            });
        }
    }

    function openTreeView(focusCaseId, newCardId) {
        const root = document.getElementById('tree-view-root');
        if (!root) return;
        __isTreeViewOpen = true;
        root.classList.add('open');
        document.body.style.overflow = 'hidden';

        ensureTreeInitialized();
        if (newCardId) newlyAddedCardId = newCardId;
        updateAdminUI();
        syncAllCardsToScene();
        onWindowResize();
        startTreeAnimLoop();

        if (focusCaseId && focusCaseId !== 'all') {
            setTimeout(() => focusOnTree(focusCaseId), 120);
        }
        if (typeof LofiMusicPlayer !== 'undefined') {
            updateLofiUI(LofiMusicPlayer.isPlaying());
        }
    }

    function closeTreeView(scrollToPostcard = false) {
        const root = document.getElementById('tree-view-root');
        if (root) root.classList.remove('open');
        __isTreeViewOpen = false;
        document.body.style.overflow = '';
        if (typeof window.syncMainPageWithTeacherSettings === 'function') {
            window.syncMainPageWithTeacherSettings();
        }
        if (scrollToPostcard) {
            const sec = document.getElementById('postcard-generator');
            if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    if (typeof LofiMusicPlayer !== 'undefined') {
        LofiMusicPlayer.onChange((playing) => updateLofiUI(playing));
    }

    window.CandleTreeView = {
        open: openTreeView,
        close: closeTreeView,
        isOpen: () => __isTreeViewOpen,
        sync: () => { if (__treeInitialized) syncAllCardsToScene(); }
    };

    const exportedHandlers = {
        scrollTreeNav,
        toggleLofiMusic, openQrModal, closeQrModal, toggleQrSettingsDrawer,
        copyQrUrl, downloadQrPng, updateQrCodeDisplay, saveCustomBaseUrl,
        openTeacherAiModal, closeTeacherAiModal, saveTeacherAiSettings, clearTeacherAiKey,
        handleQrTeacherShortcut, toggleReflectionModeSetting, setReflectionModeFromSelect,
        refreshForestData, exportCardsJson,
        openImportModal, closeImportModal, executeImportJson,
        openBatchEditModal, closeBatchEditModal, renderBatchEditList,
        toggleInlineEditor, toggleAllInlineEditors, updateInlineDraft,
        saveAllInlineEdits, toggleBatchCard, setBatchChecked,
        executeBatchUpdate, executeBatchDelete,
        openMediaExportModal, closeMediaExportModal, setExportAllCases,
        renderExportStudentList, toggleExportStudent, setExportStudentsChecked, runBatchExport,
        toggleDragMode, confirmClearAllData, handleAdminButtonClick,
        closeLoginModal, submitAdminLogin, toggleMobileToolsDrawer, closeMobileToolsDrawer,
        focusOverview, focusOnTree, closeCardModal, switchSameCaseCard,
        saveCurrentCardEdits, deleteCurrentCard
    };
    Object.assign(window, exportedHandlers);
})();
