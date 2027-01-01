# 分岔登記表

本檔只登記本 fork 對**上游持有檔案**的修改。Fork 新增檔案（例如 `FORK.md`、`docs/UPSTREAM.md`、`tools/`）不算逐檔分岔，清單見 [`FORK.md`](../FORK.md)。`README.en.md` 在目前上游水位已存在，因此也登記。

2027-01-01：審至 `04e738b`，分岔 653 檔。新增 17 列，移除上游已刪除的 `usePoster.tsx` 登記。PR 編號對應[本次裁決](UPSTREAM.md)。

## 維護契約

修改任何上游持有檔案，必須在表內加一列。[`tools/check_divergence.py`](../tools/check_divergence.py) 會比對 `tools/upstream_baseline.json` 的 `reviewed_through` 與目前工作樹；實際變更與登記不一致即失敗。

最後一欄必須寫可執行判準，讓下一次同步不用重做判斷。


2026-12-22：審查至 d1b852b，實際分岔 598 檔。原列保留歷史理由；本批序號對應 [上游裁決](UPSTREAM.md)。上游已移除的路徑不再屬於登記範圍，產品仍沿用 7140b6f 加既有修補。


| 上游檔案 | 上游原狀 | 本 fork 狀態 | 為什麼分岔 | 跟進上游時怎麼處理 |
|---|---|---|---|---|
| `.env.example` | 只列 `BAIDU_PUSH_ENABLED` 與 `BAIDU_PUSH_TOKEN`。 | 加註釋掉的 `BAIDU_PUSH_ENDPOINT` 與 https 要求說明。 | 與 `config.ts` 的新設定同步。 | 同 `config.ts` 列，一併刪除。；本輪逐筆裁決 34, 43, 45，延後批次 G3；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 182 筆。 |
| `.github/workflows/check.yml` | push 與 pull_request 每次都跑完整 check 與 docker job。 | push 觸發加 `paths-ignore`，略過只改維護紀錄（`ROADMAP.md`、`REVIEW.md`、`FORK.md`、`NOTICE.md`、兩份報告、`docs/UPSTREAM.md`、`docs/DECISIONS.md`、`tools/upstream_baseline.json`），以及這支流程用不到的維護工具、其測試與其他 workflow／Dependabot 設定的提交；pull_request 不動。 | GitHub 因 Actions 用量過大停用本 fork 的 Actions，削減用量（`docs/DECISIONS.md` 第 10 項）。 | 上游改動此檔時保留上游新步驟，再把本 fork 的 push `paths-ignore` 區塊加回；上游自己加了等價篩選就刪此列。；本輪逐筆裁決 74，延後批次 G8；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 164 筆。 |
| `.gitignore` | 不含 `upstream-review-report.md`。 | 末尾加入 `upstream-review-report.md`。 | `tools/check_upstream_updates.py` 預設把報告寫到目前目錄（通常是 repo 根目錄），不忽略就在工作樹留下未追蹤檔。 | 上游同樣忽略該檔案，或上游持有等價的審查工具輸出時刪除此列。 |
| `AGENTS.md` | 簡體中文產品規則：自訂行業、執行檢查、架構邊界與程式碼風格。 | 繁中化並加入本 fork 的 GitHub 邊界、分岔檢查、上游水位紀錄與直接推 main 工作流；保留上游全部有效規則（含 `site/`／`modules/` 分層、遷移約定與測試守行為）。 | `AGENTS.md` 是所有 coding agent 的單一真相源，必須同時承載產品規則與 fork 邊界。 | 上游新增規則時人工合併並翻成繁中；Fork 邊界保持不動。若上游規則已被新架構淘汰，依新版本更新，不為零 diff 保留舊規則。；本輪逐筆裁決 14, 40，延後批次 G3；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 91 筆。 |
| `CLAUDE.md` | 一行 `@AGENTS.md`。 | 已刪除；原補充內容併入 `AGENTS.md`。 | 只維護業界通用的 `AGENTS.md`；Claude Code 在沒有 `CLAUDE.md` 時直接讀 `AGENTS.md`。 | 不收回本檔；上游若改成實質規則，將有效內容併入 `AGENTS.md`。 |
| `README.en.md` | 上游已有英文 README，內容為上游產品原版。 | 保留 fork 英文入口與繁中主入口對應的部署說明。 | 對外須揭露 fork，不能用上游原文覆蓋。 | 上游產品能力變更時人工合併，維持 fork URL 與繁中／英文一致。；本輪逐筆裁決 14, 90，延後批次 G3；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 161 筆。 |
| `README.ja.md` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 90：新增日文 README 與語言切換入口；本 fork 主入口為繁中且 README 已改 fork 部署說明，上游日文原文不能直接作本 fork 文件。 | 依對應 reject 理由保留現行檔案；若產品需求或替代方案改變，重新評估，勿為刪列強套中間版本。 本批末次變動見第 161 筆。 |
| `README.md` | 簡體中文產品說明、快速開始、自訂行業與文件索引。 | 完整改寫為繁體中文，加入語言切換、Fork 說明、維護文件與本機驗證入口；產品內容已同步至上游 4.0.0 引擎（`site/`、`modules/` 分層）。 | 公開入口以繁中為主，且需要向使用者揭露本 fork 的維護與驗證方式。 | 上游更新時，把新增或改變的產品能力人工翻譯整合到對應章節；保留 Fork 說明與繁中入口，不得整檔覆蓋。；本輪逐筆裁決 90；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 161 筆。 |
| `apps/api/src/app.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33：移除飛書登入、改密碼唯一登入並擴充 previewPrincipal；會改授權與舊會話語義，不能與刪欄遷移拆開部署。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 165 筆。 |
| `apps/api/src/http/respond.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 19：新增 sendPageMarkdown 的 noindex、canonical 及模組 agent.pages、SEO alternate，屬模組 Markdown 出口擴充。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `apps/api/src/main.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33：移除飛書登入、改密碼唯一登入並擴充 previewPrincipal；會改授權與舊會話語義，不能與刪欄遷移拆開部署。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 165 筆。 |
| `apps/api/src/routes/admin-auth.ts` | 嘗試表超過 5000 筆時 `attempts.clear()`。 | 只清各 IP 的筆數，保留全站 `all` 計數。 | `trustProxy: true` 下 `X-Forwarded-For` 可偽造：用 5000 個不同位址各送一次，就把全站「50 次／15 分鐘」上限一起清掉，與註解「位址偽造時全站上限仍成立」相反（判讀 CodeQL #42／#43 時發現；`tests/fork-security-fixes.standalone.test.ts`）。 | 上游修剪表格時保留全站計數，就刪除此列。；本輪逐筆裁決 33, 47，延後批次 G3；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 160 筆。 |
| `apps/api/src/routes/agent.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/api/src/routes/feedback.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 91：讀者文案、topic blurb、標籤 displayTag 與 RSS／Agent 說明跨出口更新，包含 industry 自訂分類；須先確認站點文案需求並保留 timelineAt 分岔。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/api/src/routes/mcp.ts` | bc57d79 已含本批更新。 | 保留本版架構。採用 #763 的 Allow 與計數修正，保留既有主機、來源及 SDK 驗證。 | 逐筆裁決 73, 91：讀者文案、topic blurb、標籤 displayTag 與 RSS／Agent 說明跨出口更新，包含 industry 自訂分類；須先確認站點文案需求並保留 timelineAt 分岔。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `apps/api/src/routes/og.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 91：讀者文案、topic blurb、標籤 displayTag 與 RSS／Agent 說明跨出口更新，包含 industry 自訂分類；須先確認站點文案需求並保留 timelineAt 分岔。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `apps/api/src/routes/static.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 59：移除 motion、改 Presence 動畫，抽靜態 ETag 比對、啟用 noUnusedLocals 並刪過期插口；要連鎖檔與全站動畫一起驗。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 141 筆。 |
| `apps/web/app/app.css` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84：43 檔字級改用共用設計尺度，不能只改少數 class 造成視覺不一致；待完整前端版型比較。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 120 筆。 |
| `apps/web/app/components/shell/Chrome.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 151 筆。 |
| `apps/web/app/components/shell/FontSelect.tsx` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 98, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 28 筆。 |
| `apps/web/app/components/shell/MoreMenu.tsx` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 97, 98, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 169 筆。 |
| `apps/web/app/components/shell/PhoneBar.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 205 筆。 |
| `apps/web/app/components/shell/Sidebar.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 20, 21, 82, 84, 97, 98, 102, 103：修英文版側欄／TabBar、分欄與 sectionLabelIn 優先穩定 key；沒有 59c3d52 的雙語介面不可單獨套用。 | 等 ROADMAP 的 G3, G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 205 筆。 |
| `apps/web/app/components/shell/TabBar.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 84, 102, 103：修英文版側欄／TabBar、分欄與 sectionLabelIn 優先穩定 key；沒有 59c3d52 的雙語介面不可單獨套用。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 205 筆。 |
| `apps/web/app/components/shell/ThemeSwitch.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 97, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/components/shell/nav.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 187 筆。 |
| `apps/web/app/components/shell/screens.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102, 103：修英文版側欄／TabBar、分欄與 sectionLabelIn 優先穩定 key；沒有 59c3d52 的雙語介面不可單獨套用。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/components/ui/Badge.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/components/ui/Controls.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84：43 檔字級改用共用設計尺度，不能只改少數 class 造成視覺不一致；待完整前端版型比較。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/components/ui/IntentLink.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 194 筆。 |
| `apps/web/app/components/ui/Kicker.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/components/ui/Lightbox.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/components/ui/MentionText.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 95 筆。 |
| `apps/web/app/components/ui/Menu.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82：設計字級、pagePathname 的 document／data 同義、phone/sidebar 導覽集中及架構檢查共 79 檔；需多配置與 WebKit 回歸。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/components/ui/OutlineSheet.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/components/ui/Page.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 151 筆。 |
| `apps/web/app/components/ui/Presence.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 22：Presence 在首個 render 就套 enter 動畫以消除閃爍；需可重現首幀問題及 reduced-motion、退出動畫回歸。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 42 筆。 |
| `apps/web/app/components/ui/Score.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 18, 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/components/ui/Sheet.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/components/ui/SourceAvatar.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 204 筆。 |
| `apps/web/app/components/ui/Tabs.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 205 筆。 |
| `apps/web/app/components/ui/modal.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 26：modal 焦點候選加入 iframe；需 iframe Tab 循環與返回焦點的瀏覽器回歸，不能只斷言 selector 字串。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/features/about/SignalRiver.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 11, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 162 筆。 |
| `apps/web/app/features/agent/CodeBlock.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/features/agent/module-parts.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 195 筆。 |
| `apps/web/app/features/agent/panels.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 60 筆。 |
| `apps/web/app/features/agent/parts.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/features/copy/CopyPage.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/features/feed/DayList.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 176 筆。 |
| `apps/web/app/features/feed/FeedItem.tsx` | Phone card→item 導覽一律啟用 React Router view transition。 | Phone card 導覽停用 view transition，desktop 保留。 | WebKit 可使 deferred item route 的 view-transition update callback 逾時，URL／router 已返回 list 但 DOM 仍停在 reader。 | 上游含等價 phone fallback 時刪除此列。；本輪逐筆裁決 70, 82, 84, 91, 102，延後批次 G4, G9, G10；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 142 筆。 |
| `apps/web/app/features/feed/Filters.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 71, 82, 84, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 205 筆。 |
| `apps/web/app/features/feed/HotTopics.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/features/feed/ReadingGroup.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 123 筆。 |
| `apps/web/app/features/feed/Timeline.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 142 筆。 |
| `apps/web/app/features/feed/parts.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/features/hot/Delta.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 84, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/features/hot/Faces.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/features/hot/Sparkline.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/features/item/ArticleBody.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `apps/web/app/features/item/MediaGallery.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `apps/web/app/features/item/QuotedPost.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/features/item/ReaderTools.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/features/item/StoryFollowups.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 84, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 126 筆。 |
| `apps/web/app/features/item/highlight.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/features/report/Halftone.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 11：SignalRiver 與 Halftone 共用 seededRandom，屬前端繪圖去重，沒有獨立產品缺陷需要本輪移植。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 162 筆。 |
| `apps/web/app/features/report/IssueDots.tsx` | bc57d79 已含本批更新。 | 保留本版架構。適配 #767。報表以載入時的站點日期顯示前後期、跟進標籤與月曆圓點。 | 逐筆裁決 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 162 筆。 |
| `apps/web/app/features/report/Nameplate.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/features/report/ReportLayout.tsx` | bc57d79 已含本批更新。 | 保留本版架構。適配 #767。報表以載入時的站點日期顯示前後期、跟進標籤與月曆圓點。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/features/report/ReportNav.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/features/report/ReportPaper.tsx` | bc57d79 已含本批更新。 | 保留本版架構。適配 #767。報表以載入時的站點日期顯示前後期、跟進標籤與月曆圓點。 | 逐筆裁決 28, 73, 82, 84, 102, 103：修英文版側欄／TabBar、分欄與 sectionLabelIn 優先穩定 key；沒有 59c3d52 的雙語介面不可單獨套用。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 204 筆。 |
| `apps/web/app/features/report/format.ts` | bc57d79 已含本批更新。 | 保留本版架構。適配 #767。報表以載入時的站點日期顯示前後期、跟進標籤與月曆圓點。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 162 筆。 |
| `apps/web/app/features/search/SearchOverlay.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 206 筆。 |
| `apps/web/app/features/story/HeatChart.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/lib/admin.server.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33, 47, 48：抽 adminPageAccess、後台導覽微調、統一北京日期及 avatar 尺寸；跨前後端並依附模組後台，隨同批驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `apps/web/app/lib/api.server.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82：設計字級、pagePathname 的 document／data 同義、phone/sidebar 導覽集中及架構檢查共 79 檔；需多配置與 WebKit 回歸。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 163 筆。 |
| `apps/web/app/lib/format.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `apps/web/app/lib/i18n.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 25 筆。 |
| `apps/web/app/lib/link.tsx` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/lib/local-state.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 20, 25, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G3, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 206 筆。 |
| `apps/web/app/lib/markdown.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `apps/web/app/lib/motion.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 11：SignalRiver 與 Halftone 共用 seededRandom，屬前端繪圖去重，沒有獨立產品缺陷需要本輪移植。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 186 筆。 |
| `apps/web/app/lib/seo.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 19, 70, 71, 102, 103：修英文版側欄／TabBar、分欄與 sectionLabelIn 優先穩定 key；沒有 59c3d52 的雙語介面不可單獨套用。 | 等 ROADMAP 的 G3, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `apps/web/app/modules.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 20, 27, 29, 33, 73, 97, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G3, G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 195 筆。 |
| `apps/web/app/root.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33, 47, 82, 102, 103：修英文版側欄／TabBar、分欄與 sectionLabelIn 優先穩定 key；沒有 59c3d52 的雙語介面不可單獨套用。 | 等 ROADMAP 的 G3, G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 202 筆。 |
| `apps/web/app/routes.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 47：新增模組管理頁唯讀授權、後台 layout、同事實卡片召回；備份排除原始分析事件、測試自建 PG 輔助器僅 Linux，需分邊界驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `apps/web/app/routes/about.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 204 筆。 |
| `apps/web/app/routes/admin/module-layout.tsx` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 47, 48, 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G3, G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `apps/web/app/routes/agent.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `apps/web/app/routes/all.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 174 筆。 |
| `apps/web/app/routes/changelog.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 73, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `apps/web/app/routes/daily-archive.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `apps/web/app/routes/feedback.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G3, G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 141 筆。 |
| `apps/web/app/routes/home.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 142 筆。 |
| `apps/web/app/routes/hot.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 84, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 142 筆。 |
| `apps/web/app/routes/item.tsx` | 目錄邊界鍵盤攔截只呼叫 `preventDefault`。 | 在 capture phase 攔截，且於雙動畫畫格後恢復頁面捲動位置。 | WebKit 仍可能在已 prevented 的 nested-scroll 邊界鍵盤事件後捲動文件。 | 上游以等價方式維持目錄邊界不連鎖捲動時刪除此列。；本輪逐筆裁決 28, 59, 70, 82, 84, 91, 102，延後批次 G4, G9, G10；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 151 筆。 |
| `apps/web/app/routes/more.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 20, 70, 82, 84, 98, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G3, G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `apps/web/app/routes/privacy.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `apps/web/app/routes/report-detail.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 162 筆。 |
| `apps/web/app/routes/report-latest.tsx` | bc57d79 已含本批更新。 | 取 2f3413b 的報別隔離修正，保留 fork 的 index 與單語版型，未整合其餘差異。 | 逐筆裁決 70, 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 162 筆。 |
| `apps/web/app/routes/search-busy.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 30 筆。 |
| `apps/web/app/routes/starred.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 23, 24, 27, 28, 29, 82, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G3, G4, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 108 筆。 |
| `apps/web/app/routes/story.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 71, 82, 84, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 144 筆。 |
| `apps/web/app/routes/terms.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `apps/web/app/routes/topic.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 71, 82, 84, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 195 筆。 |
| `apps/web/app/routes/topics.tsx` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82, 84, 91, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G4, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 141 筆。 |
| `apps/web/package.json` | bc57d79 已含本批更新。 | 移植上游 c6d182c 的 Vite 8.3.7（#39、#40）。 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 62：網頁 manifest 移除 motion，另測歸組可見 6000 字以後證據；前者依附動畫移除，後者依附歸組文字更新，不單套 manifest。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 202 筆。 |
| `apps/web/tests/article-outline.test.ts` | WebKit browser launch 在 fixture cleanup 區塊外。 | 將 launch 納入既有 `try/finally`，失敗仍關閉本機 fake API 與 web server。 | 避免缺少瀏覽器時測試程序遺留 localhost server。 | 上游含等價 cleanup 時刪除此列。；本輪逐筆裁決 83，延後批次 G8；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 155 筆。 |
| `apps/web/tests/cache.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33, 38, 47, 83, 89：繼續刪除字級／斷言 debt 及改 cache、private route 測試，應與新架構規則和前端版型一起驗。 | 等 ROADMAP 的 G3, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 163 筆。 |
| `apps/web/tests/gray-loader.test.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 33：移除飛書登入、改密碼唯一登入並擴充 previewPrincipal；會改授權與舊會話語義，不能與刪欄遷移拆開部署。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `apps/web/tests/local-state.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 60：整併多個產品測試到既有功能檔，新增本機字型備份行為案例；搬移前須先完成相關產品更新並核對測試數與行為覆蓋。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 188 筆。 |
| `apps/web/tests/navigation-performance.test.ts` | 深讀返回只驗證 cards、anchor 與日期折疊。 | 加驗 router 已回 home，並拒絕 WebKit view-transition callback timeout。折疊與展開按鈕的完整名稱依測試資料與站點時區換算，涵蓋跨年顯示年份。另以本版 API 驗證展開日報往期後切到週報不沿用標題。補驗伺服器與瀏覽器跨年時的前一期標籤。 | 鎖定 URL/router 與 DOM 分岔的回歸。 | 上游涵蓋等價 router/DOM 與 pageerror 回歸時刪除此列。；本輪逐筆裁決 83, 85，延後批次 G8；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 206 筆。 |
| `apps/web/vite.config.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 59：移除 motion、改 Presence 動畫，抽靜態 ETag 比對、啟用 noUnusedLocals 並刪過期插口；要連鎖檔與全站動畫一起驗。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 185 筆。 |
| `apps/worker/src/main.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12：以 host、PID、birth 辨識中斷工作；翻譯綁 revision、投遞放棄改 skipped、採集狀態交易化；Windows 無 processBirth 證據時不回收。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 158 筆。 |
| `database/migrations/0140_embeddings_text_hash_idx.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 32：向量以 text_hash 共用、回執移除已另存的 data，新增並行索引 0140；需驗冷啟動、尺寸切換與同時購買只付一次。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0146_drop_admin_sessions_auth_claims.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 35：0146／0147 刪 admin_sessions.auth_claims 與 admin_users.feishu_union_id；現行程式仍讀取，延後直到停用登入及資料升級驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0147_drop_admin_users_feishu_union_id.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 35：0146／0147 刪 admin_sessions.auth_claims 與 admin_users.feishu_union_id；現行程式仍讀取，延後直到停用登入及資料升級驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0149_admin_sessions_auth_method_drop_check.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 39：0149／0150 把 auth_method 約束限成 password NOT VALID；現行 fork 仍產生飛書會話，不能先裝約束。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0150_admin_sessions_auth_method_add_check.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 39：0149／0150 把 auth_method 約束限成 password NOT VALID；現行 fork 仍產生飛書會話，不能先裝約束。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0151_publications_suppress_original.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 42：0151 suppress_original、EditorialPolicy 及圖片審核、翻譯／事件清理與舊帳本遮蔽跨公開出口；需整套 publication 及回執測試，不能零散採用。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0153_drop_sources_first_party.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 55：0153 刪 first_party、移除管理原因提示預設值及 SIGN_IN_HOME 調整；不能先刪仍讀寫的欄位。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0154_drop_stories_action.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 56：0154–0158 刪故事、事實與回執／投遞舊欄，事件證據清空也清綜述、存報告回傳是否寫入；需有資料升級與對應業務測試。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0155_drop_stories_frame.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 56：0154–0158 刪故事、事實與回執／投遞舊欄，事件證據清空也清綜述、存報告回傳是否寫入；需有資料升級與對應業務測試。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0156_drop_facts_version.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 56：0154–0158 刪故事、事實與回執／投遞舊欄，事件證據清空也清綜述、存報告回傳是否寫入；需有資料升級與對應業務測試。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0157_drop_deliveries_origin.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 56：0154–0158 刪故事、事實與回執／投遞舊欄，事件證據清空也清綜述、存報告回傳是否寫入；需有資料升級與對應業務測試。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0158_drop_receipts_origin.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 56：0154–0158 刪故事、事實與回執／投遞舊欄，事件證據清空也清綜述、存報告回傳是否寫入；需有資料升級與對應業務測試。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0162_drop_stories_latest.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 58：0162–0165 刪 stories.latest、story_digests.latest、reports.model／origin 並修測試；需先確認現行讀寫全部移除及升級資料一致。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0163_drop_story_digests_latest.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 58：0162–0165 刪 stories.latest、story_digests.latest、reports.model／origin 並修測試；需先確認現行讀寫全部移除及升級資料一致。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0164_drop_reports_model.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 58：0162–0165 刪 stories.latest、story_digests.latest、reports.model／origin 並修測試；需先確認現行讀寫全部移除及升級資料一致。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0165_drop_reports_origin.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 58：0162–0165 刪 stories.latest、story_digests.latest、reports.model／origin 並修測試；需先確認現行讀寫全部移除及升級資料一致。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0169_drop_selected_ledger_visible_at.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 65：0169 刪 selected_ledger.visible_at 及相依索引；現行 appendLedger、adminChain 仍使用，禁止只先套遷移。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0170_reports_issue_number.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0171_reports_issue_number_uidx.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0172_stories_digest_version.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0173_receipt_attempts_auto_released.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0174_feedback_surface_id.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `database/migrations/0184_publications_suppressed_body_summary.sql` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 86：0184 用資料庫約束強制 suppress_original 只能 summary 且不 syndicate，簡化公開查詢並補 source tier；需 0151 及遮蔽全部出口一起驗。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `docs/deploy.md` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 34, 36, 99：新增 ENGLISH=null 與 Babel parser，為英文版準備設定；尚未要求雙語站，需連同後續 104 檔路由與翻譯契約驗。 | 等 ROADMAP 的 G3, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 193 筆。 |
| `docs/sources.md` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 100：JSON itemsPath 失敗時顯示停住層級、最多八個鍵與截短上游 message／msg／error；本機錯誤包體測試修前失敗、修後通過。 | 依對應 reject 理由保留現行檔案；若產品需求或替代方案改變，重新評估，勿為刪列強套中間版本。 本批末次變動見第 161 筆。 |
| `industry/english.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 141 筆。 |
| `industry/taxonomy.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 91：讀者文案、topic blurb、標籤 displayTag 與 RSS／Agent 說明跨出口更新，包含 industry 自訂分類；須先確認站點文案需求並保留 timelineAt 分岔。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 192 筆。 |
| `industry/topics.json` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 91：讀者文案、topic blurb、標籤 displayTag 與 RSS／Agent 說明跨出口更新，包含 industry 自訂分類；須先確認站點文案需求並保留 timelineAt 分岔。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 141 筆。 |
| `package-lock.json` | 上游已有 fast-xml-parser 5.12.0，之後移除 motion 並新增英文站點 parser 依賴。 | npm 重鎖 Vite 8.3.7 與 css-what 8.1.0，移除 6.2.2、8.0.0。 保留現行鎖檔，四個 XML 解析套件原與上游 d342846 相同，後經 Dependabot #15 把 fast-xml-parser 升到 5.12.1 及連動套件（見 packages/backend/package.json 列）；motion 仍供現行介面使用。 | 不重複升級 XML 套件；動畫移除及英文站點尚未整合，不能只換鎖檔。 | 依 ROADMAP 的 G4／G10 觸發條件同步 manifest 與鎖檔，執行本機 npm ci 及完整 gate；等效才刪列。 本批末次變動見第 203 筆。 |
| `package.json` | bc57d79 已含本批更新。 | 以 npm overrides 統一 css-what 8.1.0（#36–38），兩條依賴鏈原生支援修補版後移除。 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 99：新增 ENGLISH=null 與 Babel parser，為英文版準備設定；尚未要求雙語站，需連同後續 104 檔路由與翻譯契約驗。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 98 筆。 |
| `packages/backend/src/admin/auth.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33, 38：preview 與 admin 都禁止共用快取，分開 devPrincipal，無管理頁時不承認舊管理員 session；依附灰頁授權新機制。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `packages/backend/src/admin/content.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 64, 72：stableJson 移到同步契約、canonicalIp、管理內容審計與退役模型計價修正；需同步契約及資料庫價目／來源回歸成套驗。 | 等 ROADMAP 的 G3, G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 20 筆。 |
| `packages/backend/src/admin/models.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 72：stableJson 移到同步契約、canonicalIp、管理內容審計與退役模型計價修正；需同步契約及資料庫價目／來源回歸成套驗。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `packages/backend/src/admin/preview.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 33, 38, 47：新增模組管理頁唯讀授權、後台 layout、同事實卡片召回；備份排除原始分析事件、測試自建 PG 輔助器僅 Linux，需分邊界驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `packages/backend/src/admin/sources.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50：移除信源 first_party 讀寫與欄位契約，改依 tier／owner 身分；需與 seed 及 0153 一起驗舊庫升級。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 153 筆。 |
| `packages/backend/src/config.ts` | 沒有 `baiduPushEndpoint`。 | 新增 `baiduPushEndpoint`（`BAIDU_PUSH_ENDPOINT`，預設為百度文件上的 http 位址，因此啟用時會被拒絕，直到明確設成 https）。 | 讓 https 端點可設定而不改程式；預設值不靜默送明文 token。 | 上游自行提供 https 端點設定時刪除此列。；本輪逐筆裁決 33, 43，延後批次 G3；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 160 筆。 |
| `packages/backend/src/content/cover.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `packages/backend/src/content/extract.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 168 筆。 |
| `packages/backend/src/content/materials.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 73, 78：集中微信 URL 識別、物料身分解析與公開 article list predicate；改 agent／items／v1 時須保留 timelineAt 及 Markdown 跳脫分岔。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 209 筆。 |
| `packages/backend/src/content/presentation.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42：0151 suppress_original、EditorialPolicy 及圖片審核、翻譯／事件清理與舊帳本遮蔽跨公開出口；需整套 publication 及回執測試，不能零散採用。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `packages/backend/src/content/provenance.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 72：stableJson 移到同步契約、canonicalIp、管理內容審計與退役模型計價修正；需同步契約及資料庫價目／來源回歸成套驗。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 109 筆。 |
| `packages/backend/src/content/sanitize.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 68：sanitizeBody 移除 section 下的 Related Stories 卡片，保留 Related work；須真實頁面及 RSS 媒體前後比較再採。 | 等 ROADMAP 的 G7 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 129 筆。 |
| `packages/backend/src/editorial/analyze.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42：0151 suppress_original、EditorialPolicy 及圖片審核、翻譯／事件清理與舊帳本遮蔽跨公開出口；需整套 publication 及回執測試，不能零散採用。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 207 筆。 |
| `packages/backend/src/editorial/input.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 50, 67：模型圖片輸入把任一邊小於等於 10px 的圖片補白到 11px，保留證據而不改讀者快取；依附 2184557 的完整圖片審核入口。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `packages/backend/src/editorial/translate.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12, 13, 42, 73, 86, 93, 94：把長文 Han 比例規則併回 isChineseText，統一翻譯與所有閱讀出口；需含英中日韓的真實語料及既有短字串回歸。 | 等 ROADMAP 的 G2, G6, G7, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `packages/backend/src/editorial/writing.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 48：抽 adminPageAccess、後台導覽微調、統一北京日期及 avatar 尺寸；跨前後端並依附模組後台，隨同批驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 149 筆。 |
| `packages/backend/src/events/digest.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 56, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 174 筆。 |
| `packages/backend/src/events/group.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 1, 2, 4, 5, 8, 9, 42, 47, 59, 73, 96：取消事實／事件標題硬截斷、統一空白、只在證據改動時 dirty digest；依附 EditorialPolicy 與事件重寫入口，需長標題及綜述失效回歸。 | 等 ROADMAP 的 G1, G3, G4, G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 158 筆。 |
| `packages/backend/src/events/hot.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 86：0184 用資料庫約束強制 suppress_original 只能 summary 且不 syndicate，簡化公開查詢並補 source tier；需 0151 及遮蔽全部出口一起驗。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 153 筆。 |
| `packages/backend/src/events/merge.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 1, 3, 7, 10, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G1, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `packages/backend/src/events/recall.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 47, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G3, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 158 筆。 |
| `packages/backend/src/jobs/content.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42：0151 suppress_original、EditorialPolicy 及圖片審核、翻譯／事件清理與舊帳本遮蔽跨公開出口；需整套 publication 及回執測試，不能零散採用。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 209 筆。 |
| `packages/backend/src/jobs/events.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 31：只補工作失敗不加跨小時重試、桶生命週期負責備份清理的註解；現行 fork 沒有該額外排程，無行為變更可採納。 | 依對應 reject 理由保留現行檔案；若產品需求或替代方案改變，重新評估，勿為刪列強套中間版本。 本批末次變動見第 158 筆。 |
| `packages/backend/src/jobs/queue.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12, 30：recordRun 的預算熔斷以 failureKind=budget 記 skipped、保留錯誤並重拋；需驗 DB 狀態及一般錯誤仍 failed。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 170 筆。 |
| `packages/backend/src/jobs/runs.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 12：以 host、PID、birth 辨識中斷工作；翻譯綁 revision、投遞放棄改 skipped、採集狀態交易化；Windows 無 processBirth 證據時不回收。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `packages/backend/src/lib/http-fetch.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 43, 66, 69：SocialData direct-first 只在首個連線逾時且 request 尚未開始時切代理；需驗 421 後失敗不重放付費請求及路由回歸。 | 等 ROADMAP 的 G5 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 199 筆。 |
| `packages/backend/src/lib/ids.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 72：stableJson 移到同步契約、canonicalIp、管理內容審計與退役模型計價修正；需同步契約及資料庫價目／來源回歸成套驗。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 35 筆。 |
| `packages/backend/src/lib/text.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 93, 94, 95：長文 Han 比例由 30% 改 10%，避免含大量產品英文名的中文被誤翻；必須與 8261fc2 及混語語料一起校驗。 | 等 ROADMAP 的 G6, G7 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 72 筆。 |
| `packages/backend/src/lib/url.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 25, 72, 78：集中微信 URL 識別、物料身分解析與公開 article list predicate；改 agent／items／v1 時須保留 timelineAt 及 Markdown 跳脫分岔。 | 等 ROADMAP 的 G3, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `packages/backend/src/media/imgproxy.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 57：圖片代理簽章移除 Accept 格式後綴，驗證僅剩已簽 mode／期限；需舊網址相容及竄改拒絕測試，不能只移植測試標題。 | 等 ROADMAP 的 G5 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 150 筆。 |
| `packages/backend/src/media/renditions.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 48：抽 adminPageAccess、後台導覽微調、統一北京日期及 avatar 尺寸；跨前後端並依附模組後台，隨同批驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `packages/backend/src/modules.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 19, 20, 33, 42, 47, 48, 51, 59：移除 motion、改 Presence 動畫，抽靜態 ETag 比對、啟用 noUnusedLocals 並刪過期插口；要連鎖檔與全站動畫一起驗。 | 等 ROADMAP 的 G2, G3, G4, G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 191 筆。 |
| `packages/backend/src/notify/agent.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 15, 33, 37：告警依 ADMIN 是否存在連到 runs 或 health，需連同無管理頁站點的登入與模組行為驗收。 | 等 ROADMAP 的 G2, G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `packages/backend/src/notify/deliver.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12：以 host、PID、birth 辨識中斷工作；翻譯綁 revision、投遞放棄改 skipped、採集狀態交易化；Windows 無 processBirth 證據時不回收。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 130 筆。 |
| `packages/backend/src/notify/feishu.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 15, 33, 52：私人告警經 hub 確認接管才消音、分開 privateNotice／privateOwner 狀態與恢復通知；需投遞去重、失敗及恢復測試。 | 等 ROADMAP 的 G2, G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 119 筆。 |
| `packages/backend/src/operations/alerts.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12, 20, 52, 59, 77, 88, 92：告警先收集 coverage 再濾被大故障涵蓋的 source failures，避免重複告警；需驗混合服務商故障、恢復與未涵蓋來源仍通報。 | 等 ROADMAP 的 G2, G3, G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 208 筆。 |
| `packages/backend/src/operations/backup.ts` | 2026-12-27 已採用上游的備份解壓驗證（`a6573db`）；其餘bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 31, 41, 47：新增模組管理頁唯讀授權、後台 layout、同事實卡片召回；備份排除原始分析事件、測試自建 PG 輔助器僅 Linux，需分邊界驗收。 | 等 ROADMAP 的 G3, G5 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 159 筆。 |
| `packages/backend/src/operations/baidu-push.ts` | 端點寫死 `http://data.zz.baidu.com/urls`；`reply.remain` 只驗 `typeof === "number"`；請求迴圈無次數與時間上限。 | 啟用時先 `secureEndpoint(config.baiduPushEndpoint)`，非 https 即拒絕；請求與回覆判讀改走 fork 新增的 `operations/baidu-push-guard.ts`（拒絕轉址、`remain` 必須是非負安全整數、單輪最多 50 次請求與 5 分鐘、空批次直接失敗）；持久化的舊 `remain` 同樣驗證，不合法則丟棄並以 1 筆重新探測。 | 負的或小數的 `remain` 會讓下一批為空而無限 POST，token 以明文 HTTP 的 query string 送出（Codex 覆核 F2／F1，2026-11-11；`tests/baidu-push-guard.standalone.test.ts`、`tests/baidu-push.test.ts`）。 | 上游改用 https 端點、驗證 `remain` 並限制單輪請求時刪除此列與 guard 檔；上游只改其一則保留本列，逐項對照。；本輪逐筆裁決 70, 71，延後批次 G9；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 139 筆。 |
| `packages/backend/src/operations/feedback.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 91：讀者文案、topic blurb、標籤 displayTag 與 RSS／Agent 說明跨出口更新，包含 industry 自訂分類；須先確認站點文案需求並保留 timelineAt 分岔。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 159 筆。 |
| `packages/backend/src/operations/grouping.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 158 筆。 |
| `packages/backend/src/operations/recover.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G2, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 109 筆。 |
| `packages/backend/src/operations/retention.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 32, 51：移除模組 agent 額外文字插口，回收超過一月且已送達的 hub 事件、保留未送達；需回收資料庫及出口回歸。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `packages/backend/src/providers/embeddings.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 1, 32：向量以 text_hash 共用、回執移除已另存的 data，新增並行索引 0140；需驗冷啟動、尺寸切換與同時購買只付一次。 | 等 ROADMAP 的 G1, G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `packages/backend/src/providers/llm.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42：0151 suppress_original、EditorialPolicy 及圖片審核、翻譯／事件清理與舊帳本遮蔽跨公開出口；需整套 publication 及回執測試，不能零散採用。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 179 筆。 |
| `packages/backend/src/providers/receipts.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 32, 42, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G2, G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 179 筆。 |
| `packages/backend/src/providers/socialdata.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 66, 69, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G5, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 173 筆。 |
| `packages/backend/src/publication/agent.ts` | `linkText` 只跳脫 `[`、`]`；`itemLines` 時間只輸出 `publishedAt`／`discoveredAt`。 | 連反斜線一起跳脫；`itemLines` 輸出站內時間（`timelineAt`），差距 ≥ 1 分鐘另列原文發布時間，`BRIEF_HINTS` 提示依站內時間過濾。 | 外部來源的標題結尾若是 `\`，會把收尾的 `]` 變成字面字元：標題 `x\](https://evil.example)` 在給 AI 的 Markdown 裡造出一個指向外部的連結（CodeQL #13；`tests/fork-security-fixes.standalone.test.ts`）；服務端以站內時間判斷視窗與排序，agent 文字若只印發布時間會使時間窗過濾誤刪條目（上游 #194 同類缺陷，見 docs/UPSTREAM.md #194 條目；回歸測試在 `tests/fork-security-fixes.standalone.test.ts`）。 | 上游的 `linkText` 也跳脫 `\` 且支援站內時間輸出時刪除此列。；本輪逐筆裁決 19, 51, 73, 78, 91，延後批次 G2, G3, G9；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 50 筆。 |
| `packages/backend/src/publication/detail.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70：事件可索引條件、文章事件連結、主題標籤與 phone 導覽一起調整；涉及 fork 的 Phone view transition 與 outline 分岔，需保留後驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 148 筆。 |
| `packages/backend/src/publication/feeds.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 78, 91：讀者文案、topic blurb、標籤 displayTag 與 RSS／Agent 說明跨出口更新，包含 industry 自訂分類；須先確認站點文案需求並保留 timelineAt 分岔。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 153 筆。 |
| `packages/backend/src/publication/followups.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 158 筆。 |
| `packages/backend/src/publication/groups.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 123 筆。 |
| `packages/backend/src/publication/hot.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 73, 86：0184 用資料庫約束強制 suppress_original 只能 summary 且不 syndicate，簡化公開查詢並補 source tier；需 0151 及遮蔽全部出口一起驗。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 107 筆。 |
| `packages/backend/src/publication/items.ts` | `ApiItemRow` 與 `API_ITEM_COLUMNS` 未選取 `timeline_at`。 | `ApiItemRow` 與 `API_ITEM_COLUMNS` 包含 `p.timeline_at`。 | 供 v1 items 公開讀取層產生帶有 `timelineAt` 的 payload（上游 #194 同類缺陷，見 docs/UPSTREAM.md #194 條目；回歸測試在 `tests/fork-security-fixes.standalone.test.ts`）。 | 上游公開讀取層包含 `timeline_at` 時刪除此列。；本輪逐筆裁決 42, 70, 71, 73, 78, 86，延後批次 G6, G9；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 172 筆。 |
| `packages/backend/src/publication/llms.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 51, 73, 91：讀者文案、topic blurb、標籤 displayTag 與 RSS／Agent 說明跨出口更新，包含 industry 自訂分類；須先確認站點文案需求並保留 timelineAt 分岔。 | 等 ROADMAP 的 G2, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 204 筆。 |
| `packages/backend/src/publication/pool.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70：事件可索引條件、文章事件連結、主題標籤與 phone 導覽一起調整；涉及 fork 的 Phone view transition 與 outline 分岔，需保留後驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 157 筆。 |
| `packages/backend/src/publication/publish.ts` | `V1ItemPayload` 與 `v1Payload` 僅含 `publishedAt` 與 `discoveredAt`。 | `V1ItemPayload` 與 `v1Payload` 新增可選 `timelineAt`，`syncLedger` 同步帶入 `timeline_at`。 | 讓公開契約與 agent 輸出能取得條目在站內時間軸上的時間（上游 #194 同類缺陷，見 docs/UPSTREAM.md #194 條目；回歸測試在 `tests/fork-security-fixes.standalone.test.ts`）。 | 上游在 `V1ItemPayload` 提供等價 `timelineAt` 時刪除此列。；本輪逐筆裁決 42, 50, 64, 65, 72, 78，延後批次 G3, G6, G9；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 171 筆。 |
| `packages/backend/src/publication/reports.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 59, 73, 86：0184 用資料庫約束強制 suppress_original 只能 summary 且不 syndicate，簡化公開查詢並補 source tier；需 0151 及遮蔽全部出口一起驗。 | 等 ROADMAP 的 G4, G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 172 筆。 |
| `packages/backend/src/publication/rules.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50：移除信源 first_party 讀寫與欄位契約，改依 tier／owner 身分；需與 seed 及 0153 一起驗舊庫升級。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 148 筆。 |
| `packages/backend/src/publication/scope.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 78：集中微信 URL 識別、物料身分解析與公開 article list predicate；改 agent／items／v1 時須保留 timelineAt 及 Markdown 跳脫分岔。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 158 筆。 |
| `packages/backend/src/publication/sitemap.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 71, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 141 筆。 |
| `packages/backend/src/publication/stories.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 1, 42, 73, 86：0184 用資料庫約束強制 suppress_original 只能 summary 且不 syndicate，簡化公開查詢並補 source tier；需 0151 及遮蔽全部出口一起驗。 | 等 ROADMAP 的 G1, G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 172 筆。 |
| `packages/backend/src/publication/story-evidence.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `packages/backend/src/publication/story-text.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `packages/backend/src/publication/timeline.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 142 筆。 |
| `packages/backend/src/publication/topics.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `packages/backend/src/publication/v1.ts` | `rowToV1` 轉換未傳遞 `timeline_at`。 | `rowToV1` 將 `row.timeline_at` 傳入 `v1Payload` 的 `timelineAt`。 | 使 v1 API 與 agent 讀取層的項目資料帶有站內時間（上游 #194 同類缺陷，見 docs/UPSTREAM.md #194 條目；回歸測試在 `tests/fork-security-fixes.standalone.test.ts`）。 | 上游 `rowToV1` 傳入等價欄位時刪除此列。；本輪逐筆裁決 42, 78，延後批次 G6, G9；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 75 筆。 |
| `packages/backend/src/reports/compose.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 56, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `packages/backend/src/reports/correct.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 76：分類改正清來源欄導讀但保留目標欄原本有效導讀；需資料庫回歸確認日／週／月報及 fork 現行欄位契約。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 122 筆。 |
| `packages/backend/src/reports/edition.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 192 筆。 |
| `packages/backend/src/sources/account.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `packages/backend/src/sources/collect.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12, 50, 73, 78：集中微信 URL 識別、物料身分解析與公開 article list predicate；改 agent／items／v1 時須保留 timelineAt 及 Markdown 跳脫分岔。 | 等 ROADMAP 的 G2, G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 184 筆。 |
| `packages/backend/src/sources/config-keys.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 64, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 189 筆。 |
| `packages/backend/src/sources/icons.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 109 筆。 |
| `packages/backend/src/sources/rss.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 61：RSS／Atom 的媒體從清理後 HTML 抽取，排除輪播促銷圖片；需公開真實訂閱樣本前後對照，保留 enclosure 與正常媒體。 | 等 ROADMAP 的 G7 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 75 筆。 |
| `packages/backend/src/sources/types.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50：移除信源 first_party 讀寫與欄位契約，改依 tier／owner 身分；需與 seed 及 0153 一起驗舊庫升級。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 153 筆。 |
| `packages/backend/src/sources/web-list.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 189 筆。 |
| `packages/backend/src/sources/x-renames.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 147 筆。 |
| `packages/backend/src/sources/x.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 159 筆。 |
| `packages/contracts/src/admin.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 50, 55, 64, 72：stableJson 移到同步契約、canonicalIp、管理內容審計與退役模型計價修正；需同步契約及資料庫價目／來源回歸成套驗。 | 等 ROADMAP 的 G3, G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `packages/contracts/src/english.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 25 筆。 |
| `packages/contracts/src/http-policy.ts` | prefix 轉址以 `location.replace("*", 路徑尾段)` 組新位址。 | 改用 `replaceAll("*", () => 路徑尾段)`。 | 字串形式的替換值會解讀 `$&`、`` $` ``、`$'`：``/sources/a$`b`` 轉成 `/admin/sources/a/admin/sourcesb`（CodeQL #15；`tests/fork-security-fixes.standalone.test.ts`）。 | 上游以函式或等價方式把路徑當資料替換時刪除此列。；本輪逐筆裁決 38，延後批次 G3；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 141 筆。 |
| `packages/contracts/src/i18n.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 187 筆。 |
| `packages/contracts/src/modules.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33, 47, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G3, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 25 筆。 |
| `packages/contracts/src/site-config.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 5 筆。 |
| `packages/contracts/src/site.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 71, 73, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 142 筆。 |
| `packages/contracts/src/sync.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 20, 25, 72：stableJson 移到同步契約、canonicalIp、管理內容審計與退役模型計價修正；需同步契約及資料庫價目／來源回歸成套驗。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 49 筆。 |
| `packages/contracts/src/taxonomy.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 91, 102, 103：修英文版側欄／TabBar、分欄與 sectionLabelIn 優先穩定 key；沒有 59c3d52 的雙語介面不可單獨套用。 | 等 ROADMAP 的 G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `packages/contracts/src/time.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 158 筆。 |
| `scripts/eval-extract.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 49, 53, 72, 80：抽取評測只把公開列表頁誤當文章計為問題，避免期望標題影響判準；與 148d227 的樣本工具一起驗。 | 等 ROADMAP 的 G3, G7, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `scripts/eval-selection.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 72：stableJson 移到同步契約、canonicalIp、管理內容審計與退役模型計價修正；需同步契約及資料庫價目／來源回歸成套驗。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 149 筆。 |
| `scripts/eval-story-digests-core.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `scripts/mcp-check.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `scripts/seed.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 54：seed 停止寫 sources.first_party；現行 fork 的來源規則及資料表仍有該欄，須與 909d8cb、0153 一起更換。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `site/public/openapi-v1.json` | `Item` schema 僅定義 `publishedAt` 與 `discoveredAt`。 | `Item` schema 的 properties 新增可選 `timelineAt`（`format: date-time`）。 | 對齊 v1 API 公開契約擴充的 `timelineAt` 欄位（上游 #194 同類缺陷，見 docs/UPSTREAM.md #194 條目；回歸測試在 `tests/fork-security-fixes.standalone.test.ts`）。 | 上游 OpenAPI 包含等價定義時刪除此列。 |
| `site/site.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 99：新增 ENGLISH=null 與 Babel parser，為英文版準備設定；尚未要求雙語站，需連同後續 104 檔路由與翻譯契約驗。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 161 筆。 |
| `tests/admin-corrections.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33, 72, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G3, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `tests/admin-ops.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 153 筆。 |
| `tests/agent-wake.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 15, 33, 37, 51, 82：設計字級、pagePathname 的 document／data 同義、phone/sidebar 導覽集中及架構檢查共 79 檔；需多配置與 WebKit 回歸。 | 等 ROADMAP 的 G2, G3, G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `tests/alerts.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 77, 88, 92：告警先收集 coverage 再濾被大故障涵蓋的 source failures，避免重複告警；需驗混合服務商故障、恢復與未涵蓋來源仍通報。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 208 筆。 |
| `tests/analyze-kill.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 53, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 158 筆。 |
| `tests/analyze.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 53, 60, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 207 筆。 |
| `tests/api-error-logging.standalone.test.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 49, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G7, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/architecture.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 20, 25, 33, 35, 47, 48, 59, 78, 81, 82, 83, 84, 85, 89, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G3, G4, G8, G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 170 筆。 |
| `tests/article-cover.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 34 筆。 |
| `tests/backup-multipart.standalone.test.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 49：新增公開網頁離線抽取比對腳本及三個 standalone 測試改名；待建立公開語料重播流程再採，避免只搬入口而無樣本證據。 | 等 ROADMAP 的 G7 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/backup.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 47, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G3, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 147 筆。 |
| `tests/baidu-push.test.ts` | 模擬 `http://` 端點。 | 夾具改設 https 端點，並加三個測試：拒絕明文端點、負／小數 `remain` 一次請求後失敗、儲存的非法 `remain` 被丟棄。 | 對應 `baidu-push.ts` 的 fork 修正（需要資料庫，本機沒有 PostgreSQL 時只由 CI／有庫環境執行）。 | 同 `baidu-push.ts` 列，一併處理。；本輪逐筆裁決 70, 71，延後批次 G9；依對應觸發條件整合，原 fork 防線仍保留。 本批末次變動見第 139 筆。 |
| `tests/category-corrections.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 58, 73, 76, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G6, G8, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/collection-detail-budget.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12：以 host、PID、birth 辨識中斷工作；翻譯綁 revision、投遞放棄改 skipped、採集狀態交易化；Windows 無 processBirth 證據時不回收。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `tests/collection.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12, 53：合併採集、分析、回饋與翻譯測試，保留 SIGTERM 子程序案例，抽取腳本逐頁記例外；測試搬移依附尚未採納的產品功能。 | 等 ROADMAP 的 G2, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/content-freshness.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 82：設計字級、pagePathname 的 document／data 同義、phone/sidebar 導覽集中及架構檢查共 79 檔；需多配置與 WebKit 回歸。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/content-publication.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50, 56, 58, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 174 筆。 |
| `tests/databases.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 47：新增模組管理頁唯讀授權、後台 layout、同事實卡片召回；備份排除原始分析事件、測試自建 PG 輔助器僅 Linux，需分邊界驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 114 筆。 |
| `tests/default-model.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/deliveries.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 131 筆。 |
| `tests/delivery-resolution.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12：以 host、PID、birth 辨識中斷工作；翻譯綁 revision、投遞放棄改 skipped、採集狀態交易化；Windows 無 processBirth 證據時不回收。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `tests/discovery-focus.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 71：事件主頁取代多來源文章作索引、Google News 與 topic archive SEO／推送更新；Baidu 路徑需保留 fork HTTPS 及次數上限防線。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `tests/discovery-updates.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 71：事件主頁取代多來源文章作索引、Google News 與 topic archive SEO／推送更新；Baidu 路徑需保留 fork HTTPS 及次數上限防線。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 113 筆。 |
| `tests/egress-routing.standalone.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 69：SocialData direct-first 只在首個連線逾時且 request 尚未開始時切代理；需驗 421 後失敗不重放付費請求及路由回歸。 | 等 ROADMAP 的 G5 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/embedding-dimensions.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 1：#375：合併與重新發布改成同一交易，遞迴解析長合併鏈，向量查詢改 ANY 陣列；需驗證回滾、長鏈及 65536 筆召回。 | 等 ROADMAP 的 G1 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `tests/embedding-response.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 32, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G2, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `tests/embedding-storage.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 32：向量以 text_hash 共用、回執移除已另存的 data，新增並行索引 0140；需驗冷啟動、尺寸切換與同時購買只付一次。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `tests/error-logging.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33：移除飛書登入、改密碼唯一登入並擴充 previewPrincipal；會改授權與舊會話語義，不能與刪欄遷移拆開部署。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/events.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 1, 50, 73, 79, 83, 96：取消事實／事件標題硬截斷、統一空白、只在證據改動時 dirty digest；依附 EditorialPolicy 與事件重寫入口，需長標題及綜述失效回歸。 | 等 ROADMAP 的 G1, G6, G8, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 158 筆。 |
| `tests/extraction-consistency.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 209 筆。 |
| `tests/feedback.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 53, 73, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `tests/font-size.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 82, 85, 89：繼續刪除字級／斷言 debt 及改 cache、private route 測試，應與新架構規則和前端版型一起驗。 | 等 ROADMAP 的 G4, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 24 筆。 |
| `tests/grouping-reliability.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `tests/hot.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 60, 73, 86：0184 用資料庫約束強制 suppress_original 只能 summary 且不 syndicate，簡化公開查詢並補 source tier；需 0151 及遮蔽全部出口一起驗。 | 等 ROADMAP 的 G6, G8, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 146 筆。 |
| `tests/http-redirects.standalone.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G6, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/industry-english.standalone.test.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/invalid-dates.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50：移除信源 first_party 讀寫與欄位契約，改依 tier／owner 身分；需與 seed 及 0153 一起驗舊庫升級。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/lesson-checks.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 82, 85, 89：繼續刪除字級／斷言 debt 及改 cache、private route 測試，應與新架構規則和前端版型一起驗。 | 等 ROADMAP 的 G4, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/local-postgres.py` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 47：新增模組管理頁唯讀授權、後台 layout、同事實卡片召回；備份排除原始分析事件、測試自建 PG 輔助器僅 Linux，需分邊界驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/materials.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 49 筆。 |
| `tests/media-performance.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 57, 67, 83, 87：只改媒體 HTTP 測試名稱以反映 eff4ce9 不再依 Accept 分流，依附簽章遷移而非獨立缺陷。 | 等 ROADMAP 的 G5, G6, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 199 筆。 |
| `tests/mentions.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 58：0162–0165 刪 stories.latest、story_digests.latest、reports.model／origin 並修測試；需先確認現行讀寫全部移除及升級資料一致。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/model-failover.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 75, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 173 筆。 |
| `tests/news-value.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 47, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G3, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `tests/owner-alerts.standalone.test.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 49：新增公開網頁離線抽取比對腳本及三個 standalone 測試改名；待建立公開語料重播流程再採，避免只搬入口而無樣本證據。 | 等 ROADMAP 的 G7 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/page-links.standalone.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70：事件可索引條件、文章事件連結、主題標籤與 phone 導覽一起調整；涉及 fork 的 Phone view transition 與 outline 分岔，需保留後驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 12 筆。 |
| `tests/page-markdown.standalone.test.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 19, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G3, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 26 筆。 |
| `tests/page-metadata.standalone.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 70, 71, 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G9, G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `tests/poll.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/preview.standalone.test.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 33, 47：新增模組管理頁唯讀授權、後台 layout、同事實卡片召回；備份排除原始分析事件、測試自建 PG 輔助器僅 Linux，需分邊界驗收。 | 等 ROADMAP 的 G3 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `tests/private-routes.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 33, 38, 89：繼續刪除字級／斷言 debt 及改 cache、private route 測試，應與新架構規則和前端版型一起驗。 | 等 ROADMAP 的 G3, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `tests/processing-recovery.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/provenance.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50, 72, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G3, G6, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 75 筆。 |
| `tests/public-cache.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 58：0162–0165 刪 stories.latest、story_digests.latest、reports.model／origin 並修測試；需先確認現行讀寫全部移除及升級資料一致。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 9 筆。 |
| `tests/publication-date-correction.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/publication.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 42, 58, 73, 78, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G6, G8, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 139 筆。 |
| `tests/publisher-discovery.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50：移除信源 first_party 讀寫與欄位契約，改依 tier／owner 身分；需與 seed 及 0153 一起驗舊庫升級。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/queue-recovery.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12, 30, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G2, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/reading.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50：移除信源 first_party 讀寫與欄位契約，改依 tier／owner 身分；需與 seed 及 0153 一起驗舊庫升級。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/readpath-performance.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 58, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G6, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 172 筆。 |
| `tests/receipts.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 179 筆。 |
| `tests/related-evidence.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `tests/report-candidates.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 64, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G6, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 122 筆。 |
| `tests/report-ordinals.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 58, 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G6, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `tests/report-outlets.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 51, 58：0162–0165 刪 stories.latest、story_digests.latest、reports.model／origin 並修測試；需先確認現行讀寫全部移除及升級資料一致。 | 等 ROADMAP 的 G2, G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `tests/reports.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50, 58：0162–0165 刪 stories.latest、story_digests.latest、reports.model／origin 並修測試；需先確認現行讀寫全部移除及升級資料一致。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 122 筆。 |
| `tests/rss-conditional.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12：以 host、PID、birth 辨識中斷工作；翻譯綁 revision、投遞放棄改 skipped、採集狀態交易化；Windows 無 processBirth 證據時不回收。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 153 筆。 |
| `tests/search-sharing.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/seats.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50：移除信源 first_party 讀寫與欄位契約，改依 tier／owner 身分；需與 seed 及 0153 一起驗舊庫升級。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 123 筆。 |
| `tests/selected-card.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/selected-news-gate.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/share-image-warm.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `tests/signals.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 1, 2, 5, 6, 8, 9, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G1, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 153 筆。 |
| `tests/source-checks.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 89：繼續刪除字級／斷言 debt 及改 cache、private route 測試，應與新架構規則和前端版型一起驗。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `tests/source-dates.standalone.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 60, 62：網頁 manifest 移除 motion，另測歸組可見 6000 字以後證據；前者依附動畫移除，後者依附歸組文字更新，不單套 manifest。 | 等 ROADMAP 的 G4, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `tests/source-uses.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 60：整併多個產品測試到既有功能檔，新增本機字型備份行為案例；搬移前須先完成相關產品更新並核對測試數與行為覆蓋。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 184 筆。 |
| `tests/sources.standalone.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 60, 61, 68, 100, 101：修正新診斷在 null／純量層呼叫 Object.keys 的錯誤；先在 16c433f 版本重現 null 包體 TypeError，再套修正通過。 | 等 ROADMAP 的 G7, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 149 筆。 |
| `tests/story-digest-eval.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50：移除信源 first_party 讀寫與欄位契約，改依 tier／owner 身分；需與 seed 及 0153 一起驗舊庫升級。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `tests/test-clock.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 81, 82, 83, 85, 89：繼續刪除字級／斷言 debt 及改 cache、private route 測試，應與新架構規則和前端版型一起驗。 | 等 ROADMAP 的 G4, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 50 筆。 |
| `tests/text.standalone.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 91, 94, 95：長文 Han 比例由 30% 改 10%，避免含大量產品英文名的中文被誤翻；必須與 8261fc2 及混語語料一起校驗。 | 等 ROADMAP 的 G7, G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 72 筆。 |
| `tests/timeline-day-counts.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 123 筆。 |
| `tests/timeline-group-scope.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 73：0170–0174 新增報告期號、綜述版本、自動釋放與 feedback surface；報告穩定 section key、UI 與通知共 69 檔，需新舊庫及所有報告出口驗收。 | 等 ROADMAP 的 G9 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/topic-seo.standalone.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 102：104 檔加 /en 文案、連結、SEO、industry English 與 taxonomy 語言契約；需英文內容需求確認、導覽及全出口語言測試，保留 fork 導覽補丁。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 |
| `tests/topics.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 50：移除信源 first_party 讀寫與欄位契約，改依 tier／owner 身分；需與 seed 及 0153 一起驗舊庫升級。 | 等 ROADMAP 的 G6 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 128 筆。 |
| `tests/translate.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12, 13, 53, 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G2, G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 155 筆。 |
| `tests/watchdog.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 109 筆。 |
| `tests/web-text.ts` | bc57d79 新增此檔。 | 尚未加入此新增檔案（延後），不是已整合後刪除。 | 逐筆裁決 102, 103：修英文版側欄／TabBar、分欄與 sectionLabelIn 優先穩定 key；沒有 59c3d52 的雙語介面不可單獨套用。 | 等 ROADMAP 的 G10 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 160 筆。 |
| `tests/withdrawn-recall.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 83：44 檔測試改為可觀察行為及 pollFor，包含 fork 加強的 navigation／outline；需確認沒有削弱 router／DOM 與捲動防線再整合。 | 等 ROADMAP 的 G8 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 137 筆。 |
| `tests/x-shards.test.ts` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 12：以 host、PID、birth 辨識中斷工作；翻譯綁 revision、投遞放棄改 skipped、採集狀態交易化；Windows 無 processBirth 證據時不回收。 | 等 ROADMAP 的 G2 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 146 筆。 |
| `tsconfig.base.json` | bc57d79 已含本批更新。 | 維持既有 fork 版本，未整合此批差異。 | 逐筆裁決 59：移除 motion、改 Presence 動畫，抽靜態 ETag 比對、啟用 noUnusedLocals 並刪過期插口；要連鎖檔與全站動畫一起驗。 | 等 ROADMAP 的 G4 觸發條件成立，再以 7140b6f 為整合底核對此檔全部相依；測試通過且與上游等效才刪列。 本批末次變動見第 18 筆。 |
| `tests/outbound-protocol.standalone.test.ts` | HTTPS 代理夾具使用 127.0.0.1 作 TLS ServerName，Node.js 26 會拒絕 IP SNI。 | 代理使用憑證已有的 outbound.invalid，僅將連線 host 映到本機；SNI、憑證、HTTP/1.1 斷言不變。 | 本輪 A1 的協定回歸在新舊產品皆失敗，原因為 ERR_INVALID_ARG_VALUE；修正本機夾具後 5/5 通過，未停用憑證驗證。 | 上游採用等價的本機 DNS 名稱夾具且通過 Node.js 26 的 secure-proxy 回歸時刪列。 |
| `Dockerfile` | 上游第 164 筆（bac8245）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/api/src/http/english-demand.ts` | 上游第 144 筆（c106491）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/api/src/http/l0-snapshots.ts` | 上游第 174 筆（74d5d6d）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `apps/api/src/http/origin-cache.ts` | 上游第 165 筆（f1f8f7f）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/api/src/http/web.ts` | 上游第 200 筆（785c432）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/api/src/media-main.ts` | 上游第 139 筆（cf1609c）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/api/src/routes/feeds.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/api/src/routes/ingest.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/api/src/routes/media.ts` | 上游第 155 筆（8a8a5a6）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/api/src/routes/site.ts` | 上游第 171 筆（8c9cc63）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/api/src/routes/v1.ts` | 上游第 104 筆（8900354）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/components/BrandMark.tsx` | 上游第 57 筆（5cdd967）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/components/icons.tsx` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/app/components/shell/BackLink.tsx` | 上游第 50 筆（91a1f49）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/app/components/shell/EnglishHint.tsx` | 上游第 139 筆（cf1609c）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/app/components/shell/LanguageSwitch.tsx` | 上游第 30 筆（5a59b8e）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/components/shell/PullToRefresh.tsx` | 上游第 30 筆（5a59b8e）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/components/ui/FilterSearch.tsx` | 上游第 50 筆（91a1f49）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/app/components/ui/Picture.tsx` | 上游第 204 筆（842f1ef）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/components/ui/TopicLinks.tsx` | 上游第 38 筆（56fcd19）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/entry.server.tsx` | 上游第 185 筆（54fab74）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/features/about/SignalRiver.canvas.ts` | 上游第 162 筆（5f929f3）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/features/changelog/text.tsx` | 上游第 37 筆（64c7b42）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/features/item/ItemChrome.tsx` | 上游第 92 筆（b86cd84）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/features/item/page.server.ts` | 上游第 144 筆（c106491）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/features/item/ssr-body.ts` | 上游第 139 筆（cf1609c）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/app/features/report/Halftone.canvas.ts` | 上游第 162 筆（5f929f3）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/features/report/IssueDots.canvas.ts` | 上游第 162 筆（5f929f3）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/lib/browser-storage.ts` | 上游第 49 筆（6d6350c）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/lib/canvas.ts` | 上游第 50 筆（91a1f49）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/app/lib/changelog-version.server.ts` | 上游第 108 筆（b1a64a8）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/app/lib/clipboard.ts` | 上游第 28 筆（c7c2531）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/lib/disclosure.ts` | 上游第 30 筆（5a59b8e）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/lib/errors.server.ts` | 上游第 185 筆（54fab74）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/lib/hydration.ts` | 上游第 204 筆（842f1ef）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/lib/lazy-canvas.ts` | 上游第 162 筆（5f929f3）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/lib/media-query.ts` | 上游第 206 筆（4d50103）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/lib/render-recovery.ts` | 上游第 110 筆（2a3fd61）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/app/lib/restore.ts` | 上游第 190 筆（401fe63）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `apps/web/app/lib/session-cache.ts` | 上游第 49 筆（6d6350c）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/lib/stream-compat.ts` | 上游第 202 筆（58bc37f）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/routes/stories.tsx` | 上游第 141 筆（dbc3681）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/app/site-modules.ts` | 上游第 195 筆（bc7ef55）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/tests/cache-serving.test.ts` | 上游第 174 筆（74d5d6d）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `apps/web/tests/english-hint.test.ts` | 上游第 120 筆（fe1e162）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/tests/image-fallback.test.ts` | 上游第 204 筆（842f1ef）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/tests/item-copy.test.ts` | 上游第 28 筆（c7c2531）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/tests/motion.test.ts` | 上游第 186 筆（5451b31）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/tests/page-width.test.ts` | 上游第 205 筆（d92458f）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/tests/report-discovery.test.ts` | 上游第 18 筆（1dc5340）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/tests/report-ordinals.test.ts` | 上游第 162 筆（5f929f3）。 | 保留 fork 實作。另驗日報月曆圓點的跨年標籤。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/tests/restore.test.ts` | 上游第 190 筆（401fe63）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `apps/web/tests/ssr-cache.test.ts` | 上游第 163 筆（ff55989）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/tests/timeline-developments.test.ts` | 上游第 128 筆（4e185fb）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/web/tests/timeline-unread.test.ts` | 上游第 102 筆（16b55cd）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/tests/web-server.ts` | 上游第 163 筆（ff55989）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `apps/web/tsconfig.json` | 上游第 195 筆（bc7ef55）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `apps/worker/src/schedules.ts` | 上游第 158 筆（da3fb0e）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0185_english_copy.sql` | 上游第 1 筆（5a245e1）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `database/migrations/0186_publications_search_title.sql` | 上游第 12 筆（436a70f）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `database/migrations/0187_publications_search_summary.sql` | 上游第 12 筆（436a70f）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `database/migrations/0188_english_search.sql` | 上游第 12 筆（436a70f）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `database/migrations/0189_story_signals_article_idx.sql` | 上游第 15 筆（0fd505a）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0190_reports_daily_items_idx.sql` | 上游第 16 筆（2184634）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0191_english_copy_names_idx.sql` | 上游第 22 筆（fbf3957）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0192_fetch_runs_running.sql` | 上游第 23 筆（6cafe77）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0193_job_runs_running.sql` | 上游第 23 筆（6cafe77）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0194_receipts_autovacuum.sql` | 上游第 74 筆（75b6897）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0195_publications_searchable_updated_idx.sql` | 上游第 75 筆（79f3a9e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0196_publications_blocked_idx.sql` | 上游第 75 筆（79f3a9e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0197_english_copy_updated_idx.sql` | 上游第 75 筆（79f3a9e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0198_publications_updated_idx.sql` | 上游第 76 筆（af060f2）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0199_articles_autovacuum.sql` | 上游第 101 筆（dc395fe）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0200_receipt_attempts_autovacuum.sql` | 上游第 101 筆（dc395fe）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0206_articles_source_published_ok_idx.sql` | 上游第 111 筆（d3b3ed9）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0207_grouping_decisions_signal_unmatched_idx.sql` | 上游第 111 筆（d3b3ed9）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0208_analyses_article_revision_id_idx.sql` | 上游第 111 筆（d3b3ed9）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0209_receipt_attempts_origin_started_idx.sql` | 上游第 111 筆（d3b3ed9）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0211_audit_log_created_action_idx.sql` | 上游第 111 筆（d3b3ed9）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0213_feedback_surface_status_idx.sql` | 上游第 111 筆（d3b3ed9）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0224_reports_items_idx.sql` | 上游第 111 筆（d3b3ed9）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0225_articles_skipped_discovered_idx.sql` | 上游第 111 筆（d3b3ed9）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0226_drop_pool_search_direct_trgm_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0227_drop_pool_search_body_trgm_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0228_drop_publications_search_trgm_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0229_drop_english_copy_search_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0230_drop_publications_search_title_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0231_drop_publications_search_summary_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0232_drop_publications_searchable_updated_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0233_publications_pool_timeline_cover_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0234_publications_pool_published_cover_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0235_publications_pool_category_cover_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0236_publications_pool_channel_cover_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0237_drop_publications_pool_timeline_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0238_drop_publications_pool_published_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0239_drop_publications_pool_category_timeline_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0240_drop_publications_pool_channel_timeline_idx.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0254_publications_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0255_analyses_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0256_stories_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0257_hot_rankings_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0258_job_runs_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0259_pool_search_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0260_sources_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0261_grouping_overrides_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0262_settings_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0263_discovery_push_state.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0264_discovery_push_state_storage_tuning.sql` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0266_article_discoveries_source_discovered_idx.sql` | 上游第 133 筆（9487c34）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0275_embeddings_vec_i8.sql` | 上游第 137 筆（03a3bba）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0281_media_revocations.sql` | 上游第 139 筆（cf1609c）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0282_media_revocations_expires_idx.sql` | 上游第 139 筆（cf1609c）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `database/migrations/0285_publications_stripped_images.sql` | 上游第 148 筆（1ca1e92）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0286_media_displays.sql` | 上游第 152 筆（4b38469）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0287_media_displays_article_idx.sql` | 上游第 152 筆（4b38469）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0288_drop_reports_daily_items_idx.sql` | 上游第 153 筆（cd233e7）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0294_drop_publications_eligible_updated_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0295_drop_publications_pool_category_cover_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0296_drop_publications_pool_channel_cover_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0297_drop_publications_pool_published_cover_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0298_drop_publications_selected_timeline_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0299_drop_publications_selected_published_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0300_drop_publications_selected_release_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0301_drop_publications_selected_ready_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0302_drop_publications_selected_source_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `database/migrations/0303_drop_publications_story_idx.sql` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `deploy/Caddyfile` | 上游第 181 筆（c2a92eb）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `docker-compose.yml` | 上游第 164 筆（bac8245）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `docs/architecture.md` | 上游第 161 筆（721fba8）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `docs/customize.md` | 上游第 154 筆（5effb33）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `docs/grouping.md` | 上游第 138 筆（2c678fa）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `docs/selection.md` | 上游第 138 筆（2c678fa）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `industry/prompts/group-gray.md` | 上游第 137 筆（03a3bba）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `industry/prompts/group-signal.md` | 上游第 137 筆（03a3bba）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `industry/prompts/prefilter.md` | 上游第 149 筆（35ba3a2）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `industry/prompts/rules-structure.md` | 上游第 149 筆（35ba3a2）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `industry/prompts/selection-value.md` | 上游第 137 筆（03a3bba）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `industry/prompts/structure-summarize.md` | 上游第 149 筆（35ba3a2）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `industry/prompts/structure.md` | 上游第 149 筆（35ba3a2）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `industry/prompts/translate-copy-en.md` | 上游第 4 筆（a5b7123）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `packages/backend/src/admin/feedback.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/admin/runs.ts` | 上游第 158 筆（da3fb0e）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/admin/settings.ts` | 上游第 153 筆（cd233e7）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/content/posts.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/content/readable.ts` | 上游第 159 筆（0b10a0b）。 | 未引入。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/content/web-page.ts` | 上游第 168 筆（9c15365）。 | 未引入。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/db.ts` | 上游第 113 筆（47cbc38）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/editorial/english.ts` | 上游第 153 筆（cd233e7）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/editorial/models.ts` | 上游第 149 筆（35ba3a2）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/editorial/policy.ts` | 上游第 155 筆（8a8a5a6）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/events/copy.ts` | 上游第 148 筆（1ca1e92）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/events/corrections.ts` | 上游第 137 筆（03a3bba）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/events/graph.ts` | 上游第 140 筆（3c94e20）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/events/identity.ts` | 上游第 49 筆（6d6350c）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `packages/backend/src/events/index.ts` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/events/relate.ts` | 上游第 137 筆（03a3bba）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/events/related.ts` | 上游第 137 筆（03a3bba）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/events/selection-value.ts` | 上游第 137 筆（03a3bba）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/events/signals.ts` | 上游第 152 筆（4b38469）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/events/signature.ts` | 上游第 140 筆（3c94e20）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/ingest/items.ts` | 上游第 49 筆（6d6350c）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `packages/backend/src/jobs/media.ts` | 上游第 146 筆（6d184a3）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/jobs/notify.ts` | 上游第 155 筆（8a8a5a6）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/jobs/scheduler.ts` | 上游第 165 筆（f1f8f7f）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/jobs/sources.ts` | 上游第 166 筆（ea64424）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/lib/alerts.ts` | 上游第 50 筆（91a1f49）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/lib/cache-notify.ts` | 上游第 174 筆（74d5d6d）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/lib/cache.ts` | 上游第 107 筆（75e0639）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/lib/circuit.ts` | 上游第 159 筆（0b10a0b）。 | 未引入。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/lib/egress-proxy.ts` | 上游第 109 筆（ccd6b87）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/lib/image-url.ts` | 上游第 175 筆（7cfd17b）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/lib/log-error.ts` | 上游第 110 筆（2a3fd61）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/media/images.ts` | 上游第 199 筆（b8563eb）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/media/og.ts` | 上游第 155 筆（8a8a5a6）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/media/poster.ts` | 上游第 155 筆（8a8a5a6）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/media/revocations.ts` | 上游第 155 筆（8a8a5a6）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/media/similarity.ts` | 上游第 109 筆（ccd6b87）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/media/upstream.ts` | 上游第 159 筆（0b10a0b）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/notify/reports.ts` | 上游第 131 筆（17bc9f0）。 | 未引入。 | 通知組尚未整合。 | 保留現行投遞行為。啟用新目的地前先以本機假服務驗證去重、限流及重試。 |
| `packages/backend/src/notify/selected-content.ts` | 上游第 177 筆（e6df5b0）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/notify/selected.ts` | 上游第 128 筆（4e185fb）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `packages/backend/src/operations/discovery-push-state.ts` | 上游第 113 筆（47cbc38）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/operations/heartbeat.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/operations/indexnow.ts` | 上游第 113 筆（47cbc38）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/operations/watch.ts` | 上游第 109 筆（ccd6b87）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/providers/circuit.ts` | 上游第 159 筆（0b10a0b）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/providers/jina.ts` | 上游第 109 筆（ccd6b87）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/providers/prices.ts` | 上游第 50 筆（91a1f49）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/publication/availability.ts` | 上游第 35 筆（6d3c06f）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `packages/backend/src/publication/english.ts` | 上游第 153 筆（cd233e7）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/publication/links.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/publication/mentions.ts` | 上游第 141 筆（dbc3681）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `packages/backend/src/publication/og.ts` | 上游第 155 筆（8a8a5a6）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/publication/search-index.ts` | 上游第 172 筆（3a113c4）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/site/contact.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/backend/src/sources/dates.ts` | 上游第 55 筆（646f402）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/sources/health.ts` | 上游第 153 筆（cd233e7）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/sources/json-list.ts` | 上游第 189 筆（5929a22）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/backend/src/sources/listing-fetch.ts` | 上游第 109 筆（ccd6b87）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/backend/src/sources/uses.ts` | 上游第 133 筆（9487c34）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/contracts/src/grouping.ts` | 上游第 137 筆（03a3bba）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/contracts/src/http-cache.ts` | 上游第 174 筆（74d5d6d）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `packages/contracts/src/mentions.ts` | 上游第 196 筆（b62184c）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `packages/contracts/src/reader-pages.ts` | 上游第 159 筆（0b10a0b）。 | 未引入。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `packages/contracts/src/reports.ts` | 上游第 139 筆（cf1609c）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `packages/contracts/src/response-cache.ts` | 上游第 145 筆（64de363）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `scripts/check-migrations.ts` | 上游第 170 筆（29d2a6c）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `scripts/eval-relations.ts` | 上游第 137 筆（03a3bba）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `scripts/eval-selection-core.ts` | 上游第 149 筆（35ba3a2）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `scripts/init-env.ts` | 上游第 161 筆（721fba8）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `scripts/migrate.ts` | 上游第 113 筆（47cbc38）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `scripts/migration-safety.ts` | 上游第 170 筆（29d2a6c）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `scripts/smoke.ts` | 上游第 161 筆（721fba8）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `site/models.ts` | 上游第 138 筆（2c678fa）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/analysis-steps.ts` | 上游第 149 筆（35ba3a2）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/arch-guards.ts` | 上游第 170 筆（29d2a6c）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/cache-serving.standalone.test.ts` | 上游第 163 筆（ff55989）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/clustering-invariants.standalone.test.ts` | 上游第 140 筆（3c94e20）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/daily-report-alerts.test.ts` | 上游第 122 筆（531c3c5）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/discovery-cache.test.ts` | 上游第 139 筆（cf1609c）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/discovery-scope.test.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/egress-proxy.standalone.test.ts` | 上游第 109 筆（ccd6b87）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/english.test.ts` | 上游第 153 筆（cd233e7）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/error-page-extraction.test.ts` | 上游第 168 筆（9c15365）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `tests/feishu-busy-minute.standalone.test.ts` | 上游第 119 筆（4a0641f）。 | 未引入。 | 通知組尚未整合。 | 保留現行投遞行為。啟用新目的地前先以本機假服務驗證去重、限流及重試。 |
| `tests/governance-guards.standalone.test.ts` | 上游第 170 筆（29d2a6c）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/image-url.standalone.test.ts` | 上游第 175 筆（7cfd17b）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `tests/import-graph.ts` | 上游第 99 筆（536bc75）。 | 未引入。 | 工具組尚未整合。 | 保留 fork 檢查、鎖檔與現有測試。更新工具鏈時先比對 Node 24、Windows 與 CI 覆蓋率。 |
| `tests/malformed-public-paths.standalone.test.ts` | 上游第 9 筆（64dea9a）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/mcp.standalone.test.ts` | 上游第 155 筆（8a8a5a6）。 | 保留 fork 實作。以本版 Fastify 驗證六種方法與 CORS。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/mentions.standalone.test.ts` | 上游第 24 筆（3e5c210）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/migration-check.standalone.test.ts` | 上游第 170 筆（29d2a6c）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/migration-safety.standalone.test.ts` | 上游第 170 筆（29d2a6c）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/migrations.test.ts` | 上游第 113 筆（47cbc38）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/motion.ts` | 上游第 30 筆（5a59b8e）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/origin-cache.test.ts` | 上游第 163 筆（ff55989）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/outlet-invariants.test.ts` | 上游第 153 筆（cd233e7）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/pool-relevance.test.ts` | 上游第 31 筆（5ffe226）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/publication-caches.standalone.test.ts` | 上游第 107 筆（75e0639）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/publication-notify-cache.test.ts` | 上游第 107 筆（75e0639）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/query-nul.test.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/reader-editions.standalone.test.ts` | 上游第 26 筆（7e701d8）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/recall-pool.test.ts` | 上游第 137 筆（03a3bba）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/receipt-shutdown.test.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/report-lead.standalone.test.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/report-shutdown.test.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/retention.test.ts` | 上游第 160 筆（d5b3c40）。 | 未引入。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/schedule-retirement.test.ts` | 上游第 158 筆（da3fb0e）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/search-index-memory.standalone.test.ts` | 上游第 158 筆（da3fb0e）。 | 未引入。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/selectbench-consistency.test.ts` | 上游第 160 筆（d5b3c40）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/seo-first-principles.standalone.test.ts` | 上游第 171 筆（8c9cc63）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/seo-first-principles.test.ts` | 上游第 171 筆（8c9cc63）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/setup.ts` | 上游第 149 筆（35ba3a2）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/source-health.test.ts` | 上游第 133 筆（9487c34）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/source-parser-audit.standalone.test.ts` | 上游第 189 筆（5929a22）。 | 保留 fork 實作。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `tests/stories-archive.test.ts` | 上游第 142 筆（9122943）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/stories-topics-geo.standalone.test.ts` | 上游第 204 筆（842f1ef）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/stream-compat.standalone.test.ts` | 上游第 202 筆（58bc37f）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/timeline-event-rows.test.ts` | 上游第 126 筆（dc0585f）。 | 未引入。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/topic-cache-deadline.test.ts` | 上游第 50 筆（91a1f49）。 | 保留 fork 實作。 | 部署組尚未整合。 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| `tests/topic-fixtures.ts` | 上游第 45 筆（4f36431）。 | 未引入。 | 工具組尚未整合。 | 保留 fork 檢查、鎖檔與現有測試。更新工具鏈時先比對 Node 24、Windows 與 CI 覆蓋率。 |
| `tests/topics-withdrawal.test.ts` | 上游第 45 筆（4f36431）。 | 保留 fork 實作。 | 工具組尚未整合。 | 保留 fork 檢查、鎖檔與現有測試。更新工具鏈時先比對 Node 24、Windows 與 CI 覆蓋率。 |
| `tests/web-error-logging.standalone.test.ts` | 上游第 200 筆（785c432）。 | 保留 fork 實作。 | 介面組尚未整合。 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| `tests/worker-performance.standalone.test.ts` | 上游第 159 筆（0b10a0b）。 | 未引入。 | 內容組尚未整合。 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| `tests/x-article.test.ts` | 上游第 75 筆（79f3a9e）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/x-fulltext-license.test.ts` | 上游第 153 筆（cd233e7）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/x-original-posts.test.ts` | 上游第 177 筆（e6df5b0）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `tests/x-renames.test.ts` | 上游第 147 筆（2e6c310）。 | 保留 fork 實作。 | 資料組尚未整合。 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| `apps/api/src/http/lifecycle.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 部署組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `apps/api/src/http/server.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 部署組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `apps/api/src/routes/periods.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 部署組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `apps/web/app/components/ui/Toast.tsx` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 介面組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `apps/web/app/lib/scrollbars.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 介面組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `apps/web/app/lib/share.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 介面組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `apps/web/tests/feedback.test.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 介面組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `industry/prompts/content-understanding.md` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 保留 fork 實作。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `industry/prompts/mend-figures.md` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `industry/prompts/understand.md` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 保留 fork 實作。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `industry/selection.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 保留 fork 實作。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `modules/tsconfig.json` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 保留 fork 實作。 | 部署組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/editorial/figures.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/editorial/wording.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 保留 fork 實作。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/events/grouping-state.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/events/signal-vocabulary.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/media/relocated.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/operations/reports.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 保留 fork 實作。 | 部署組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/reports/content.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `scripts/eval-clustering-core.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `tests/relocated-image.standalone.test.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 未引入。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `tests/rss-links.standalone.test.ts` | 2026-12-27 巡檢（`d1b852b..7c87fef`）有更新。 | 保留 fork 實作。 | 內容組尚未整合。 | 見 `UPSTREAM.md` 2026-12-27 逐筆裁決；該組整合時一併處理。 |
| `apps/web/app/components/ui/PosterSheet.tsx` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `apps/web/app/components/ui/ShareButton.tsx` | 上游 #751、#752。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `apps/web/app/features/hot/curve.ts` | 上游 #752、#754、#757、#758、#760。 | 保留本版熱度曲線。 | 新排名與曲線需共用相同取樣間隔及快取期限。 | 待熱度資料組與介面共同驗收。 |
| `apps/web/app/features/hot/poster.ts` | 上游 #751、#752、#756。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `apps/web/app/features/hot/ranking.ts` | 上游 #750、#752。 | 未引入。 | 新排名與曲線需共用相同取樣間隔及快取期限。 | 待熱度資料組與介面共同驗收。 |
| `apps/web/app/features/report/ReportShare.tsx` | 上游 #751。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `apps/web/app/features/report/poster.ts` | 上游 #751、#752。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `apps/web/app/features/topics/poster.ts` | 上游 #751、#752、#753、#756。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `apps/web/app/lib/poster-copy.ts` | 上游 #752。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `apps/web/app/lib/poster.ts` | 上游 #751、#752。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `apps/web/tests/edition-share.test.ts` | 上游 #751、#752、#753、#756。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `database/migrations/0311_story_heat_samples.sql` | 上游 #754。 | 未引入。 | 新熱度取樣表、索引與觀測標記需一併遷移。 | 以隔離資料庫核對歷史回填、索引與缺值後再整合。 |
| `database/migrations/0312_story_heat_samples_time_idx.sql` | 上游 #754。 | 未引入。 | 新熱度取樣表、索引與觀測標記需一併遷移。 | 以隔離資料庫核對歷史回填、索引與缺值後再整合。 |
| `database/migrations/0313_story_heat_samples_reconstructed.sql` | 上游 #757。 | 未引入。 | 新熱度取樣表、索引與觀測標記需一併遷移。 | 以隔離資料庫核對歷史回填、索引與缺值後再整合。 |
| `database/migrations/0314_story_heat_samples_observed_idx.sql` | 上游 #757。 | 未引入。 | 新熱度取樣表、索引與觀測標記需一併遷移。 | 以隔離資料庫核對歷史回填、索引與缺值後再整合。 |
| `packages/backend/src/media/poster-type.ts` | 上游 #752。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `packages/contracts/src/poster-text.ts` | 上游 #752。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `tests/poster-text.standalone.test.ts` | 上游 #752。 | 未引入。 | 新版分享與海報流程依賴尚未整合的排版、字型及文字模組。 | 依 G4 一併驗桌面、手機、長標題與複製替代流程。 |
| `apps/web/app/features/feed/PoolFilters.tsx` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `apps/web/app/features/topics/HistoryReader.tsx` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `apps/web/app/features/topics/identity.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `apps/web/tests/story-share.test.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `industry/pool-fields.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/editorial/vocabulary.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 保留 fork 實作。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/media/story-timeline.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/publication/repair-topic-tags.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/publication/representative.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 保留 fork 實作。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/publication/search-text.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `packages/backend/src/publication/topic-subjects.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `packages/contracts/src/pool-filters.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `tests/alert-heartbeat.test.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `tests/topic-membership.test.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 保留 fork 實作。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `tests/topic-repair.test.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
| `tests/topic-subjects.standalone.test.ts` | 2026-12-29 巡檢（`7c87fef..5b3218a`）有更新。 | 未引入。 | 該組尚未整合。 | 見 `UPSTREAM.md` 2026-12-29 逐筆裁決；該組整合時一併處理。 |
