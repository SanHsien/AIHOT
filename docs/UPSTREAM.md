# 上游審查紀錄

## 2027-01-01 巡檢

比對 `5b3218a..04e738b`，20 筆提交對應 20 個已合併 PR。比對依 GitHub 的合併 SHA，按提交順序列出。PR 審至 #767、Issue 審至 #766。分支仍為 main，沒有新標籤與發行版。水位只表示已審查。

- #683 已關閉，未合併。重新比對 `9678b0832494`，仍是全域開啟 HTTP/2 的一行變更。保留本版連線策略，追蹤狀態改為 closed。
- [#766](https://github.com/KKKKhazix/AIHOT/issues/766) 已關閉。反映上游單篇報導標題的比例與內文不符。未見對應產品程式修補，不改本版文章、分類或提示詞。
- 對 3,134 個新增行檢查零寬／雙向控制字元、夾在文字中的 40 個以上空白、eval、new Function 與下載後傳給 shell 的型態，未命中。這次只檢查指定型態。
- 感謝 Henry May、數字生命卡茲克與 KKKKhazix/AIHOT 的修正，採用部分依 [MIT 授權](../LICENSE)。#763 保留現有 SDK、Host、Origin、CORS、大小限制與驗證順序，僅讓 Allow 反映實際方法並限制服務計數。#767 由 ReportLayout 提供整頁共用日期，保留本版數字時間參數及單語版面。兩項都使用本版測試重現，未執行上游腳本。

| PR | 合併提交 | 裁決與依據 |
|---|---|---|
| [#747](https://github.com/KKKKhazix/AIHOT/pull/747) | [`fdde1d3`](https://github.com/KKKKhazix/AIHOT/commit/fdde1d309e1750cd553175ace4820ff1b34f8f86) | 延後。模組增加監看時窗型別，先等多時窗使用端與排程一起驗證。 |
| [#748](https://github.com/KKKKhazix/AIHOT/pull/748) | [`9826fd2`](https://github.com/KKKKhazix/AIHOT/commit/9826fd2bb46a7e12311c24eafcc4395f3c62db51) | 延後。來源、事實與標題去重要先以隔離 PostgreSQL 比對總數、翻頁與主題篩選，避免漏稿。依 G1、G9。 |
| [#749](https://github.com/KKKKhazix/AIHOT/pull/749) | [`3d729f7`](https://github.com/KKKKhazix/AIHOT/commit/3d729f7c7f71cb2e823d4be9478cd0d795e6b96b) | 延後。相容舊探針的多時窗回傳格式與 #747 一起驗。 |
| [#750](https://github.com/KKKKhazix/AIHOT/pull/750) | [`0d7f194`](https://github.com/KKKKhazix/AIHOT/commit/0d7f194ea07490641be313a10e610a0e9c2f07f8) | 延後。排行榜與報導頁的熱度快取銜接需同時帶入新排名資料，待前後端快取共同驗收。 |
| [#751](https://github.com/KKKKhazix/AIHOT/pull/751) | [`5c33c98`](https://github.com/KKKKhazix/AIHOT/commit/5c33c9885962c9fdcc80ac2bb3521103fce42f83) | 延後。分享選單、海報與剪貼簿降級流程涉及 34 檔，13 檔在本版沒有對應檔案。依 G4。 |
| [#752](https://github.com/KKKKhazix/AIHOT/pull/752) | [`734b0d6`](https://github.com/KKKKhazix/AIHOT/commit/734b0d602640da6754d14eaac80b124f851daf71) | 延後。海報排字、橫式版面與趨勢圖依賴新介面，32 檔中 15 檔在本版沒有對應檔案。依 G4。 |
| [#753](https://github.com/KKKKhazix/AIHOT/pull/753) | [`8dab92b`](https://github.com/KKKKhazix/AIHOT/commit/8dab92be69f9ddd6638742d05868ef3f247e137d) | 延後。主題歷史、里程碑及海報需新版讀取器，5 檔僅 1 檔在本版存在。 |
| [#754](https://github.com/KKKKhazix/AIHOT/pull/754) | [`a3937d1`](https://github.com/KKKKhazix/AIHOT/commit/a3937d1d356af5d21d95e6c213cd049bbb801bce) | 延後。缺值、跨資料頻率的 24 小時熱度曲線需與 #755 的更新期限一併驗證。 |
| [#755](https://github.com/KKKKhazix/AIHOT/pull/755) | [`284b016`](https://github.com/KKKKhazix/AIHOT/commit/284b01637b8b2375fc99e375ab70589ac1aace52) | 延後。後端回傳下一次觀測截止時間，待隔離資料庫可比對 SSR 及導覽快取時效再整合。 |
| [#756](https://github.com/KKKKhazix/AIHOT/pull/756) | [`5d0d485`](https://github.com/KKKKhazix/AIHOT/commit/5d0d4850c171b43b9cc0c103d99884a24b9b62ba) | 延後。六小時趨勢與相關報導去重涉及 29 檔，需用相同排名資料驗證列表與明細。 |
| [#757](https://github.com/KKKKhazix/AIHOT/pull/757) | [`6188f69`](https://github.com/KKKKhazix/AIHOT/commit/6188f69020b71b524effd2d3720ce31575e1a691) | 延後。熱度提示、預先計算的取樣點與完整小時資料須與 #754、#755 同驗。 |
| [#758](https://github.com/KKKKhazix/AIHOT/pull/758) | [`9564bd6`](https://github.com/KKKKhazix/AIHOT/commit/9564bd6dfd9218029736198e1f2263a02ec169e6) | 延後。縮圖與報導共用熱度數值顯示，依賴新版曲線資料。併 #757 驗。 |
| [#759](https://github.com/KKKKhazix/AIHOT/pull/759) | [`a835e16`](https://github.com/KKKKhazix/AIHOT/commit/a835e161c67f872fe9f825e144a049295df120f7) | 延後。分頁滑塊的量測保護涉及不同的動畫版本。本版尚未重現軌道量測失敗，依 G4 驗卸載與減少動態效果。 |
| [#760](https://github.com/KKKKhazix/AIHOT/pull/760) | [`9a51b86`](https://github.com/KKKKhazix/AIHOT/commit/9a51b86401c71c60a43a5bf02062c259928c8f81) | 延後。熱度圖先按伺服器寬度繪製再量測，依賴新版熱度曲線。併 G4 驗水合及縮放。 |
| [#761](https://github.com/KKKKhazix/AIHOT/pull/761) | [`657f1e4`](https://github.com/KKKKhazix/AIHOT/commit/657f1e43647a1eade70e735791d2616bb4bf710b) | 不採用。額外的管理員登入狀態介面在本版沒有對應需求，不變更權限。 |
| [#762](https://github.com/KKKKhazix/AIHOT/pull/762) | [`97fc39f`](https://github.com/KKKKhazix/AIHOT/commit/97fc39f37a4ed00b8af938e51cce1afa1a52a72b) | 不採用。同步狀態與登入模組介面依賴 #761 的新版帳號功能。 |
| [#764](https://github.com/KKKKhazix/AIHOT/pull/764) | [`7679319`](https://github.com/KKKKhazix/AIHOT/commit/767931950a1c3cf671706430853343aa5fe52acc) | 不適用。本版沒有 stream-compat 行內補丁與配套測試，不新增舊瀏覽器腳本。 |
| [#765](https://github.com/KKKKhazix/AIHOT/pull/765) | [`c442b47`](https://github.com/KKKKhazix/AIHOT/commit/c442b4732ed8290375c7e9fc490a7608ee504b3d) | 不採用。變更示例產業的 Sand.ai 名稱、標籤與英文資料，屬維護者決定的分類範圍。 |
| [#763](https://github.com/KKKKhazix/AIHOT/pull/763) | [`6b42205`](https://github.com/KKKKhazix/AIHOT/commit/6b4220510cf9b64a37698f49f55fd08a512d3f99) | 部分採用。已重現 Allow 列出不能使用的方法，修正 OPTIONS、405 與統計。此版初始化交由 SDK，沒有上游的初始化捷徑，該段不移植。 |
| [#767](https://github.com/KKKKhazix/AIHOT/pull/767) | [`04e738b`](https://github.com/KKKKhazix/AIHOT/commit/04e738b799e7064f8acfeba3d853a79db6df4296) | 部分採用。已重現跨年顯示不一致，以本版報表版型供應載入日期，另涵蓋月曆圓點。未引入英文站與本版不存在的主題模組。 |

## 2026-12-29 巡檢

審查範圍為 `7c87fef..5b3218a`（23 筆 commit，標題都是「同步引擎」），PR #723～#745、issue #746。沒有可獨立套用的修正，全部維持延後；分組理由見 2026-12-22 的類別表。

隱藏內容掃描（全部新增行）：零寬與雙向字元、40 個以上空白夾內容、`eval`／`new Function`、下載後直接執行，皆 0 筆。

|序|SHA|裁決|
|---|---|---|
| 1 | `8e6990c` | 延後，介面組 |
| 2 | `478628a` | 延後，介面組 |
| 3 | `4721587` | 延後，介面組（移除上游自己的舊模組入口） |
| 4 | `f1fad75` | 延後，介面組 |
| 5 | `5e3edf6` | 延後，介面組（主題頁與搜尋） |
| 6 | `d7bb78a` | 延後，內容組（主題標籤） |
| 7 | `fe1cbea` | 延後，資料組（不同格式的搜尋索引分檔） |
| 8 | `0f9d9fe` | 延後，介面組 |
| 9 | `68ac925` | 延後，介面組 |
| 10 | `5a0aaa3` | 延後，內容組（主題標籤） |
| 11 | `920eaca` | 延後，介面組 |
| 12 | `6cf9f84` | 延後，介面組 |
| 13 | `89b95b3` | 延後，介面組（影片與同步連結） |
| 14 | `a786831` | 延後，通知組 |
| 15 | `2c096e2` | 延後，部署組 |
| 16 | `e0b5319` | 延後，介面組（分享海報） |
| 17 | `d896eb0` | 延後，部署組（只改註解） |
| 18 | `bdccb1a` | 延後，介面組（分享海報） |
| 19 | `48c73e5` | 延後，資料組（搜尋索引） |
| 20 | `0fe8879` | 延後，內容組 |
| 21 | `154df4a` | 延後，資料組 |
| 22 | `a47547a` | 不適用：隨即被下一筆移除 |
| 23 | `5b3218a` | 延後，資料組（移除 `154df4a` 加的付費查詢） |

- PR #723～#745 都已合併，與上表逐筆對應，不另列。
- issue #746（上游網站的 MCP 端點間歇回 HTTP 522）是上游自己主機的問題，與本 fork 的程式無關。

水位：commit `5b3218a`、PR #745、issue #746。

## 2026-12-27 巡檢

審查範圍為 `d1b852b..7c87fefb`（37 筆 commit，扣掉合併 37 筆），PR #683～#722、issue #697～#714。整包合併會撞到上百個檔案，因為本 fork 一直停在自己的架構；所以和 12-22 一樣，只挑能獨立套用的修正。分組的理由見下一節的類別表。

隱藏內容掃描（全部新增行）：零寬與雙向字元、40 個以上空白夾內容、`eval`／`new Function`、下載後直接執行，皆 0 筆。命中的 base64 是測試用 1×1 圖片，`child_process` 是備份測試。

|序|SHA|標題|裁決|
|---|---|---|---|
| 1 | `b31602d` | 同步引擎 | 不適用（快取檔本 fork 沒有）；心跳回報程序當掉的部分併部署組 |
| 2 | `8dc3c73` | 同步引擎 | 延後，內容組 |
| 3 | `a6573db` | 同步引擎 | **採用**：備份上傳前改成真的解開每張表的資料。原本只列目錄，資料壞掉也會過；含上游測試 |
| 4 | `099a9e4` | 同步引擎 | 延後，內容組（頁面只有選單時不當成文章） |
| 5 | `7cf9a7c` | 同步引擎 | 延後，內容組 |
| 6 | `8f24477` | 同步引擎 | 延後，通知組 |
| 7 | `95cbd9d` | 同步引擎 | 延後，內容組 |
| 8 | `5cf6b6a` | 同步引擎 | 延後，通知組 |
| 9 | `5c40098` | 同步引擎 | 延後，介面組 |
| 10 | `aa94e1d` | 文档：已入选的稿子重新打分怎么算，数字怎么核对 | 延後，文件隨內容組 |
| 11 | `a15073f` | 同步引擎 | 延後，資料組（預排文章不算缺日期） |
| 12 | `8008265` | 同步引擎 | 延後，介面組 |
| 13 | `50d5da0` | build(deps): bump sanitize-html from 2.18.1 to 2.19.0 | **採用**：`sanitize-html` 2.19.0（同時移除 `parse-srcset`）；以 npm 重鎖 |
| 14 | `f1b7087` | 锁文件与 sanitize-html 的固定版本一致 | **採用**：同上，本 fork 自行重鎖 |
| 15 | `04a7aa7` | 同步引擎 | 延後，內容組（只改測試） |
| 16 | `71c3388` | fix(events): make subjectsCompatible bilingual stem matching symmetric | 不適用：歸組簽章檔 `events/signature.ts` 本 fork 沒有 |
| 17 | `16986d2` | test(events): add subjectsCompatible bilingual stem symmetry regression | 不適用：歸組簽章檔 `events/signature.ts` 本 fork 沒有 |
| 18 | `6be548e` | fix(events): keep same-named institutes of two countries apart | 不適用：歸組簽章檔 `events/signature.ts` 本 fork 沒有 |
| 19 | `f2cbf65` | fix(events): read the country in traditional script and other common names too | 不適用：歸組簽章檔 `events/signature.ts` 本 fork 沒有 |
| 20 | `90b4a15` | fix(events): read a country only from what stands before the shared institution name | 不適用：歸組簽章檔 `events/signature.ts` 本 fork 沒有 |
| 21 | `3a1e048` | fix(events): read "The UK" and "UK government" as the country too | 不適用：歸組簽章檔 `events/signature.ts` 本 fork 沒有 |
| 22 | `921f59f` | 同步引擎 | 延後，通知組 |
| 23 | `5744633` | 同步引擎 | 延後，內容組（歸組重構） |
| 24 | `704279f` | 同步引擎 | 延後，介面組 |
| 25 | `5ab210b` | 同步引擎 | 延後，介面組 |
| 26 | `a4ed63b` | 同步引擎 | 延後，介面組 |
| 27 | `03f60e9` | 同步引擎 | 延後，工具組（只改測試） |
| 28 | `8dfcc3a` | 同步引擎 | 延後，通知組 |
| 29 | `0bd571f` | 同步引擎 | 延後，通知組 |
| 30 | `9f9827f` | fix: keep quoted attributes out of htmlBlockText | 不適用：本 fork 沒有 `htmlBlockText` |
| 31 | `ade467c` | fix: keep the words after a bare < in htmlBlockText | 不適用：本 fork 沒有 `htmlBlockText` |
| 32 | `a9c9b9c` | 按改动作用核实验收，区分纯说明和运行行为 (#717) | 不採用：上游自己的協作說明 |
| 33 | `1896416` | 同步引擎 | 延後，內容組 |
| 34 | `798fe36` | 同步引擎 | 延後，部署組 |
| 35 | `b42969b` | 同步引擎 | 延後，內容組（圖片搬家） |
| 36 | `af221c7` | 同步引擎 | 延後，內容組（同上） |
| 37 | `7c87fef` | 同步引擎 | 延後，隨圖片搬家那兩筆 |

### PR 與 issue 裁決

- 已合併的 PR 都對應上表的 commit，不另列。#695（`sanitize-html` 2.18.2）由 #694 取代。
- #683（對外請求允許 HTTP/2）還開著：延後，等上游合併；改動只有一行，但會改變所有對外連線。
- #715、#716（只處理某時間點之後的新內容）：上游關閉、未採用，不採用。
- issue #697、#699、#708 已由上游處理完；#714 上游決定不做。

水位：commit `7c87fef`、PR #722、issue #714。

## 2026-12-22 巡檢

審查範圍為 `bc57d79..d1b852b`，產品整合底仍為 `7140b6f` 加既有修補。上游只有 main，沒有 tag、release 或開放中的新 PR、issue。原失敗 run 48301991721 偵測到未審變動，保留原檢查與觸發條件。

採納 c6d182c 的 Vite 8.3.7，以 npm 重鎖。666a67a、aacc61a、b3c2350、9b46dcd 的 cross-spawn 7.1.2、fast-xml-parser 5.12.1 及其鎖檔、semver 6.3.2 已有相應版本。上游仍含 css-what 6.2.2 與 8.0.0，fork 將 cheerio-select、css-select 與 linkedom 鏈統一到 8.1.0。fork PR #18 只改 manifest，run 49891303717 的 npm ci 明列 Vite 與 PostCSS 不一致，採等價更新。

|類別|裁決依據|
|---|---|
| 介面 | 保留現行單語路由、鍵盤及離線導覽。整合雙語或新版頁面前先驗證 SSR、水合、手機及返回導覽。 |
| 資料 | 保留現有資料結構、排程與預算熔斷。先用有資料的 0127 庫驗證遷移、重入及付費回執。 |
| 內容 | 採集、時間、正文及清洗規則會改變入選內容。等有同一批公開信源快照可作前後比對再移植。 |
| 部署 | 沿用分離的 Web/API、管理後台與既有代理。先在隔離環境驗證部署拓撲、信任邊界及回復流程。 |
| 工具 | 保留 fork 檢查、鎖檔與現有測試。更新工具鏈時先比對 Node 24、Windows 與 CI 覆蓋率。 |
| 通知 | 保留現行投遞行為。啟用新目的地前先以本機假服務驗證去重、限流及重試。 |
| 相依 | 已核對版本，保留本 fork 的 npm 解析結果，不套用整份上游鎖檔。 |

### Issue 裁決

23 筆均為 closed。以下按影響範圍記錄，關閉狀態本身不作為修復證據。

- #386、#485、#606 涉及全文推送、Google News 與 Firecrawl。未指定這些來源或付費服務，不新增出網。
- #389、#391、#396、#594 是榜單、開發過程與費用討論，無現行功能修補。
- #394、#516、#593、#673、#675 涉及安裝圖示、英文狀態與窄螢幕。英文站尚未啟用，圖示與手機導覽併介面組。
- #400、#401、#402 涉及重跑成本、備份及回執保存。資料組先驗證回復及帳務，未採自動刪除。
- #428、#481 對應前輪代理與 JSON 診斷修補，見 42bf1c9 及 16c433f。#478 涉及語言判斷，併內容組雙語樣本驗證。
- 2027-01-01：已重現 [#558](https://github.com/KKKKhazix/AIHOT/issues/558)，展開九月日報取得標題後轉到同月份的週報，頁面顯示 500。採用 [#559 的 2f3413b](https://github.com/KKKKhazix/AIHOT/commit/2f3413bdcbb8fbb3e16d393f542895710cc998e6) 依報別重建版型的做法。感謝 Ye Zekai 與 KKKKhazix/AIHOT（[MIT](../LICENSE)）。沿用本版 index、單語路由和假 API，另查週報連結與日報標題未殘留。第 77 筆以此裁決為準。
- #674 的水合前圖片失敗見第 204 筆。介面組需先在現有路由重現。
- #651 見 6ec8744、c2a92eb。本 fork 的 apps/web/server.ts 仍代理至 API 並設定 x-real-ip，不能直接套用單程序部署設定。併部署組驗證可信代理。
- #663 指出的 ai-products 字串未見於現行 reports/edition.ts，不引入新版 taxonomy。#681 見最後三筆，資料組需以中斷後未評分的文章驗證恢復，避免重複計費。

### Commit 裁決

序號按 Git 拓撲反序（舊至新）。路徑列舉最多兩個，檔數含測試。除相依列以外均延後，理由與驗收條件見上表。

|序|SHA|類別|檔數|涉及路徑|
|---|---|---|---|---|
| 1 | 5a245e1 | 介面 | 34 | `apps/api/src/routes/site.ts`、`apps/web/app/features/feed/ReadingGroup.tsx` |
| 2 | 81056ac | 介面 | 5 | `apps/web/app/lib/i18n.ts`、`packages/backend/src/editorial/english.ts` |
| 3 | 7266c0f | 介面 | 20 | `apps/web/app/components/icons.tsx`、`apps/web/app/components/shell/EnglishHint.tsx` |
| 4 | a5b7123 | 介面 | 4 | `industry/prompts/translate-copy-en.md`、`packages/backend/src/editorial/english.ts` |
| 5 | eeb306a | 介面 | 1 | `packages/contracts/src/site-config.ts` |
| 6 | b3e1378 | 介面 | 12 | `apps/api/src/routes/feeds.ts`、`apps/web/app/features/agent/panels.tsx` |
| 7 | bae95ec | 介面 | 4 | `apps/web/app/features/agent/panels.tsx`、`apps/web/tests/report-discovery.test.ts` |
| 8 | abd8ae6 | 介面 | 11 | `apps/api/src/routes/agent.ts`、`apps/api/src/routes/mcp.ts` |
| 9 | 64dea9a | 介面 | 12 | `apps/api/src/routes/og.ts`、`apps/web/app/features/item/PosterSheet.tsx` |
| 10 | 7b6db10 | 介面 | 2 | `apps/web/app/features/agent/panels.tsx`、`apps/web/tests/report-discovery.test.ts` |
| 11 | 61f9ae8 | 介面 | 6 | `apps/api/src/routes/og.ts`、`packages/backend/src/media/og.ts` |
| 12 | 436a70f | 介面 | 18 | `apps/api/src/routes/site.ts`、`apps/web/app/components/shell/LanguageSwitch.tsx` |
| 13 | eda0842 | 資料 | 2 | `packages/backend/src/publication/agent.ts`、`packages/backend/src/publication/pool.ts` |
| 14 | 964d4be | 介面 | 4 | `apps/web/app/features/feed/Filters.tsx`、`apps/web/app/lib/seo.ts` |
| 15 | 0fd505a | 資料 | 1 | `database/migrations/0189_story_signals_article_idx.sql` |
| 16 | 2184634 | 資料 | 2 | `database/migrations/0190_reports_daily_items_idx.sql`、`packages/backend/src/publication/reports.ts` |
| 17 | ff90c34 | 介面 | 4 | `packages/backend/src/editorial/english.ts`、`packages/backend/src/publication/hot.ts` |
| 18 | 1dc5340 | 介面 | 13 | `apps/web/app/features/report/ReportLayout.tsx`、`apps/web/app/features/report/ReportNav.tsx` |
| 19 | bcfd8e6 | 介面 | 3 | `packages/backend/src/modules.ts`、`packages/backend/src/publication/sitemap.ts` |
| 20 | 5758564 | 資料 | 9 | `packages/backend/src/admin/content.ts`、`packages/backend/src/editorial/analyze.ts` |
| 21 | 1602440 | 資料 | 2 | `packages/backend/src/admin/models.ts`、`packages/backend/src/providers/prices.ts` |
| 22 | fbf3957 | 資料 | 3 | `database/migrations/0191_english_copy_names_idx.sql`、`packages/backend/src/editorial/english.ts` |
| 23 | 6cafe77 | 資料 | 7 | `database/migrations/0192_fetch_runs_running.sql`、`database/migrations/0193_job_runs_running.sql` |
| 24 | 3e5c210 | 介面 | 8 | `apps/api/src/routes/og.ts`、`apps/web/app/app.css` |
| 25 | fff6771 | 介面 | 57 | `apps/api/src/routes/agent.ts`、`apps/api/src/routes/feeds.ts` |
| 26 | 7e701d8 | 介面 | 14 | `apps/api/src/routes/site.ts`、`apps/web/app/components/shell/Sidebar.tsx` |
| 27 | 72b0483 | 資料 | 2 | `packages/backend/src/operations/alerts.ts`、`tests/alerts.test.ts` |
| 28 | c7c2531 | 介面 | 48 | `apps/web/app/app.css`、`apps/web/app/components/icons.tsx` |
| 29 | f9216dd | 介面 | 8 | `apps/web/app/components/shell/Chrome.tsx`、`apps/web/app/components/shell/Sidebar.tsx` |
| 30 | 5a59b8e | 介面 | 58 | `apps/web/app/app.css`、`apps/web/app/components/shell/Chrome.tsx` |
| 31 | 5ffe226 | 資料 | 3 | `packages/backend/src/publication/pool.ts`、`packages/backend/src/publication/v1.ts` |
| 32 | 225b601 | 介面 | 3 | `apps/web/app/components/shell/Sidebar.tsx`、`apps/web/app/components/shell/nav.ts` |
| 33 | efd08df | 介面 | 4 | `apps/web/app/features/feed/DayList.tsx`、`apps/web/app/features/feed/FeedItem.tsx` |
| 34 | 97e1f93 | 介面 | 14 | `apps/api/src/routes/media.ts`、`apps/web/app/features/item/ArticleBody.tsx` |
| 35 | 6d3c06f | 介面 | 6 | `apps/api/src/routes/site.ts`、`apps/web/app/lib/local-state.ts` |
| 36 | d7db3ee | 介面 | 1 | `packages/backend/src/events/copy.ts` |
| 37 | 64c7b42 | 介面 | 2 | `apps/web/app/features/changelog/text.tsx`、`apps/web/app/routes/changelog.tsx` |
| 38 | 56fcd19 | 介面 | 3 | `apps/web/app/components/ui/TopicLinks.tsx`、`apps/web/app/routes/item.tsx` |
| 39 | 82c8f61 | 介面 | 5 | `apps/api/src/routes/agent.ts`、`apps/api/src/routes/mcp.ts` |
| 40 | 1f58a6e | 介面 | 3 | `apps/api/src/routes/feeds.ts`、`packages/backend/src/publication/feeds.ts` |
| 41 | cfbe6b8 | 介面 | 1 | `apps/web/app/components/ui/FilterSearch.tsx` |
| 42 | 73773f3 | 介面 | 7 | `apps/web/app/components/shell/PhoneBar.tsx`、`apps/web/app/components/shell/TabBar.tsx` |
| 43 | f83f02a | 部署 | 2 | `apps/web/server.ts`、`apps/web/tests/cache.test.ts` |
| 44 | 85e00a8 | 工具 | 1 | `tests/architecture.test.ts` |
| 45 | 4f36431 | 工具 | 2 | `tests/topic-fixtures.ts`、`tests/topics-withdrawal.test.ts` |
| 46 | 7edccfc | 資料 | 3 | `packages/backend/src/operations/grouping.ts`、`packages/backend/src/operations/recover.ts` |
| 47 | 7711f7a | 工具 | 1 | `tests/architecture.test.ts` |
| 48 | 78ed666 | 資料 | 8 | `packages/backend/src/notify/feishu.ts`、`packages/backend/src/operations/alerts.ts` |
| 49 | 6d6350c | 介面 | 41 | `apps/api/src/http/respond.ts`、`apps/api/src/routes/agent.ts` |
| 50 | 91a1f49 | 部署 | 163 | `apps/api/src/app.ts`、`apps/api/src/http/respond.ts` |
| 51 | 06d75c6 | 內容 | 2 | `packages/backend/src/sources/dates.ts`、`tests/source-dates.standalone.test.ts` |
| 52 | 73ad1bb | 內容 | 2 | `packages/backend/src/sources/dates.ts`、`tests/source-dates.standalone.test.ts` |
| 53 | 8a346f4 | 內容 | 2 | `packages/backend/src/sources/dates.ts`、`tests/source-dates.standalone.test.ts` |
| 54 | 85bb0ae | 內容 | 2 | `packages/backend/src/sources/dates.ts`、`tests/source-dates.standalone.test.ts` |
| 55 | 646f402 | 內容 | 2 | `packages/backend/src/sources/dates.ts`、`tests/source-dates.standalone.test.ts` |
| 56 | 0e01bf2 | 內容 | 1 | `apps/web/app/routes/item.tsx` |
| 57 | 5cdd967 | 介面 | 5 | `apps/web/app/components/BrandMark.tsx`、`apps/web/app/entry.server.tsx` |
| 58 | dcbad08 | 資料 | 1 | `apps/web/app/routes/feedback.tsx` |
| 59 | 7e93ac4 | 介面 | 3 | `apps/web/app/routes/item-original.tsx`、`apps/web/app/routes/item.tsx` |
| 60 | 716878b | 介面 | 1 | `apps/web/app/features/agent/panels.tsx` |
| 61 | 9508667 | 內容 | 1 | `docs/sources.md` |
| 62 | 504da0f | 內容 | 2 | `packages/backend/src/sources/rss.ts`、`tests/sources.standalone.test.ts` |
| 63 | 6249115 | 內容 | 2 | `packages/backend/src/sources/rss.ts`、`tests/sources.standalone.test.ts` |
| 64 | 4dcba71 | 內容 | 2 | `packages/backend/src/sources/rss.ts`、`tests/sources.standalone.test.ts` |
| 65 | 7741878 | 內容 | 2 | `packages/backend/src/sources/rss.ts`、`tests/sources.standalone.test.ts` |
| 66 | 7679d46 | 內容 | 2 | `packages/backend/src/sources/rss.ts`、`tests/sources.standalone.test.ts` |
| 67 | b17fbb7 | 內容 | 2 | `packages/backend/src/sources/rss.ts`、`tests/sources.standalone.test.ts` |
| 68 | b61982f | 內容 | 2 | `packages/backend/src/sources/rss.ts`、`tests/sources.standalone.test.ts` |
| 69 | 205f144 | 內容 | 2 | `packages/backend/src/lib/text.ts`、`tests/text.standalone.test.ts` |
| 70 | ee232b9 | 內容 | 2 | `packages/backend/src/lib/text.ts`、`tests/text.standalone.test.ts` |
| 71 | 30b2138 | 內容 | 2 | `packages/backend/src/lib/text.ts`、`tests/text.standalone.test.ts` |
| 72 | 4897ab0 | 內容 | 2 | `packages/backend/src/lib/text.ts`、`tests/text.standalone.test.ts` |
| 73 | be06cec | 內容 | 3 | `packages/backend/src/content/extract.ts`、`packages/backend/src/providers/jina.ts` |
| 74 | 75b6897 | 資料 | 8 | `database/migrations/0194_receipts_autovacuum.sql`、`packages/backend/src/operations/backup.ts` |
| 75 | 79f3a9e | 資料 | 27 | `database/migrations/0195_publications_searchable_updated_idx.sql`、`database/migrations/0196_publications_blocked_idx.sql` |
| 76 | af060f2 | 資料 | 4 | `database/migrations/0198_publications_updated_idx.sql`、`packages/backend/src/publication/publish.ts` |
| 77 | 2f3413b | 介面 | 2 | `apps/web/app/routes/report-latest.tsx`、`apps/web/tests/navigation-performance.test.ts` |
| 78 | 2cd0567 | 工具 | 3 | `apps/web/package.json`、`package-lock.json` |
| 79 | 360273b | 工具 | 2 | `apps/web/package.json`、`package-lock.json` |
| 80 | 666a67a | 相依 | 1 | `package-lock.json` |
| 81 | a608276 | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 82 | 9e87382 | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 83 | bf39e76 | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 84 | 8ec59c9 | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 85 | a2c41a5 | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 86 | 96a1629 | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 87 | c1fab32 | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 88 | c6c4c57 | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 89 | 1c65c0c | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 90 | 6080d6b | 內容 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` |
| 91 | a4af5ac | 工具 | 1 | `AGENTS.md` |
| 92 | b86cd84 | 介面 | 7 | `apps/web/app/features/item/ItemChrome.tsx`、`apps/web/app/routes/item.tsx` |
| 93 | 0389b27 | 資料 | 7 | `packages/backend/src/events/relate.ts`、`packages/backend/src/providers/receipts.ts` |
| 94 | 66a7a84 | 內容 | 2 | `packages/backend/src/sources/json-list.ts`、`tests/sources.standalone.test.ts` |
| 95 | e4b3ba3 | 介面 | 1 | `apps/web/app/components/ui/MentionText.tsx` |
| 96 | aacc61a | 相依 | 1 | `packages/backend/package.json` |
| 97 | b3c2350 | 相依 | 1 | `package-lock.json` |
| 98 | 9e04fd5 | 工具 | 2 | `.github/workflows/check.yml`、`package.json` |
| 99 | 536bc75 | 工具 | 1 | `tests/import-graph.ts` |
| 100 | c7d99c7 | 資料 | 6 | `packages/backend/src/operations/alerts.ts`、`packages/backend/src/sources/collect.ts` |
| 101 | dc395fe | 資料 | 8 | `apps/api/src/main.ts`、`apps/worker/src/schedules.ts` |
| 102 | 16b55cd | 部署 | 2 | `apps/api/src/media-main.ts`、`apps/web/tests/timeline-unread.test.ts` |
| 103 | e7af599 | 資料 | 2 | `packages/backend/src/publication/pool.ts`、`packages/backend/src/publication/search-index.ts` |
| 104 | 8900354 | 介面 | 11 | `apps/api/src/routes/site.ts`、`apps/api/src/routes/v1.ts` |
| 105 | 91f91e7 | 部署 | 21 | `apps/api/src/app.ts`、`apps/api/src/http/origin-cache.ts` |
| 106 | ebebcf7 | 資料 | 7 | `apps/worker/src/schedules.ts`、`packages/backend/src/sources/collect.ts` |
| 107 | 75e0639 | 資料 | 20 | `packages/backend/src/lib/cache-notify.ts`、`packages/backend/src/lib/cache.ts` |
| 108 | b1a64a8 | 部署 | 31 | `apps/api/src/app.ts`、`apps/api/src/http/origin-cache.ts` |
| 109 | ccd6b87 | 資料 | 43 | `apps/worker/src/main.ts`、`apps/worker/src/schedules.ts` |
| 110 | 2a3fd61 | 部署 | 13 | `apps/api/src/app.ts`、`apps/api/src/media-main.ts` |
| 111 | d3b3ed9 | 部署 | 16 | `apps/web/app/entry.server.tsx`、`apps/web/app/lib/admin.server.ts` |
| 112 | fafdb65 | 部署 | 2 | `.env.example`、`docs/deploy.md` |
| 113 | 47cbc38 | 資料 | 52 | `database/migrations/0226_drop_pool_search_direct_trgm_idx.sql`、`database/migrations/0227_drop_pool_search_body_trgm_idx.sql` |
| 114 | 3e80a29 | 工具 | 2 | `tests/architecture.test.ts`、`tests/databases.ts` |
| 115 | c40be54 | 資料 | 5 | `packages/backend/src/events/related.ts`、`packages/contracts/src/response-cache.ts` |
| 116 | 8fdfcd7 | 工具 | 1 | `tests/events.test.ts` |
| 117 | a1f1db8 | 工具 | 1 | `.github/workflows/check.yml` |
| 118 | a648d32 | 介面 | 1 | `apps/web/app/components/shell/MoreMenu.tsx` |
| 119 | 4a0641f | 通知 | 4 | `packages/backend/src/jobs/notify.ts`、`packages/backend/src/notify/feishu.ts` |
| 120 | fe1e162 | 介面 | 4 | `apps/web/app/app.css`、`apps/web/app/components/shell/EnglishHint.tsx` |
| 121 | 692410d | 資料 | 4 | `industry/taxonomy.ts`、`packages/backend/src/reports/edition.ts` |
| 122 | 531c3c5 | 介面 | 17 | `apps/web/app/features/report/ReportPaper.tsx`、`apps/web/app/features/report/format.ts` |
| 123 | e6b3424 | 介面 | 15 | `apps/api/src/routes/site.ts`、`apps/web/app/features/feed/FeedItem.tsx` |
| 124 | d1d647e | 資料 | 4 | `packages/backend/src/notify/deliver.ts`、`packages/backend/src/notify/selected-content.ts` |
| 125 | 4edffe3 | 資料 | 5 | `packages/backend/src/events/group.ts`、`packages/backend/src/events/recall.ts` |
| 126 | dc0585f | 介面 | 11 | `apps/api/src/routes/site.ts`、`apps/web/app/features/item/StoryFollowups.tsx` |
| 127 | 69cc726 | 介面 | 12 | `apps/api/src/routes/site.ts`、`apps/web/app/features/feed/DayList.tsx` |
| 128 | 4e185fb | 介面 | 10 | `apps/api/src/routes/site.ts`、`apps/web/app/lib/api.server.ts` |
| 129 | 6e86e3f | 內容 | 3 | `packages/backend/src/content/readable.ts`、`packages/backend/src/content/sanitize.ts` |
| 130 | b06a316 | 通知 | 6 | `.env.example`、`apps/worker/src/schedules.ts` |
| 131 | 17bc9f0 | 通知 | 3 | `apps/worker/src/schedules.ts`、`packages/backend/src/notify/reports.ts` |
| 132 | 34098cc | 部署 | 3 | `apps/web/tests/cache-serving.test.ts`、`packages/contracts/src/http-cache.ts` |
| 133 | 9487c34 | 資料 | 14 | `database/migrations/0266_article_discoveries_source_discovered_idx.sql`、`packages/backend/src/content/readable.ts` |
| 134 | bb681bf | 內容 | 1 | `packages/backend/src/lib/http-fetch.ts` |
| 135 | 07b3630 | 工具 | 1 | `tests/agent-wake.test.ts` |
| 136 | 8ab8f8b | 資料 | 3 | `packages/backend/src/modules.ts`、`packages/backend/src/sources/config-keys.ts` |
| 137 | 03a3bba | 資料 | 46 | `apps/worker/src/schedules.ts`、`database/migrations/0275_embeddings_vec_i8.sql` |
| 138 | 2c678fa | 資料 | 5 | `.env.example`、`docs/customize.md` |
| 139 | cf1609c | 部署 | 72 | `apps/api/src/http/origin-cache.ts`、`apps/api/src/http/respond.ts` |
| 140 | 3c94e20 | 資料 | 4 | `industry/taxonomy.ts`、`packages/backend/src/events/graph.ts` |
| 141 | dbc3681 | 介面 | 32 | `apps/api/src/routes/site.ts`、`apps/api/src/routes/static.ts` |
| 142 | 9122943 | 介面 | 14 | `apps/api/src/routes/site.ts`、`apps/web/app/components/shell/Sidebar.tsx` |
| 143 | c062ef7 | 資料 | 2 | `packages/backend/src/editorial/policy.ts`、`packages/backend/src/editorial/translate.ts` |
| 144 | c106491 | 介面 | 12 | `apps/api/src/http/english-demand.ts`、`apps/api/src/routes/site.ts` |
| 145 | 64de363 | 部署 | 11 | `apps/api/src/http/origin-cache.ts`、`apps/web/app/lib/ssr-cache.server.ts` |
| 146 | 6d184a3 | 資料 | 16 | `packages/backend/src/admin/retention.ts`、`packages/backend/src/content/extract.ts` |
| 147 | 2e6c310 | 資料 | 8 | `packages/backend/src/content/materials.ts`、`packages/backend/src/operations/retention.ts` |
| 148 | 1ca1e92 | 資料 | 15 | `database/migrations/0285_publications_stripped_images.sql`、`packages/backend/src/editorial/analyze.ts` |
| 149 | 35ba3a2 | 資料 | 16 | `industry/prompts/prefilter.md`、`industry/prompts/rules-structure.md` |
| 150 | 8e30d45 | 部署 | 9 | `packages/backend/src/editorial/english.ts`、`packages/backend/src/lib/cache-notify.ts` |
| 151 | 727dde4 | 介面 | 4 | `apps/web/app/components/shell/Chrome.tsx`、`apps/web/app/components/ui/Page.tsx` |
| 152 | 4b38469 | 資料 | 14 | `apps/web/tests/article-outline.test.ts`、`database/migrations/0286_media_displays.sql` |
| 153 | cd233e7 | 資料 | 38 | `apps/worker/src/schedules.ts`、`database/migrations/0288_drop_reports_daily_items_idx.sql` |
| 154 | 5effb33 | 資料 | 6 | `.env.example`、`README.en.md` |
| 155 | 8a8a5a6 | 部署 | 28 | `apps/api/src/routes/mcp.ts`、`apps/api/src/routes/media.ts` |
| 156 | 727d1d2 | 部署 | 2 | `.env.example`、`docs/deploy.md` |
| 157 | 3db75d7 | 資料 | 6 | `apps/api/src/main.ts`、`apps/worker/src/main.ts` |
| 158 | da3fb0e | 資料 | 34 | `apps/worker/src/main.ts`、`apps/worker/src/schedules.ts` |
| 159 | 0b10a0b | 內容 | 18 | `packages/backend/src/content/extract.ts`、`packages/backend/src/content/readable.ts` |
| 160 | d5b3c40 | 部署 | 52 | `apps/api/src/app.ts`、`apps/api/src/main.ts` |
| 161 | 721fba8 | 部署 | 12 | `.env.example`、`README.en.md` |
| 162 | 5f929f3 | 介面 | 14 | `apps/web/app/features/about/SignalRiver.canvas.ts`、`apps/web/app/features/about/SignalRiver.tsx` |
| 163 | ff55989 | 部署 | 22 | `apps/api/src/app.ts`、`apps/api/src/http/origin-cache.ts` |
| 164 | bac8245 | 部署 | 7 | `.env.example`、`.github/workflows/check.yml` |
| 165 | f1f8f7f | 部署 | 7 | `apps/api/src/app.ts`、`apps/api/src/http/l0-snapshots.ts` |
| 166 | ea64424 | 內容 | 1 | `packages/backend/src/jobs/sources.ts` |
| 167 | 6376503 | 資料 | 1 | `packages/backend/src/publication/search-index.ts` |
| 168 | 9c15365 | 內容 | 3 | `packages/backend/src/content/extract.ts`、`packages/backend/src/content/web-page.ts` |
| 169 | 979f751 | 介面 | 3 | `apps/web/app/components/shell/MoreMenu.tsx`、`apps/web/app/components/shell/Sidebar.tsx` |
| 170 | 29d2a6c | 資料 | 9 | `packages/backend/src/jobs/queue.ts`、`packages/backend/src/modules.ts` |
| 171 | 8c9cc63 | 介面 | 6 | `apps/api/src/routes/site.ts`、`apps/web/app/routes/topic.tsx` |
| 172 | 3a113c4 | 資料 | 6 | `apps/api/src/http/l0-snapshots.ts`、`packages/backend/src/publication/items.ts` |
| 173 | 0b8a069 | 部署 | 4 | `packages/backend/src/lib/http-fetch.ts`、`packages/backend/src/providers/llm.ts` |
| 174 | 74d5d6d | 資料 | 8 | `apps/api/src/http/l0-snapshots.ts`、`apps/web/app/routes/all.tsx` |
| 175 | 7cfd17b | 內容 | 3 | `packages/backend/src/lib/image-url.ts`、`packages/backend/src/media/images.ts` |
| 176 | cbf5c6d | 介面 | 2 | `apps/web/app/features/feed/DayList.tsx`、`apps/web/tests/navigation-performance.test.ts` |
| 177 | e6df5b0 | 資料 | 2 | `packages/backend/src/notify/selected-content.ts`、`tests/x-original-posts.test.ts` |
| 178 | 7ea6cb7 | 資料 | 1 | `packages/backend/src/reports/edition.ts` |
| 179 | 8ed8c35 | 資料 | 5 | `packages/backend/src/operations/alerts.ts`、`packages/backend/src/providers/llm.ts` |
| 180 | 6ec8744 | 部署 | 2 | `deploy/Caddyfile`、`docs/deploy.md` |
| 181 | c2a92eb | 部署 | 1 | `deploy/Caddyfile` |
| 182 | e84a7a9 | 通知 | 2 | `.env.example`、`docs/deploy.md` |
| 183 | 8070719 | 通知 | 1 | `docs/deploy.md` |
| 184 | 34f6e90 | 資料 | 2 | `packages/backend/src/sources/collect.ts`、`tests/source-uses.test.ts` |
| 185 | 54fab74 | 介面 | 6 | `apps/api/src/http/web.ts`、`apps/web/app/entry.server.tsx` |
| 186 | 5451b31 | 介面 | 2 | `apps/web/app/lib/motion.ts`、`apps/web/tests/motion.test.ts` |
| 187 | 05e5287 | 介面 | 2 | `apps/web/app/components/shell/nav.ts`、`packages/contracts/src/i18n.ts` |
| 188 | 5cfb1ab | 介面 | 2 | `apps/web/app/lib/local-state.ts`、`apps/web/tests/local-state.test.ts` |
| 189 | 5929a22 | 內容 | 4 | `packages/backend/src/sources/config-keys.ts`、`packages/backend/src/sources/json-list.ts` |
| 190 | 401fe63 | 資料 | 2 | `apps/web/app/lib/restore.ts`、`apps/web/tests/restore.test.ts` |
| 191 | 3e1abc0 | 資料 | 2 | `packages/backend/src/content/materials.ts`、`packages/backend/src/modules.ts` |
| 192 | a1f5634 | 資料 | 2 | `industry/taxonomy.ts`、`packages/backend/src/reports/edition.ts` |
| 193 | 3d7826e | 資料 | 1 | `docs/deploy.md` |
| 194 | dcdf674 | 介面 | 2 | `apps/web/app/components/ui/IntentLink.tsx`、`apps/web/tests/navigation-performance.test.ts` |
| 195 | bc7ef55 | 介面 | 6 | `apps/web/app/features/agent/module-parts.ts`、`apps/web/app/modules.ts` |
| 196 | b62184c | 介面 | 2 | `packages/backend/src/publication/llms.ts`、`packages/contracts/src/mentions.ts` |
| 197 | c6d182c | 相依 | 2 | `apps/web/package.json`、`package-lock.json` |
| 198 | 9b46dcd | 相依 | 1 | `package-lock.json` |
| 199 | b8563eb | 內容 | 3 | `packages/backend/src/lib/http-fetch.ts`、`packages/backend/src/media/images.ts` |
| 200 | 785c432 | 介面 | 2 | `apps/api/src/http/web.ts`、`tests/web-error-logging.standalone.test.ts` |
| 201 | dd225a9 | 介面 | 3 | `apps/web/app/lib/stream-compat.ts`、`apps/web/app/root.tsx` |
| 202 | 58bc37f | 介面 | 4 | `apps/web/app/lib/stream-compat.ts`、`apps/web/app/root.tsx` |
| 203 | 9577f42 | 工具 | 1 | `package-lock.json` |
| 204 | 842f1ef | 介面 | 8 | `apps/web/app/components/ui/Picture.tsx`、`apps/web/app/components/ui/SourceAvatar.tsx` |
| 205 | d92458f | 介面 | 6 | `apps/web/app/components/shell/PhoneBar.tsx`、`apps/web/app/components/shell/Sidebar.tsx` |
| 206 | 4d50103 | 介面 | 4 | `apps/web/app/features/search/SearchOverlay.tsx`、`apps/web/app/lib/local-state.ts` |
| 207 | 761c233 | 資料 | 4 | `packages/backend/src/editorial/analyze.ts`、`packages/backend/src/jobs/content.ts` |
| 208 | 694e491 | 資料 | 5 | `packages/backend/src/content/materials.ts`、`packages/backend/src/jobs/content.ts` |
| 209 | d1b852b | 資料 | 3 | `packages/backend/src/content/materials.ts`、`packages/backend/src/jobs/content.ts` |

### PR 裁決

全狀態查詢。按 head 與共同祖先比對，270 份 PR 及 209 份 commit 的新增行掃描未見長空白藏碼、超長行、動態求值、全域 require 或長編碼命中。這只涵蓋上述模式。已合併的依 merge SHA 連回本批或前次審查，不重套。

|PR|head|檔數|差異例|結論|
|---|---|---|---|---|
| #384 | 789ea0c30ef8 | 3 | `apps/web/app/features/about/SignalRiver.tsx`、`apps/web/app/features/report/Halftone.tsx` | 合併 a500884，前批已涵蓋 |
| #385 | f593e15f1ded | 16 | `apps/worker/src/main.ts`、`packages/backend/src/editorial/translate.ts` | 合併 2f9df7e，前批已涵蓋 |
| #387 | 22236fc1f01e | 158 | `.dockerignore`、`.env.example` | 拒絕整包 158 檔的推送與容器改造，未授權信源全文。 |
| #388 | 4c81e492baea | 2 | `packages/backend/src/editorial/translate.ts`、`tests/translate.test.ts` | 合併 2697657，前批已涵蓋 |
| #390 | d6dc3852368f | 2 | `AGENTS.md`、`README.en.md` | 合併 83b32d3，前批已涵蓋 |
| #392 | 8ff6781c129b | 2 | `package-lock.json`、`packages/backend/package.json` | 合併 d342846，前批已涵蓋 |
| #393 | 6f77c3ee797e | 3 | `packages/backend/src/notify/agent.ts`、`packages/backend/src/notify/feishu.ts` | 合併 26e9e24，前批已涵蓋 |
| #395 | ebcc203c7120 | 1 | `apps/web/app/components/ui/Score.tsx` | 合併 e385794，前批已涵蓋 |
| #397 | 8f4fb8cc051b | 5 | `apps/api/src/http/respond.ts`、`apps/web/app/lib/seo.ts` | 合併 11da55c，前批已涵蓋 |
| #398 | d082f0b262d5 | 2 | `packages/backend/src/operations/backup.ts`、`tests/backup-multipart.test.ts` | 延後 S3 分段上傳，先驗證中斷清理及還原。 |
| #399 | bddce9a3da4a | 2 | `packages/backend/src/jobs/queue.ts`、`tests/queue-recovery.test.ts` | 合併 1596c52，前批已涵蓋 |
| #403 | 5cac5b6b6427 | 8 | `apps/web/app/components/shell/Sidebar.tsx`、`apps/web/app/lib/local-state.ts` | 合併 70d1349，前批已涵蓋 |
| #404 | b53d7e208415 | 1 | `apps/web/app/components/shell/Sidebar.tsx` | 合併 af712e5，前批已涵蓋 |
| #405 | 343cf8da8c8a | 1 | `apps/web/app/components/ui/Presence.tsx` | 合併 860ee12，前批已涵蓋 |
| #406 | ca3495c85345 | 1 | `apps/web/app/routes/starred.tsx` | 合併 ad5472c，前批已涵蓋 |
| #407 | 884b93e12e96 | 1 | `apps/web/app/routes/starred.tsx` | 合併 e3bd0ad，前批已涵蓋 |
| #408 | 96e3f1c09189 | 4 | `apps/web/app/lib/local-state.ts`、`packages/backend/src/lib/url.ts` | 合併 02c4843，前批已涵蓋 |
| #409 | 86659bb50aeb | 1 | `apps/web/app/components/ui/modal.ts` | 合併 7be84c2，前批已涵蓋 |
| #410 | cc76f1e9b730 | 2 | `apps/web/app/modules.ts`、`apps/web/app/routes/starred.tsx` | 合併 cb5d4e5，前批已涵蓋 |
| #411 | 1ea6e1d57483 | 3 | `apps/web/app/features/report/ReportPaper.tsx`、`apps/web/app/routes/item.tsx` | 合併 a9f7faa，前批已涵蓋 |
| #412 | 79fd4eeb441e | 2 | `apps/web/app/modules.ts`、`apps/web/app/routes/starred.tsx` | 合併 4468bb5，前批已涵蓋 |
| #413 | 6d40bafaffd6 | 2 | `packages/backend/src/jobs/events.ts`、`packages/backend/src/operations/backup.ts` | 合併 76e3b6e，前批已涵蓋 |
| #414 | f327f5579894 | 6 | `database/migrations/0140_embeddings_text_hash_idx.sql`、`packages/backend/src/operations/retention.ts` | 合併 a22aba8，前批已涵蓋 |
| #415 | 5cd378629cd1 | 27 | `.env.example`、`apps/api/src/app.ts` | 合併 e01104c，前批已涵蓋 |
| #416 | 8ed8423da541 | 4 | `database/migrations/0146_drop_admin_sessions_auth_claims.sql`、`database/migrations/0147_drop_admin_users_feishu_union_id.sql` | 合併 6c6c9ea，前批已涵蓋 |
| #417 | aed7ac50f3ea | 2 | `packages/backend/src/notify/agent.ts`、`tests/agent-wake.test.ts` | 合併 df278f6，前批已涵蓋 |
| #418 | 716c5f99fc6f | 7 | `apps/web/server.ts`、`apps/web/tests/cache.test.ts` | 合併 84ed3a2，前批已涵蓋 |
| #419 | a7212680c088 | 3 | `database/migrations/0149_admin_sessions_auth_method_drop_check.sql`、`database/migrations/0150_admin_sessions_auth_method_add_check.sql` | 合併 f8fe46e，前批已涵蓋 |
| #420 | 0beb336d9ff0 | 1 | `AGENTS.md` | 合併 594c7ce，前批已涵蓋 |
| #421 | 303fa7e77808 | 2 | `packages/backend/src/operations/backup.ts`、`tests/backup-multipart.test.ts` | 合併 a600101，前批已涵蓋 |
| #422 | 7bf834c33df3 | 24 | `database/migrations/0151_publications_suppress_original.sql`、`packages/backend/src/admin/content.ts` | 合併 2184557，前批已涵蓋 |
| #423 | c75b19ac6e8a | 19 | `apps/api/src/routes/admin-auth.ts`、`apps/web/app/lib/admin.server.ts` | 合併 209417b，前批已涵蓋 |
| #424 | c3606733e46f | 26 | `.env.example`、`industry/prompts/rank-project-description.md` | 拒絕混入產業資料的補檔版，見 #426。 |
| #425 | a01e82c409bc | 28 | `.env.example`、`apps/worker/src/schedules.ts` | 拒絕混入評分提示的補檔版，見 #427。 |
| #426 | 90e241c97496 | 9 | `.env.example`、`packages/backend/src/operations/alerts.ts` | 延後靜默刊告警，需驗證補跑不重複發布。 |
| #427 | 6f6d13c1444a | 6 | `.env.example`、`apps/worker/src/schedules.ts` | 延後每日上限與模型時窗，需與回執預算一同驗證。 |
| #429 | 271a7b987801 | 5 | `.env.example`、`packages/backend/src/config.ts` | 合併 700f7c7，前批已涵蓋 |
| #430 | 65d63ff132f0 | 7 | `apps/web/app/lib/admin.server.ts`、`apps/web/app/routes/admin/layout.tsx` | 合併 6e4c692，前批已涵蓋 |
| #431 | 19724240fc4d | 7 | `scripts/eval-extract.ts`、`tests/api-error-logging.standalone.test.ts` | 合併 148d227，前批已涵蓋 |
| #432 | daad31c431b0 | 20 | `apps/web/app/routes/admin/source-new.tsx`、`apps/web/app/routes/admin/source.tsx` | 合併 909d8cb，前批已涵蓋 |
| #433 | bccb99ce47c2 | 6 | `packages/backend/src/modules.ts`、`packages/backend/src/operations/retention.ts` | 合併 ecc3cca，前批已涵蓋 |
| #434 | 71cdab4bb6e4 | 2 | `packages/backend/src/notify/feishu.ts`、`packages/backend/src/operations/alerts.ts` | 合併 a977870，前批已涵蓋 |
| #435 | 2d6bafa27aee | 16 | `scripts/eval-extract.ts`、`tests/analyze-kill.test.ts` | 合併 541c0fa，前批已涵蓋 |
| #436 | 63d26742fdcc | 3 | `apps/web/app/features/admin/ui.tsx`、`database/migrations/0153_drop_sources_first_party.sql` | 合併 cee2dbb，前批已涵蓋 |
| #437 | 65c038c730a4 | 1 | `scripts/seed.ts` | 合併 7b23e31，前批已涵蓋 |
| #438 | 57f72e99d070 | 8 | `database/migrations/0154_drop_stories_action.sql`、`database/migrations/0155_drop_stories_frame.sql` | 合併 adf92d1，前批已涵蓋 |
| #439 | 4ea1ddfb19e8 | 2 | `packages/backend/src/media/imgproxy.ts`、`tests/media-performance.test.ts` | 合併 eff4ce9，前批已涵蓋 |
| #440 | 3efa54a790b4 | 13 | `database/migrations/0162_drop_stories_latest.sql`、`database/migrations/0163_drop_story_digests_latest.sql` | 合併 7c3d557，前批已涵蓋 |
| #441 | e6a594230b04 | 12 | `apps/api/src/routes/static.ts`、`apps/web/app/features/admin/toast.tsx` | 合併 816159b，前批已涵蓋 |
| #442 | a7b6487bc60d | 19 | `apps/web/tests/local-state.test.ts`、`tests/admin-reads.test.ts` | 合併 3c44d42，前批已涵蓋 |
| #443 | 3c3cad150252 | 2 | `packages/backend/src/sources/rss.ts`、`tests/sources.standalone.test.ts` | 合併 ed4a838，前批已涵蓋 |
| #444 | a947dadb6bd4 | 3 | `apps/web/package.json`、`package-lock.json` | 合併 7fa763d，前批已涵蓋 |
| #445 | 2d2543bc5d33 | 6 | `apps/web/app/routes/admin/content-item.tsx`、`packages/backend/src/admin/content.ts` | 合併 fe46be3，前批已涵蓋 |
| #446 | dd2987761e45 | 2 | `database/migrations/0169_drop_selected_ledger_visible_at.sql`、`packages/backend/src/publication/publish.ts` | 合併 04a3d42，前批已涵蓋 |
| #447 | 48e024299079 | 2 | `packages/backend/src/lib/http-fetch.ts`、`packages/backend/src/providers/socialdata.ts` | 合併 0c6f287，前批已涵蓋 |
| #448 | d0f46a0b37e3 | 2 | `packages/backend/src/editorial/input.ts`、`tests/media-performance.test.ts` | 合併 7b446b1，前批已涵蓋 |
| #449 | f47a07e30cf5 | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` | 合併 4c6e9e1，前批已涵蓋 |
| #450 | d2422d86d8bb | 37 | `Dockerfile`、`apps/web/tests/web-server.ts` | 拒絕 OPCHOT 客製品牌、信源及 systemd 服務。 |
| #452 | 95797acc8d8b | 3 | `packages/backend/src/lib/http-fetch.ts`、`packages/backend/src/providers/socialdata.ts` | 合併 88b114d，前批已涵蓋 |
| #453 | d1db602938cd | 31 | `apps/web/app/components/shell/PhoneBar.tsx`、`apps/web/app/components/ui/Tabs.tsx` | 合併 5bd2965，前批已涵蓋 |
| #454 | 40fe8373f78c | 12 | `apps/web/app/features/feed/Filters.tsx`、`apps/web/app/lib/seo.ts` | 合併 e0554b6，前批已涵蓋 |
| #455 | f7bbeee056a7 | 2 | `README.md`、`docs/deploy.md` | 不新增未採用的 OpenDesign Go 部署範例。 |
| #456 | 92015515f4cd | 13 | `apps/web/app/routes/admin/models.tsx`、`packages/backend/src/admin/content.ts` | 合併 529d3e3，前批已涵蓋 |
| #457 | f28ecc3596f7 | 69 | `apps/api/src/routes/agent.ts`、`apps/api/src/routes/mcp.ts` | 合併 9cffdf6，前批已涵蓋 |
| #458 | ea6acdf91a67 | 1 | `.github/workflows/check.yml` | 合併 eebe155，前批已涵蓋 |
| #459 | c2658ea4763d | 1 | `tests/model-failover.test.ts` | 合併 4c0de98，前批已涵蓋 |
| #460 | 7ed5b1963c6b | 2 | `packages/backend/src/reports/correct.ts`、`tests/category-corrections.test.ts` | 合併 1f746d6，前批已涵蓋 |
| #461 | b9ffc88d5171 | 3 | `README.en.md`、`README.ja.md` | 合併 aec61a4，前批已涵蓋 |
| #462 | 31894da09db8 | 2 | `packages/backend/src/operations/alerts.ts`、`tests/alerts.test.ts` | 合併 6fa2845，前批已涵蓋 |
| #463 | c80b3b8d4f3a | 11 | `packages/backend/src/content/materials.ts`、`packages/backend/src/lib/url.ts` | 合併 6f96144，前批已涵蓋 |
| #464 | ad822c40f40c | 1 | `tests/events.test.ts` | 合併 13f8602，前批已涵蓋 |
| #465 | dec8eaf4e02c | 1 | `scripts/eval-extract.ts` | 合併 cf0b73e，前批已涵蓋 |
| #466 | 52e2c32b303b | 4 | `tests/architecture.test.ts`、`tests/source-debt.ts` | 合併 6aa93e9，前批已涵蓋 |
| #467 | 4d2e3c4bb32c | 79 | `apps/web/app/app.css`、`apps/web/app/components/shell/PhoneBar.tsx` | 合併 24a8147，前批已涵蓋 |
| #468 | 53104ab482f8 | 19 | `Dockerfile`、`docker-compose.override.yml` | 延後 Trending 模組，未選用該信源與快照遷移。 |
| #469 | c4fbb76622a0 | 44 | `apps/web/tests/article-outline.test.ts`、`apps/web/tests/cache.test.ts` | 合併 9139ad3，前批已涵蓋 |
| #470 | 3a980a028b91 | 43 | `apps/web/app/app.css`、`apps/web/app/components/shell/PhoneBar.tsx` | 合併 1e7cc02，前批已涵蓋 |
| #471 | 7faae88f9ecc | 7 | `apps/web/tests/navigation-performance.test.ts`、`tests/architecture.test.ts` | 合併 dd81a99，前批已涵蓋 |
| #472 | bcda715d128b | 8 | `database/migrations/0184_publications_suppressed_body_summary.sql`、`packages/backend/src/editorial/translate.ts` | 合併 f3d7c29，前批已涵蓋 |
| #473 | f95047930975 | 1 | `tests/media-performance.test.ts` | 合併 b6bb047，前批已涵蓋 |
| #474 | 5574baf5559f | 2 | `packages/backend/src/operations/alerts.ts`、`tests/alerts.test.ts` | 合併 2776be6，前批已涵蓋 |
| #475 | 8632c1a28c93 | 8 | `apps/web/tests/cache.test.ts`、`tests/architecture.test.ts` | 合併 34646eb，前批已涵蓋 |
| #476 | 6c2799f54b62 | 26 | `apps/api/src/routes/feedback.ts`、`apps/api/src/routes/mcp.ts` | 合併 6f01a81，前批已涵蓋 |
| #477 | e737106fcb99 | 2 | `packages/backend/src/operations/alerts.ts`、`tests/alerts.test.ts` | 合併 a1fbcb4，前批已涵蓋 |
| #479 | 3ba66794c8f9 | 2 | `packages/backend/src/lib/text.ts`、`tests/text.standalone.test.ts` | 合併 645e4db，前批已涵蓋 |
| #480 | 4eab49cb6694 | 2 | `packages/backend/src/events/group.ts`、`tests/events.test.ts` | 合併 005bd78，前批已涵蓋 |
| #482 | 6ed5ae23659c | 3 | `docs/sources.md`、`packages/backend/src/sources/json-list.ts` | 合併 1dcf1db，前批已涵蓋 |
| #483 | f72d5160c113 | 4 | `apps/web/app/components/shell/MoreMenu.tsx`、`apps/web/app/components/shell/Sidebar.tsx` | 合併 4e03f81，前批已涵蓋 |
| #484 | 01a974ed18f3 | 4 | `apps/web/app/components/shell/FontSelect.tsx`、`apps/web/app/components/shell/MoreMenu.tsx` | 合併 9bad98b，前批已涵蓋 |
| #486 | dd35ea03ee30 | 4 | `docs/deploy.md`、`package-lock.json` | 合併 65c6550，前批已涵蓋 |
| #487 | 74b4acd7670e | 5 | `packages/backend/src/admin/sources.ts`、`packages/backend/src/sources/collect.ts` | 延後 Google News 解碼，新增出網路徑須先驗證代理及私網防護。 |
| #488 | 49bcee36dcfa | 104 | `apps/web/app/components/shell/Chrome.tsx`、`apps/web/app/components/shell/FontSelect.tsx` | 合併 59c3d52，前批已涵蓋 |
| #489 | f52dcc421d8a | 8 | `apps/web/app/components/shell/Sidebar.tsx`、`apps/web/app/components/shell/TabBar.tsx` | 合併 bc57d79，前批已涵蓋 |
| #490 | 5b2e0d0a83af | 34 | `apps/api/src/routes/site.ts`、`apps/web/app/features/feed/ReadingGroup.tsx` | 合併 5a245e1，見第 1 筆 |
| #491 | f83b11a32267 | 5 | `apps/web/app/lib/i18n.ts`、`packages/backend/src/editorial/english.ts` | 合併 81056ac，見第 2 筆 |
| #492 | 423bb8490ba4 | 20 | `apps/web/app/components/icons.tsx`、`apps/web/app/components/shell/EnglishHint.tsx` | 合併 7266c0f，見第 3 筆 |
| #493 | fd8d73fe1ec7 | 4 | `industry/prompts/translate-copy-en.md`、`packages/backend/src/editorial/english.ts` | 合併 a5b7123，見第 4 筆 |
| #494 | 5ef4ad136d6b | 1 | `packages/contracts/src/site-config.ts` | 合併 eeb306a，見第 5 筆 |
| #495 | 8778464f167b | 12 | `apps/api/src/routes/feeds.ts`、`apps/web/app/features/agent/panels.tsx` | 合併 b3e1378，見第 6 筆 |
| #496 | 9f604eafda01 | 4 | `apps/web/app/features/agent/panels.tsx`、`apps/web/tests/report-discovery.test.ts` | 合併 bae95ec，見第 7 筆 |
| #497 | 00f58e1620e5 | 11 | `apps/api/src/routes/agent.ts`、`apps/api/src/routes/mcp.ts` | 合併 abd8ae6，見第 8 筆 |
| #498 | 9696a4e18038 | 12 | `apps/api/src/routes/og.ts`、`apps/web/app/features/item/PosterSheet.tsx` | 合併 64dea9a，見第 9 筆 |
| #499 | 1fd8d46f71b4 | 2 | `apps/web/app/features/agent/panels.tsx`、`apps/web/tests/report-discovery.test.ts` | 合併 7b6db10，見第 10 筆 |
| #500 | 40f2fe71afe9 | 6 | `apps/api/src/routes/og.ts`、`packages/backend/src/media/og.ts` | 合併 61f9ae8，見第 11 筆 |
| #501 | 652ea5df5bc0 | 18 | `apps/api/src/routes/site.ts`、`apps/web/app/components/shell/LanguageSwitch.tsx` | 合併 436a70f，見第 12 筆 |
| #502 | 7e2d812c5797 | 2 | `packages/backend/src/publication/agent.ts`、`packages/backend/src/publication/pool.ts` | 合併 eda0842，見第 13 筆 |
| #503 | 2d986515c56f | 4 | `apps/web/app/features/feed/Filters.tsx`、`apps/web/app/lib/seo.ts` | 合併 964d4be，見第 14 筆 |
| #504 | 617cc3552f83 | 1 | `database/migrations/0189_story_signals_article_idx.sql` | 合併 0fd505a，見第 15 筆 |
| #505 | 8b477bdc214b | 2 | `database/migrations/0190_reports_daily_items_idx.sql`、`packages/backend/src/publication/reports.ts` | 合併 2184634，見第 16 筆 |
| #506 | 59957ba906a0 | 4 | `packages/backend/src/editorial/english.ts`、`packages/backend/src/publication/hot.ts` | 合併 ff90c34，見第 17 筆 |
| #507 | 0daab8129155 | 13 | `apps/web/app/features/report/ReportLayout.tsx`、`apps/web/app/features/report/ReportNav.tsx` | 合併 1dc5340，見第 18 筆 |
| #508 | 57c0bb769ec8 | 3 | `packages/backend/src/modules.ts`、`packages/backend/src/publication/sitemap.ts` | 合併 bcfd8e6，見第 19 筆 |
| #509 | 225e93be0f7b | 9 | `packages/backend/src/admin/content.ts`、`packages/backend/src/editorial/analyze.ts` | 合併 5758564，見第 20 筆 |
| #510 | 018db3e839c4 | 2 | `packages/backend/src/admin/models.ts`、`packages/backend/src/providers/prices.ts` | 合併 1602440，見第 21 筆 |
| #511 | 91ea74f4678a | 3 | `database/migrations/0191_english_copy_names_idx.sql`、`packages/backend/src/editorial/english.ts` | 合併 fbf3957，見第 22 筆 |
| #512 | 7a6a5593c239 | 7 | `database/migrations/0192_fetch_runs_running.sql`、`database/migrations/0193_job_runs_running.sql` | 合併 6cafe77，見第 23 筆 |
| #513 | adbe168470a7 | 8 | `apps/api/src/routes/og.ts`、`apps/web/app/app.css` | 合併 3e5c210，見第 24 筆 |
| #514 | 8584e74dd898 | 57 | `apps/api/src/routes/agent.ts`、`apps/api/src/routes/feeds.ts` | 合併 fff6771，見第 25 筆 |
| #515 | c09982c9aae5 | 14 | `apps/api/src/routes/site.ts`、`apps/web/app/components/shell/Sidebar.tsx` | 合併 7e701d8，見第 26 筆 |
| #517 | 897e0fb3ad3b | 2 | `packages/backend/src/operations/alerts.ts`、`tests/alerts.test.ts` | 合併 72b0483，見第 27 筆 |
| #518 | 7825f8de99d5 | 48 | `apps/web/app/app.css`、`apps/web/app/components/icons.tsx` | 合併 c7c2531，見第 28 筆 |
| #519 | 941c871ddefb | 8 | `apps/web/app/components/shell/Chrome.tsx`、`apps/web/app/components/shell/Sidebar.tsx` | 合併 f9216dd，見第 29 筆 |
| #520 | 0b9a9673e580 | 58 | `apps/web/app/app.css`、`apps/web/app/components/shell/Chrome.tsx` | 合併 5a59b8e，見第 30 筆 |
| #521 | 519ae440d34d | 3 | `packages/backend/src/publication/pool.ts`、`packages/backend/src/publication/v1.ts` | 合併 5ffe226，見第 31 筆 |
| #522 | a2f02deaff4c | 3 | `apps/web/app/components/shell/Sidebar.tsx`、`apps/web/app/components/shell/nav.ts` | 合併 225b601，見第 32 筆 |
| #523 | 93c4eec53999 | 4 | `apps/web/app/features/feed/DayList.tsx`、`apps/web/app/features/feed/FeedItem.tsx` | 合併 efd08df，見第 33 筆 |
| #524 | 46e4c0e535be | 1 | `apps/web/app/components/ui/MentionText.tsx` | 改追正式 e4b3ba3 的網址換行，併介面驗收。 |
| #525 | e39138a88805 | 14 | `apps/api/src/routes/media.ts`、`apps/web/app/features/item/ArticleBody.tsx` | 合併 97e1f93，見第 34 筆 |
| #526 | 168a8ffa1d6a | 6 | `apps/api/src/routes/site.ts`、`apps/web/app/lib/local-state.ts` | 合併 6d3c06f，見第 35 筆 |
| #527 | 2f8c8a14a06a | 1 | `packages/backend/src/events/copy.ts` | 合併 d7db3ee，見第 36 筆 |
| #528 | 2f1b17654e59 | 2 | `apps/web/app/features/changelog/text.tsx`、`apps/web/app/routes/changelog.tsx` | 合併 64c7b42，見第 37 筆 |
| #529 | 0bd41a1ff63c | 3 | `apps/web/app/components/ui/TopicLinks.tsx`、`apps/web/app/routes/item.tsx` | 合併 56fcd19，見第 38 筆 |
| #530 | 5386a45331b4 | 5 | `apps/api/src/routes/agent.ts`、`apps/api/src/routes/mcp.ts` | 合併 82c8f61，見第 39 筆 |
| #531 | a7c8fa1c7457 | 3 | `apps/api/src/routes/feeds.ts`、`packages/backend/src/publication/feeds.ts` | 合併 1f58a6e，見第 40 筆 |
| #532 | 0af421d70921 | 1 | `apps/web/app/components/ui/FilterSearch.tsx` | 合併 cfbe6b8，見第 41 筆 |
| #533 | 4e336d56d811 | 7 | `apps/web/app/components/shell/PhoneBar.tsx`、`apps/web/app/components/shell/TabBar.tsx` | 合併 73773f3，見第 42 筆 |
| #534 | e247f09d7b71 | 2 | `apps/web/server.ts`、`apps/web/tests/cache.test.ts` | 合併 f83f02a，見第 43 筆 |
| #535 | edfd3dc6756a | 1 | `tests/architecture.test.ts` | 合併 85e00a8，見第 44 筆 |
| #536 | bb1356365f6c | 2 | `tests/topic-fixtures.ts`、`tests/topics-withdrawal.test.ts` | 合併 4f36431，見第 45 筆 |
| #537 | b4f5e3067517 | 3 | `packages/backend/src/operations/grouping.ts`、`packages/backend/src/operations/recover.ts` | 合併 7edccfc，見第 46 筆 |
| #538 | 849ef638c649 | 1 | `tests/architecture.test.ts` | 合併 7711f7a，見第 47 筆 |
| #539 | b33a695e2032 | 8 | `packages/backend/src/notify/feishu.ts`、`packages/backend/src/operations/alerts.ts` | 合併 78ed666，見第 48 筆 |
| #540 | 18bde86bb51c | 41 | `apps/api/src/http/respond.ts`、`apps/api/src/routes/agent.ts` | 合併 6d6350c，見第 49 筆 |
| #541 | c9a19b21e2cd | 163 | `apps/api/src/app.ts`、`apps/api/src/http/respond.ts` | 合併 91a1f49，見第 50 筆 |
| #542 | 3bd544548eff | 2 | `packages/backend/src/sources/dates.ts`、`tests/source-dates.standalone.test.ts` | 合併 8a346f4，見第 53 筆 |
| #543 | 6a7b7bf54bc5 | 2 | `packages/backend/src/sources/dates.ts`、`tests/source-dates.standalone.test.ts` | 合併 646f402，見第 55 筆 |
| #544 | 0c7ea29cd278 | 1 | `docs/sources.md` | 合併 9508667，見第 61 筆 |
| #545 | 74d2af6d67d9 | 2 | `packages/backend/src/sources/rss.ts`、`tests/sources.standalone.test.ts` | 合併 b61982f，見第 68 筆 |
| #546 | 7c66c46d8138 | 1 | `apps/web/app/routes/item.tsx` | 合併 0e01bf2，見第 56 筆 |
| #547 | 6254a68aba30 | 5 | `apps/web/app/components/BrandMark.tsx`、`apps/web/app/entry.server.tsx` | 合併 5cdd967，見第 57 筆 |
| #548 | 94783f266b1b | 1 | `apps/web/app/routes/feedback.tsx` | 合併 dcbad08，見第 58 筆 |
| #549 | 14540278c2e0 | 3 | `apps/web/app/routes/item-original.tsx`、`apps/web/app/routes/item.tsx` | 合併 7e93ac4，見第 59 筆 |
| #550 | 12a8da11bab7 | 1 | `apps/web/app/features/agent/panels.tsx` | 合併 716878b，見第 60 筆 |
| #551 | 30fe01b7d06c | 1 | `README.md` | 不為第三方站點增加背書。 |
| #552 | 77a5f2649662 | 2 | `packages/backend/src/lib/text.ts`、`tests/text.standalone.test.ts` | 合併 4897ab0，見第 72 筆 |
| #553 | 6176be30ba92 | 3 | `packages/backend/src/content/extract.ts`、`packages/backend/src/providers/jina.ts` | 合併 be06cec，見第 73 筆 |
| #554 | b2eb30a36e03 | 1 | `apps/web/package.json` | 已由 fork 5d99003 採用 8.5.1。 |
| #555 | 67c6a415dcbb | 3 | `apps/web/package.json`、`package-lock.json` | 合併 360273b，見第 79 筆 |
| #556 | d78d12551351 | 8 | `database/migrations/0194_receipts_autovacuum.sql`、`packages/backend/src/operations/backup.ts` | 合併 75b6897，見第 74 筆 |
| #557 | b4a5c001b3c1 | 27 | `database/migrations/0195_publications_searchable_updated_idx.sql`、`database/migrations/0196_publications_blocked_idx.sql` | 合併 79f3a9e，見第 75 筆 |
| #559 | e9852d5918e8 | 2 | `apps/web/app/routes/report-latest.tsx`、`apps/web/tests/navigation-performance.test.ts` | 合併 2f3413b，見第 77 筆 |
| #560 | 9907d48d4fd0 | 4 | `database/migrations/0198_publications_updated_idx.sql`、`packages/backend/src/publication/publish.ts` | 合併 af060f2，見第 76 筆 |
| #561 | e939cc8d95ea | 1 | `package-lock.json` | 合併 666a67a，見第 80 筆 |
| #562 | 283f81af7aab | 2 | `packages/backend/src/content/sanitize.ts`、`tests/sources.standalone.test.ts` | 合併 6080d6b，見第 90 筆 |
| #563 | 473663a3335a | 1 | `AGENTS.md` | 合併 a4af5ac，見第 91 筆 |
| #564 | 72d95edf43f7 | 7 | `apps/web/app/features/item/ItemChrome.tsx`、`apps/web/app/routes/item.tsx` | 合併 b86cd84，見第 92 筆 |
| #566 | 4689a70768e3 | 7 | `packages/backend/src/events/relate.ts`、`packages/backend/src/providers/receipts.ts` | 合併 0389b27，見第 93 筆 |
| #567 | 03d04726a93c | 2 | `packages/backend/src/sources/json-list.ts`、`tests/sources.standalone.test.ts` | 合併 66a7a84，見第 94 筆 |
| #568 | 7dac6253691b | 1 | `apps/web/app/components/ui/MentionText.tsx` | 合併 e4b3ba3，見第 95 筆 |
| #569 | d025578743c6 | 2 | `package-lock.json`、`packages/backend/package.json` | 合併 b3c2350，見第 97 筆 |
| #571 | a42a8d2f194c | 2 | `.github/workflows/check.yml`、`package.json` | 合併 9e04fd5，見第 98 筆 |
| #572 | 38dffcf7c8e5 | 1 | `tests/import-graph.ts` | 合併 536bc75，見第 99 筆 |
| #573 | 7bec7fdd4046 | 6 | `packages/backend/src/operations/alerts.ts`、`packages/backend/src/sources/collect.ts` | 合併 c7d99c7，見第 100 筆 |
| #574 | 8b1b39bd70dd | 8 | `apps/api/src/main.ts`、`apps/worker/src/schedules.ts` | 合併 dc395fe，見第 101 筆 |
| #575 | a4be0262cdad | 2 | `apps/api/src/media-main.ts`、`apps/web/tests/timeline-unread.test.ts` | 合併 16b55cd，見第 102 筆 |
| #576 | c3ab6d609e97 | 2 | `packages/backend/src/publication/pool.ts`、`packages/backend/src/publication/search-index.ts` | 合併 e7af599，見第 103 筆 |
| #577 | e45525c0b7aa | 11 | `apps/api/src/routes/site.ts`、`apps/api/src/routes/v1.ts` | 合併 8900354，見第 104 筆 |
| #578 | 06eb91124e7a | 21 | `apps/api/src/app.ts`、`apps/api/src/http/origin-cache.ts` | 合併 91f91e7，見第 105 筆 |
| #579 | 5b43f2684ad2 | 7 | `apps/worker/src/schedules.ts`、`packages/backend/src/sources/collect.ts` | 合併 ebebcf7，見第 106 筆 |
| #580 | bfb93abced8b | 20 | `packages/backend/src/lib/cache-notify.ts`、`packages/backend/src/lib/cache.ts` | 合併 75e0639，見第 107 筆 |
| #581 | 9908b37e2216 | 31 | `apps/api/src/app.ts`、`apps/api/src/http/origin-cache.ts` | 合併 b1a64a8，見第 108 筆 |
| #582 | 9eec17270019 | 43 | `apps/worker/src/main.ts`、`apps/worker/src/schedules.ts` | 合併 ccd6b87，見第 109 筆 |
| #583 | 7d41ef8bfc46 | 13 | `apps/api/src/app.ts`、`apps/api/src/media-main.ts` | 合併 2a3fd61，見第 110 筆 |
| #584 | 27188ab17826 | 18 | `.env.example`、`apps/web/app/entry.server.tsx` | 合併 fafdb65，見第 112 筆 |
| #585 | 03115ed267e0 | 52 | `database/migrations/0226_drop_pool_search_direct_trgm_idx.sql`、`database/migrations/0227_drop_pool_search_body_trgm_idx.sql` | 合併 47cbc38，見第 113 筆 |
| #586 | d3234110a741 | 2 | `tests/architecture.test.ts`、`tests/databases.ts` | 合併 3e80a29，見第 114 筆 |
| #587 | 96469c73b2c3 | 5 | `packages/backend/src/events/related.ts`、`packages/contracts/src/response-cache.ts` | 合併 c40be54，見第 115 筆 |
| #588 | 76fa4f29e039 | 1 | `tests/events.test.ts` | 合併 8fdfcd7，見第 116 筆 |
| #589 | 4c1aee2778e2 | 1 | `apps/web/app/components/shell/MoreMenu.tsx` | 合併 a648d32，見第 118 筆 |
| #590 | a69df8a1e353 | 1 | `.github/workflows/check.yml` | 合併 a1f1db8，見第 117 筆 |
| #591 | 1d2dbcf852f9 | 4 | `packages/backend/src/jobs/notify.ts`、`packages/backend/src/notify/feishu.ts` | 合併 4a0641f，見第 119 筆 |
| #595 | 90d823875984 | 4 | `apps/web/app/app.css`、`apps/web/app/components/shell/EnglishHint.tsx` | 合併 fe1e162，見第 120 筆 |
| #596 | fb356d38397f | 4 | `industry/taxonomy.ts`、`packages/backend/src/reports/edition.ts` | 合併 692410d，見第 121 筆 |
| #597 | c59e4701be89 | 17 | `apps/web/app/features/report/ReportPaper.tsx`、`apps/web/app/features/report/format.ts` | 合併 531c3c5，見第 122 筆 |
| #598 | c5e4232319eb | 15 | `apps/api/src/routes/site.ts`、`apps/web/app/features/feed/FeedItem.tsx` | 合併 e6b3424，見第 123 筆 |
| #599 | 61e4efc16ef8 | 4 | `packages/backend/src/notify/deliver.ts`、`packages/backend/src/notify/selected-content.ts` | 合併 d1d647e，見第 124 筆 |
| #600 | 3382dcb6556c | 5 | `packages/backend/src/events/group.ts`、`packages/backend/src/events/recall.ts` | 合併 4edffe3，見第 125 筆 |
| #601 | dead220a9995 | 11 | `apps/api/src/routes/site.ts`、`apps/web/app/features/item/StoryFollowups.tsx` | 合併 dc0585f，見第 126 筆 |
| #602 | 9669b01ae84a | 12 | `apps/api/src/routes/site.ts`、`apps/web/app/features/feed/DayList.tsx` | 合併 69cc726，見第 127 筆 |
| #603 | 324386438f35 | 10 | `apps/api/src/routes/site.ts`、`apps/web/app/lib/api.server.ts` | 合併 4e185fb，見第 128 筆 |
| #604 | b673b0b4e790 | 3 | `packages/backend/src/content/readable.ts`、`packages/backend/src/content/sanitize.ts` | 合併 6e86e3f，見第 129 筆 |
| #605 | 38700ea0ca83 | 6 | `.env.example`、`apps/worker/src/schedules.ts` | 合併 17bc9f0，見第 131 筆 |
| #607 | 797f04f744e5 | 3 | `apps/web/tests/cache-serving.test.ts`、`packages/contracts/src/http-cache.ts` | 合併 34098cc，見第 132 筆 |
| #608 | f906cd707a2e | 14 | `database/migrations/0266_article_discoveries_source_discovered_idx.sql`、`packages/backend/src/content/readable.ts` | 合併 9487c34，見第 133 筆 |
| #609 | 6e4a4f759f14 | 1 | `packages/backend/src/lib/http-fetch.ts` | 合併 bb681bf，見第 134 筆 |
| #610 | 2c2cab0bdabb | 1 | `tests/agent-wake.test.ts` | 合併 07b3630，見第 135 筆 |
| #611 | 50539af36da6 | 3 | `packages/backend/src/modules.ts`、`packages/backend/src/sources/config-keys.ts` | 合併 8ab8f8b，見第 136 筆 |
| #612 | 00ffa24953a7 | 51 | `.env.example`、`apps/worker/src/schedules.ts` | 合併 2c678fa，見第 138 筆 |
| #613 | b25d35e32869 | 72 | `apps/api/src/http/origin-cache.ts`、`apps/api/src/http/respond.ts` | 合併 cf1609c，見第 139 筆 |
| #614 | cced5fcaa7aa | 4 | `industry/taxonomy.ts`、`packages/backend/src/events/graph.ts` | 合併 3c94e20，見第 140 筆 |
| #615 | 53eb1ff9ba51 | 32 | `apps/api/src/routes/site.ts`、`apps/api/src/routes/static.ts` | 合併 dbc3681，見第 141 筆 |
| #616 | c0a1324ed250 | 14 | `apps/api/src/routes/site.ts`、`apps/web/app/components/shell/Sidebar.tsx` | 合併 9122943，見第 142 筆 |
| #617 | e4972380e84a | 2 | `packages/backend/src/editorial/policy.ts`、`packages/backend/src/editorial/translate.ts` | 合併 c062ef7，見第 143 筆 |
| #618 | e4e90143acc7 | 12 | `apps/api/src/http/english-demand.ts`、`apps/api/src/routes/site.ts` | 合併 c106491，見第 144 筆 |
| #619 | fabfa5c4a563 | 11 | `apps/api/src/http/origin-cache.ts`、`apps/web/app/lib/ssr-cache.server.ts` | 合併 64de363，見第 145 筆 |
| #620 | 3b4bb5860f9e | 16 | `packages/backend/src/admin/retention.ts`、`packages/backend/src/content/extract.ts` | 合併 6d184a3，見第 146 筆 |
| #621 | 3bdf059d852f | 8 | `packages/backend/src/content/materials.ts`、`packages/backend/src/operations/retention.ts` | 合併 2e6c310，見第 147 筆 |
| #622 | fbfc5bfc616e | 15 | `database/migrations/0285_publications_stripped_images.sql`、`packages/backend/src/editorial/analyze.ts` | 合併 1ca1e92，見第 148 筆 |
| #623 | e93c6fa1e3bd | 16 | `industry/prompts/prefilter.md`、`industry/prompts/rules-structure.md` | 合併 35ba3a2，見第 149 筆 |
| #624 | 42d2096219b8 | 9 | `packages/backend/src/editorial/english.ts`、`packages/backend/src/lib/cache-notify.ts` | 合併 8e30d45，見第 150 筆 |
| #626 | ca7174fc6763 | 4 | `apps/web/app/components/shell/Chrome.tsx`、`apps/web/app/components/ui/Page.tsx` | 合併 727dde4，見第 151 筆 |
| #627 | 5d422ab58597 | 14 | `apps/web/tests/article-outline.test.ts`、`database/migrations/0286_media_displays.sql` | 合併 4b38469，見第 152 筆 |
| #628 | 7d876b1e3cbc | 44 | `.env.example`、`README.en.md` | 合併 5effb33，見第 154 筆 |
| #629 | 9a1fcd693b34 | 30 | `.env.example`、`apps/api/src/routes/mcp.ts` | 合併 727d1d2，見第 156 筆 |
| #630 | 6487f4a1fac8 | 6 | `apps/api/src/main.ts`、`apps/worker/src/main.ts` | 合併 3db75d7，見第 157 筆 |
| #631 | c135c81a2a6e | 34 | `apps/worker/src/main.ts`、`apps/worker/src/schedules.ts` | 合併 da3fb0e，見第 158 筆 |
| #632 | 273e61492579 | 18 | `packages/backend/src/content/extract.ts`、`packages/backend/src/content/readable.ts` | 合併 0b10a0b，見第 159 筆 |
| #633 | 8b2f81767315 | 64 | `.env.example`、`README.en.md` | 合併 721fba8，見第 161 筆 |
| #634 | 3d5184392b20 | 14 | `apps/web/app/features/about/SignalRiver.canvas.ts`、`apps/web/app/features/about/SignalRiver.tsx` | 合併 5f929f3，見第 162 筆 |
| #635 | 5c197ed652fa | 29 | `.env.example`、`.github/workflows/check.yml` | 合併 bac8245，見第 164 筆 |
| #636 | ebab01b41e76 | 7 | `apps/api/src/app.ts`、`apps/api/src/http/l0-snapshots.ts` | 合併 f1f8f7f，見第 165 筆 |
| #637 | f1992243e9c0 | 1 | `packages/backend/src/jobs/sources.ts` | 合併 ea64424，見第 166 筆 |
| #638 | aec326ba9cbc | 1 | `packages/backend/src/publication/search-index.ts` | 合併 6376503，見第 167 筆 |
| #639 | 3ed29c12cc73 | 3 | `packages/backend/src/content/extract.ts`、`packages/backend/src/content/web-page.ts` | 合併 9c15365，見第 168 筆 |
| #640 | 2095a10daef6 | 3 | `apps/web/app/components/shell/MoreMenu.tsx`、`apps/web/app/components/shell/Sidebar.tsx` | 合併 979f751，見第 169 筆 |
| #641 | 71eb716dca7a | 9 | `packages/backend/src/jobs/queue.ts`、`packages/backend/src/modules.ts` | 合併 29d2a6c，見第 170 筆 |
| #642 | 31585aa647e0 | 6 | `apps/api/src/routes/site.ts`、`apps/web/app/routes/topic.tsx` | 合併 8c9cc63，見第 171 筆 |
| #643 | 21a80773ebb1 | 6 | `apps/api/src/http/l0-snapshots.ts`、`packages/backend/src/publication/items.ts` | 合併 3a113c4，見第 172 筆 |
| #644 | ae55425072a3 | 4 | `packages/backend/src/lib/http-fetch.ts`、`packages/backend/src/providers/llm.ts` | 合併 0b8a069，見第 173 筆 |
| #645 | 05d5514e52e3 | 8 | `apps/api/src/http/l0-snapshots.ts`、`apps/web/app/routes/all.tsx` | 合併 74d5d6d，見第 174 筆 |
| #646 | adfd51b169e6 | 3 | `packages/backend/src/lib/image-url.ts`、`packages/backend/src/media/images.ts` | 合併 7cfd17b，見第 175 筆 |
| #647 | 60bb363a04ae | 2 | `apps/web/app/features/feed/DayList.tsx`、`apps/web/tests/navigation-performance.test.ts` | 合併 cbf5c6d，見第 176 筆 |
| #648 | 2ff747f40b92 | 2 | `packages/backend/src/notify/selected-content.ts`、`tests/x-original-posts.test.ts` | 合併 e6df5b0，見第 177 筆 |
| #649 | 31c87a952536 | 1 | `packages/backend/src/reports/edition.ts` | 合併 7ea6cb7，見第 178 筆 |
| #650 | dcbdc20a03c2 | 5 | `packages/backend/src/operations/alerts.ts`、`packages/backend/src/providers/llm.ts` | 合併 8ed8c35，見第 179 筆 |
| #652 | 9caa0f4e0f12 | 2 | `deploy/Caddyfile`、`docs/deploy.md` | 合併 c2a92eb，見第 181 筆 |
| #653 | 97224dad7fd4 | 2 | `.env.example`、`docs/deploy.md` | 合併 8070719，見第 183 筆 |
| #654 | e240c3ac13ad | 2 | `packages/backend/src/sources/collect.ts`、`tests/source-uses.test.ts` | 合併 34f6e90，見第 184 筆 |
| #656 | ea1096fb56ac | 6 | `apps/api/src/http/web.ts`、`apps/web/app/entry.server.tsx` | 合併 54fab74，見第 185 筆 |
| #657 | 76612ff861c5 | 2 | `apps/web/app/lib/motion.ts`、`apps/web/tests/motion.test.ts` | 合併 5451b31，見第 186 筆 |
| #658 | 2052d352f982 | 2 | `apps/web/app/components/shell/nav.ts`、`packages/contracts/src/i18n.ts` | 合併 05e5287，見第 187 筆 |
| #659 | 5c325af34855 | 2 | `apps/web/app/lib/local-state.ts`、`apps/web/tests/local-state.test.ts` | 合併 5cfb1ab，見第 188 筆 |
| #660 | ec47cac6137f | 4 | `packages/backend/src/sources/config-keys.ts`、`packages/backend/src/sources/json-list.ts` | 合併 5929a22，見第 189 筆 |
| #661 | c8fa84061dbf | 2 | `apps/web/app/lib/restore.ts`、`apps/web/tests/restore.test.ts` | 合併 401fe63，見第 190 筆 |
| #662 | c6fd13ff02ed | 2 | `packages/backend/src/content/materials.ts`、`packages/backend/src/modules.ts` | 合併 3e1abc0，見第 191 筆 |
| #664 | 6fe2e267d33b | 2 | `industry/taxonomy.ts`、`packages/backend/src/reports/edition.ts` | 合併 a1f5634，見第 192 筆 |
| #665 | e27ef73cab6d | 1 | `docs/deploy.md` | 合併 3d7826e，見第 193 筆 |
| #666 | 4ef9e6fc02bd | 2 | `apps/web/app/components/ui/IntentLink.tsx`、`apps/web/tests/navigation-performance.test.ts` | 合併 dcdf674，見第 194 筆 |
| #667 | 1d0fc141970c | 2 | `apps/web/package.json`、`package-lock.json` | 合併 c6d182c，見第 197 筆 |
| #668 | 638970d1da5d | 6 | `apps/web/app/features/agent/module-parts.ts`、`apps/web/app/modules.ts` | 合併 bc7ef55，見第 195 筆 |
| #669 | 2a6c6c01f3f2 | 2 | `packages/backend/src/publication/llms.ts`、`packages/contracts/src/mentions.ts` | 合併 b62184c，見第 196 筆 |
| #670 | e1d93cbc5313 | 1 | `package-lock.json` | 合併 9b46dcd，見第 198 筆 |
| #671 | 51b02689031b | 3 | `packages/backend/src/lib/http-fetch.ts`、`packages/backend/src/media/images.ts` | 合併 b8563eb，見第 199 筆 |
| #672 | fbd7d384343b | 2 | `apps/api/src/http/web.ts`、`tests/web-error-logging.standalone.test.ts` | 合併 785c432，見第 200 筆 |
| #676 | 303f87917959 | 3 | `apps/web/app/lib/stream-compat.ts`、`apps/web/app/root.tsx` | 合併 dd225a9，見第 201 筆 |
| #677 | 050ccfe63267 | 5 | `apps/web/app/lib/stream-compat.ts`、`apps/web/app/root.tsx` | 合併 9577f42，見第 203 筆 |
| #678 | 58cf2ab9d751 | 8 | `apps/web/app/components/ui/Picture.tsx`、`apps/web/app/components/ui/SourceAvatar.tsx` | 合併 842f1ef，見第 204 筆 |
| #679 | 1ea90552b3eb | 6 | `apps/web/app/components/shell/PhoneBar.tsx`、`apps/web/app/components/shell/Sidebar.tsx` | 合併 d92458f，見第 205 筆 |
| #680 | ea94b0f2a560 | 4 | `apps/web/app/features/search/SearchOverlay.tsx`、`apps/web/app/lib/local-state.ts` | 合併 4d50103，見第 206 筆 |
| #682 | 4324a48c220d | 7 | `packages/backend/src/content/materials.ts`、`packages/backend/src/editorial/analyze.ts` | 合併 d1b852b，見第 209 筆 |

### 2026-11-25 歷史水位

最後審查：2026-11-25（commit 水位 `bc57d79`；本輪 103 筆為 6 adopt／85 defer／12 reject；PR／issue 庫存水位仍為 #383／#340，PR #375 已合併、從 open 追蹤移除，採納仍延後）。

本檔只記可執行結論。機器水位與 open PR head SHA 放在 [`tools/upstream_baseline.json`](../tools/upstream_baseline.json)。相同 SHA、狀態與庫存不重審；任一項變動才重新評估。

## 2026-11-25：固定範圍 103 筆審查（`7140b6f..bc57d79`）

接續 `67116b6`。文件授權阻礙已解除；已核對 Git 範圍含 103 個唯一 commit，逐筆檢查變更路徑、主要行為、測試與相依；裁決及原始 URL 全部列於 [DECISIONS.md](DECISIONS.md#2026-11-25上游-103-筆逐項裁決)。採納 6、延後 85、拒絕 12，沒有尚未分類的項目。延後觸發條件只列 [ROADMAP.md](../ROADMAP.md) G1–G10。本輪是採納決策審查；延後包沒有完成逐行安全稽核、整合或 runtime 驗證，不能拿本輪 gate 宣稱它們可上線。

```text
7140b6f（既有整合底）
  + 既有 fork 補丁
  + A1 代理 DNS 修正（4 commits）
  + A2 JSON 診斷修正（2 commits）
  = 本輪產品樹
bc57d79 = 已審查水位；其餘延後／拒絕未套用
```

### 採納與缺陷修復紀錄（2026-11-25）

| 組別 | 上游 commit | 修正／驗收 | fork 修復 commit |
|---|---|---|---|
| A1 | [a3e4349](https://github.com/KKKKhazix/AIHOT/commit/a3e4349)、[fe9be05](https://github.com/KKKKhazix/AIHOT/commit/fe9be05)、[23d3882](https://github.com/KKKKhazix/AIHOT/commit/23d3882)、[700f7c7](https://github.com/KKKKhazix/AIHOT/commit/700f7c7) | DoH 備援與顯式 hostname CONNECT；預設仍釘公網 IP，範例明載停用的 DNS 重綁風險。A／AAAA 任一回內網即拒絕，不能因另一查詢失敗切到公網備援。6 項本機代理回歸及 5 項 TLS／HTTP 協定回歸通過。測試及警示與功能同套計數，不宣稱純註解有獨立行為回歸。 | `42bf1c9`，2026-11-25 |
| A2 | [16c433f](https://github.com/KKKKhazix/AIHOT/commit/16c433f)、[1dcf1db](https://github.com/KKKKhazix/AIHOT/commit/1dcf1db) | itemsPath 錯誤顯示實際層級、鍵名及有界上游理由；null／純量不會使診斷本身丟 TypeError。保留現行擷取行為，只移植產品及對應測試，未覆蓋其他新版來源測試或文件。16 項信源 standalone 通過。 | `42bf1c9`，2026-11-25 |

### 修前失敗與修後通過

所有請求只進本機 fake 服務，不開外部採集、模型或通知。證據暫存本工作樹 `node_modules/.cache/upstream-review/`（ignored；重現方式及 exit code 如下，不依賴暫存檔可下載）。

- `node --import ./tests/standalone.ts --test --test-timeout=30000 tests/egress-proxy.standalone.test.ts tests/sources.standalone.test.ts`：先只加入新的 egress 測試、產品維持 `67116b6`，exit 1（hostname CONNECT、備援、內網拒絕回歸失敗）；套 A1 及初版 A2 後，同兩檔測試 exit 0，22/22。
- `node --import ./tests/standalone.ts --test --test-name-pattern='an internal answer still ends' tests/egress-proxy.standalone.test.ts`：在 a3e4349 及 23d3882 基礎、暫時反向還原 700f7c7 的產品 hunk，exit 1（測試未得到預期拒絕，已被另一 DNS 答案放行）；恢復 700f7c7 後全檔 exit 0，6/6。
- `node --import ./tests/standalone.ts --test --test-name-pattern='an items path that is not an array' tests/sources.standalone.test.ts`：只加 16c433f 測試時 exit 1（只有舊泛用錯誤）；套診斷後 exit 0。再加入 null 包體、保留 16c433f 產品時 exit 1（Object.keys(null) 的 TypeError）；套 1dcf1db 後全檔 exit 0，16/16。
- 這是同批採納的連續修前／修後驗證；fe9be05 的測試與 23d3882 的警示屬 A1 的必要配套，不把「加註解」另當產品缺陷。未從上游整檔覆蓋現有測試。

### 分岔、安全與範圍

- `reviewed_through` 推進至 bc57d79 僅表示裁決完成；`review_batch.integration_base` 保留 7140b6f，並保留 103 筆完整 SHA 分類。`DIVERGENCE.md` 登記未整合差異及既有 fork 補丁，不能因新增多列就聲稱全樹已合併。下次即使 behind 為 0，也必須依 ROADMAP 處理本批延後項，不能把它們遺忘。
- #375 合併產物 bb9a507 在本輪範圍內，鎖序後續由 863bc1a、45ebf34、69a9d5f 修訂。只保留最終方案為 G1 延後，不照舊 open head 重審；需要 PostgreSQL 的原子性、長鏈及大批向量回歸尚未執行。本輪環境沒有設定 DATABASE_URL，未為不採納的整包建新資料庫。
- 所有新增行的靜態掃描涵蓋 103 筆：未命中零寬／雙向字元、120 字以上 base64 或 40 空白夾載內容；執行 API 相關 12 處命中是工作 birth 檢查與測試 subprocess／債務掃描工具，均未移植或執行。不把未命中當成完整安全證明。
- 保留 Markdown 反斜線跳脫、HTTP 字串替換、全站登入限流、timelineAt、WebKit 導覽／outline 與百度 HTTPS／有界請求補丁；延後批次碰到這些檔案仍須逐項重驗。408d112／d342846 的四個解析套件版本已與 fork 相同，僅拒絕重複修改。
- 未修改 workflow，保留 713caec 的 push 篩選；未 push、未開 PR、未切換分支或修改其他工作樹。PR／issue／branch／tag／release 庫存未另外更新，舊日期記錄仍是歷史快照；本輪範圍固定為使用者指定 103 個 commit，不宣稱上游現在沒有其他更新。

### 交付驗證

完整 gate 初跑 exit 0（typecheck、SSR build、網頁 67/67、分岔契約 9/9、freshness 契約 2/2）。standalone 初跑 exit 1，291 項中 290 過、1 項 secure-proxy 失敗；聚焦診斷在本輪產品、以及僅將 egress-proxy.ts 暫時還原至 67116b6 的對照組，都得到 `ERR_INVALID_ARG_VALUE: options.servername`，Node.js 26 不接受 IP SNI。這不是本輪產品回歸：同一夾具用 DNS 名稱連到本機、保留憑證與 SNI 驗證後，`node --import ./tests/standalone.ts --test tests/outbound-protocol.standalone.test.ts` exit 0，5/5。依有界驗證規則只重跑失敗檔，不重跑其餘已過的 290 項；不宣稱最初 standalone 命令 exit 0。後續測試程序的 TEMP／TMP 明確指向工作樹內的 ignored 暫存目錄。TLS 夾具新增分岔已登記。最終 `pwsh -NoProfile -File tools/dev_check.ps1` exit 0：typecheck、SSR build、網頁 67/67、352 路徑分岔登記、分岔契約 9/9、freshness 契約 2/2。

不啟動網站、不做 production／外部服務驗證。產品、測試及 TLS 夾具修復 commit 為 `42bf1c9`（2026-11-25），已在上表回註；REVIEW.md 不在本輪允許修改範圍，本節兼作這次缺陷修復的 review 紀錄。

### 收尾自查（damage-report；僅自審）

1. 原問題：103 個唯一 commit 都有裁決與 URL，未分類為 0；審查水位與產品整合底分開記錄。
2. 驗證：兩組修正有修前失敗／修後通過；完整 gate 及 failed TLS 檔結果如上。延後包沒有資料庫、真實採集或上線驗證。
3. 新風險：顯式停用 DNS pinning 後代理會再解析；預設仍啟用，環境範例已說明限制。沒有改既有安全閥或付費入口。
4. 一致性：逐筆分類、水位、分岔及 ROADMAP 對帳；修前／修後證據不把被撤回的中間版本當採納。未改 workflow。
5. 使用者影響：交付在目前工作分支，未部署或 push；新的錯誤診斷及代理選項已寫在本紀錄與 .env.example，無其他使用方需外發通知。

還能怎麼優化：本輪無需追加；後續僅依 ROADMAP 已列觸發條件整合延後項，避免盲目整樹覆蓋。

## 2026-11-10 整樹採納（`cd424b0..7140b6f`）

fetch 確認的 main `8e02c95`（commit 水位已再推到 `7140b6f`，見下）：51 個 commit、118 個路徑、+4514／-483。做法同 2026-11-03：把 `git diff cd424b0 upstream/main` 以 `git apply --3way` 套到 fork 樹。審查過程中上游又前進一個 commit（`9a7f5bd` → `8e02c95`，即 #382 合併），該增量另行套用，無衝突。其後 #383 合併為 `7140b6f`（2 檔、+2／-2），同日追加採納，總計 52 個 commit。

- 衝突兩處，已人工合併：`AGENTS.md`（上游在簡中安全閥句加入 `BAIDU_PUSH_ENABLED`，fork 是繁中改寫，只把該變數加進繁中句，上游其餘簡中規則不蓋回）與 `apps/web/app/features/feed/FeedItem.tsx`（上游在 X 貼文摘要包 `shortAddresses(...)`，fork 保留 `viewTransition={!isPhone()}`，兩者並存）。其他與分岔登記重疊的 `apps/web/app/routes/item.tsx`、`publication/agent.ts`、`publication/items.ts`、`contracts/src/http-policy.ts`、`apps/web/tests/navigation-performance.test.ts` 三方合併無衝突；`http-policy.ts` 的 `replaceAll("*", () => …)` 仍在，上游新增 `canonical` 規則與貼文尾巴（`pastedPage`）轉址不觸及它。分岔登記列數由檢查器實算為 16 列，與實際變更吻合，無需新增或刪列。
- 分岔收斂條件逐條對照（上游本次有改動的分岔登記檔，以 `git show upstream/main:<檔案>` 讀取）：`http-policy.ts` 上游 `prefix` 規則仍是 `rule.location.replace("*", pathname.slice(...))`（字串替換值，`$` 序列仍會被解讀），保留 `replaceAll` 補丁；`agent.ts` 上游 `linkText` 仍只跳脫 `[`、`]`，且沒有 `timelineAt` 輸出，保留；`items.ts` 上游 `ApiItemRow` 與 `API_ITEM_COLUMNS` 的取捨與 fork 差異未變，保留；`item.tsx` 上游目錄邊界攔截仍只呼叫 `preventDefault`、`FeedItem.tsx` 仍無 phone 判斷（本次只多 `shortAddresses`），保留。16 列分岔登記全部維持。
- 新增 4 個遷移：0124、0125、0126 是 `notify_targets_kind_check` 的三段式（DROP IF EXISTS → ADD … NOT VALID → VALIDATE），0127 是 `articles ADD COLUMN cover jsonb`（可 NULL、無預設值）。均為新檔、每檔一條語句，未修改已發布遷移。採納當時本機沒有 PostgreSQL，只有 CI 空庫全新安裝；既有資料庫的升級路徑於 2026-11-15 補驗，見下方「既有資料庫升級驗證」。
- 隱藏內容掃描：對 `cd424b0..8e02c95` 的 4632 條新增行掃描「行內 ≥40 空白」「>400 字元行」「eval／new Function／globalThis.require／child_process／exec／atob／fromCharCode」「≥120 字 base64」「≥64 位 hex」「零寬與雙向字元」，0 命中。另對標題含 fix 或牽涉媒體、轉址、輸入處理的 commit 讀 diff：`f925285`（X 影片簽章代理，`isXVideoUrl` 只放 `https://video.twimg.com` 的 `amplify_video|ext_tw_video|tweet_video` MP4，HMAC 簽章與期限仍必過）、`http-policy.ts`（貼文尾巴轉址只改相對路徑、API 路徑不動、不跨站）、百度推送（預設 `BAIDU_PUSH_ENABLED=false`）、釘釘推送（預設 `DINGTALK_CONTENT_PUSH_ENABLED=false`）。
- 測試時間炸彈檢查：新增測試內寫死日期共 2021–2026 年份的夾具；`baidu-push.test.ts` 的 `DAY1`／`DAY2` 以參數注入時鐘（`submitBaiduPush(DAY1)`），`mentions.test.ts` 的 `at` 與頁面測試的日期只作為夾具資料，沒有「相對現在的視窗」比較，未發現會隨日期過期的斷言。
- 百度推送的 token（`4edbe4b` 起）以純 HTTP 的 query string 送出，上游 `baidu-push.ts` 的 `ENDPOINT` 為 `http://data.zz.baidu.com/urls`，且 `reply.remain` 只驗 `typeof === "number"`（負數會造成空批次無限 POST）。2026-11-11 Codex 覆核（F1／F2）後 fork 加分岔（見 `docs/DIVERGENCE.md`）：端點改讀 `BAIDU_PUSH_ENDPOINT`，非 https 就在啟用時拒絕並寫明原因、請求不跟隨轉址；`remain` 必須是非負安全整數（含持久化舊值），單輪最多 50 次請求與 5 分鐘。百度推送文件頁（ziyuan.baidu.com）為前端渲染，無法唯讀確認有 HTTPS 端點，故預設值保持文件上的 http 位址、等於 fork 維持停用，待確認 https 端點後才在 `BAIDU_PUSH_ENDPOINT` 填入。`config.baiduPushToken` 仍直接讀環境變數、不走 `credential()`。預設 `BAIDU_PUSH_ENABLED=false`，本 fork 不啟用（中國服務）。跟進上游時若其改 https 並驗 `remain`，刪除對應分岔列與 guard 檔。
- 站點預設：`4e45b6b` 使 `SITE.poweredBy` 預設為 `{ name: "AIHOT", url: "https://aihot.news" }`，側欄與「我的」頁顯示「由 AIHOT 驅動」；`4106602` 加 `SEO_TITLES`，`53e534b` 加 `SITE.siteVerification`。三者都是 `site/site.ts` 的選填設定，原樣採納；本 fork 沒有自己的部署，若日後部署自建站，依 `AGENTS.md`「自建站不得使用 AIHOT 名稱與 Logo」把 `poweredBy` 設為 `null` 或自己的名稱。

| 上游 commit | 裁決與理由 |
|---|---|
| `a3d0263`、`15f7b2d`（#336） | adopt：X 歷史 backlog 只留一份、超過 3 天放棄；分片重組後已移走帳號的積壓貼文仍入庫。直接回應 issue #335 的花費事故。 |
| `1e839a7`（#337） | adopt：側欄只點亮最具體的一項（`Sidebar.tsx`、`nav.ts`）。不在導航分岔登記檔內。 |
| `6aafd93`、`22e3105`、`0ce2d00`（#342） | adopt：釘釘群機器人內容推送，遷移 0124–0126；預設關。 |
| `4106602`、`4e45b6b`、`53e534b`（#343–#345） | adopt：`SEO_TITLES`、`poweredBy`、`siteVerification`（見上）。 |
| `df70f8f`、`4edbe4b`、`61ef3bb` | adopt：百度主動推送（`baidu-push.ts`、排程、`.env.example`、`AGENTS.md` 安全閥句），預設關。 |
| `92e4a15`、`ad3e934`、`5e17c25`、`61f72c5`、`377e6c9`、`6fe293d`、`d92d42f` 等 | adopt：錯誤頁與 Cookie 同意、導航、頁腳不進正文（issue #338）及相關正文抽取回歸。 |
| `265ddc2`（#364） | adopt：文章封面 `cover.ts` 與遷移 0127。 |
| `c605442`、`ee2ba20`、`5f42520` 等 | adopt：提及（mentions）、短位址、版面與 SEO（`seo.ts`、`item.tsx`、`report-latest.tsx` 等）。 |
| `f925285`、`2d8410f`（#373、#377） | adopt：X 影片代理與 Range 回應、socialdata 與 sanitize 補強（讀 diff 見上）。 |
| `cf4a9d9`、`b5297e8`（#368、#378） | adopt：`http-policy.ts` 的 canonical 轉址與貼文尾巴轉址；與 fork 的 `replaceAll` 修正並存。 |
| `623c629`、`a6641fa`、`a040b22`、`f71cf5c`、`fb7ed2c`（#371、#376、#379、#380、#382） | adopt：回饋與 X 改名處理（`feedback.ts`、`x-renames.ts`、`clicks.ts`）。 |
| 其餘「同步引擎」commit | adopt：整樹套用，內容見 `git log cd424b0..upstream/main`；沒有逐筆挑選。 |

| 上游 PR／issue | 裁決與重新審查條件 |
|---|---|
| #336、#337、#339、#341–#374、#376–#382 | merged，對應以上 commit，全部採納。 |
| #375（open，kernelvale，head `c03474fe5380fdd2c3ed4ee1b0bfac71dbdcdac7`，base `ad3e934`，1 commit、8 檔、+119／-30） | defer，已讀完整 diff：把 `liveStory`、`resolveStory` 的合併鏈改為遞迴 CTE，`mergeStoryInto` 改在單一交易內重新發布，`groupSignal` 重設訊號並改用 `ANY(...::text[])` 避開 65535 參數上限。內容看來合理，但 PR 未合併，且動到事件歸組與合併交易，需要有 PostgreSQL 的完整 `npm test` 驗證（本機沒有）。fork 定位是跟進上游主線，不先於上游採納未合併的外部 PR。已在 `monitored` 釘住 head 與狀態；觸發條件：該 PR 合併（採納合併後的 commit）、關閉（記為 skip）或 head 改變（重讀 diff）。 |
| #383（merged，`7140b6f`，2 檔、+2／-2） | adopt：`apps/worker/src/schedules.ts` 的 `sources.adapt-intervals` 加 `missed: "once"`，`tests/agent-wake.test.ts` 一個 Finding 的 key 改為 `free-tokens.inbox:1:0`。審查中途它尚為 open 並曾暫列 defer，合併後（2026-11-10 10:24Z）於同日採納，已移出 `monitored`。兩檔不在分岔登記內，3-way 套用無衝突。 |
| issue #334 | 作者撤回，內容已移除；skip。 |
| issue #335 | closed；提出「24 小時花費上限」，維護者決定不加（花費異常只告警），根因已由 #336 修；skip，fork 不另加。重審條件：上游重開。 |
| issue #338 | closed；Cookie 同意與導航混入正文，上游已修並重新抽取；對應修正隨本次採納。 |
| issue #340 | closed；釘釘推送需求，由 #342 實作；已採納。 |

### 本機驗證（2026-11-10，整合來源 `8e02c95`）

- Node.js 24.22.1（`PATH` 前置 fnm 的 v24.22.1）：`npm run typecheck` exit 0、`npm run build -w @aihot/web` exit 0、`npm run test:web` 67/67、`npm run test:standalone` 280/280（含 fork 安全回歸）、`npm audit --package-lock-only` 0 vulnerabilities；`python tools/check_upstream_updates.py --strict` exit 0。
- `tools/dev_check.ps1`（預設 Node.js 26.12.1，BelowNormal 優先權）exit 0：環境驗證、typecheck、SSR build、網頁 67/67、分岔檢查（16 列吻合）、分岔契約 9/9、freshness 契約 2/2。
- 未做：需要 PostgreSQL 的 `npm test`（本機 5432 無監聽）、新遷移 0124–0127 在有資料庫上的升級驗證（2026-11-15 已補驗，見下方）；X 歷史 backlog、釘釘、百度推送、文章封面的行為只有上游測試的證據，沒有實機採集（安全閥關閉）。

### 既有資料庫升級驗證（2026-11-15，`main` `023eada`）

- 環境：EDB 官方免安裝 zip `postgresql-17.11-5-windows-x64-binaries.zip`（與 CI 的 `postgres:17` 同主版本；EDB 未公布雜湊、執行檔無數位簽章，記下 SHA-256 `80379b2c04d51c30225532e0ae04509899141e9957ed096fe749d7fd9df8f82f`，Defender 掃描無威脅），只聽 `127.0.0.1:5433`，未註冊服務；Node.js 26.12.1。
- 起點：以採納前 `d05e5f8^` 的遷移檔（0001–0123 共 71 檔，與現行同名檔內容相同）建 `aihot_upgrade_test`，灌入受影響兩表及相依信源的樣本：`sources` 2 列、`notify_targets` 6 列（涵蓋 `feishu_webhook`、`feishu_chat`、`log` 三種既有 kind，其 `enabled_at`、`config_ref`、`note` 涵蓋 NULL 與空字串等邊界值）、`articles` 50,000 列（含帶 `&sn=`、帶 `#` 片段、`/s/` 短網址與 `raw.externalId` 微信／非微信值）。
- 升級：在 `main` 執行 `npm run db:migrate`，exit 0，依序 `applied` 0124（7ms，transaction）、0125（4ms，transaction）、0126（2ms，validation）、0127（2ms，transaction），`4 migration(s) applied`；重跑回報 `database is up to date`。5 萬列大表上 0127 耗時僅 2ms，印證為 metadata-only 加欄。
- 結果：舊資料逐列雜湊在升級前後完全相同（`notify_targets` 6 列 `376b7fd90d0a3ff384ff2d4853f37a7f`、`articles` 50,000 列原有 39 欄 `9acd3ab61473a05f5bad09d4da2166f0`、`sources` 2 列 `4cb8dd4011139b9404dc74e8a3368715`、0123 以前 `schema_migrations` 71 列 `852dc26f7015b713cfd6823f794add00`）；`notify_targets` 既有列全部通過 0126 的 VALIDATE（`notify_targets_kind_check` 之 `convalidated = true`）；`articles.cover` 為 `jsonb`（可 NULL）、50,000 既有列全部為 NULL；`pg_dump --schema-only` 與同版本空庫全新安裝比對，除 pg_dump 17 動態產生的隨機安全 token（`\restrict` / `\unrestrict`）外，所有 DDL 逐行完全相同。
- 限制：本機 5432 無常駐 PostgreSQL，測試結束後已停止暫存叢集並刪除資料目錄與解壓目錄（含 zip）。

## 2026-11-03 追加採納（`41cee09..cd424b0`）

上游 main 在整樹採納後前進兩個 commit，即 #323 的合併：`dcb366e`、`cd424b0`，只觸及 `apps/web/app/components/ui/Menu.tsx` 與 `apps/web/tests/item-copy.test.ts`，整檔採納。Co-authored-by 致謝：Henry May <mei1733455431@gmail.com>、Claude Opus 5.5 <noreply@anthropic.com>。

## 2026-11-03 整樹採納（`79d962e..41cee09`）

已將 fetch 確認的 main `41cee09f70518fdcacdc307dcba58d635505bb41` 差量以逐檔三方合併採納：48 個 commit、230 個路徑、+5242／-1813，無文字衝突。下方 2026-11-02 的 40 筆 commit 裁決是歷史快照；其中 defer 均已隨本次整樹採納，三筆依賴 skip 已由上游安全版本涵蓋。PR #263 的 revision-checked 全文譯文入口與 #291 的分享圖補充字體一併採納。

- 分岔依 `DIVERGENCE.md` 保留：限流表全站計數、Markdown 跳脫、prefix 替換、手機導航、目錄捲動、測試 cleanup 與 `timelineAt`。`http-policy.ts` 的舊 `/sources` 規則已移除，prefix 回歸改用測試模組宣告的規則。
- 上游 `zod` 4.6.6 已符合原登記的 ≥4.6.6 收斂條件；`fast-uri`、`undici` 也已有安全修補，兩個 manifest 與 lock 改採上游，移除三列依賴分岔。
- 依保留既有檔案的限制，`day-header-year.test.ts`、`report-year.test.ts`、`sign-in-paths.standalone.test.ts` 留存；上游已把同類斷言併入既有測試，這三個路徑在新基準下屬 fork 自有測試。
- 新增 7 個遷移：0090、0091、0092、0105 是新增欄位；0121、0122、0123 是 `CONCURRENTLY IF NOT EXISTS` 索引。均為新檔、每檔一條語句，沒有修改已發布遷移。採納當時本機沒有 PostgreSQL，只有 CI 空庫全新安裝；既有資料庫的升級路徑於 2026-11-09 補驗，見下方「既有資料庫升級驗證」。
- 隱藏內容掃描涵蓋 48 個 commit 各自的新增行及 PR #323：行內 ≥40 空白、>400 字元行、eval／new Function／globalThis.require、長 base64／hex、零寬與雙向字元。命中僅四條已判讀的長行（Picture sizes、部署說明、測試 SVG）與 HMAC `digest("base64url")`，均為正常內容，無隱藏載荷。
- Co-authored-by 致謝：Claude Opus 5.5 <noreply@anthropic.com>、cunyikang <cunyikang@qq.com>、FelixFtch <143968032+FelixFtch@users.noreply.github.com>、granary17 <98481815+granary17@users.noreply.github.com>。

| 新增 commit | 裁決與理由 |
|---|---|
| `f88621f` | adopt：微信文章身分與存量查找、兩個並行索引、管理內容路徑與模組管理邊界。 |
| `9059707` | adopt：第三個微信 externalId 查找索引，補足短網址先入庫的去重。 |
| `e6e3c68` | adopt：回饋來源與信箱封禁、通知接收者設定及其回歸。 |
| `2c71b68` | adopt：一致正文抽取、aside／layout 類別處理、純文字替代正文入口與日期解析回歸。 |
| `ce97b4d` | adopt：依讀者卡片比較同新聞、事實合併、回聲來源與交易內發布。付費判斷仍走既有模型與回執。 |
| `29aa1ab` | adopt：事實合併補正與事件／新聞價值回歸。 |
| `e05f58a` | adopt：帶明確錨點的 Markdown changelog 解析及回歸。 |
| `41cee09` | adopt：架構測試將共用測試支援檔明確排除出產品模組邊界檢查。 |

| 新增 PR | 裁決與重新審查條件 |
|---|---|
| #323（merged，`cd424b0`） | adopt：Menu 鍵盤導航與焦點修復，作者 Henry May。合併為 `dcb366e`（鍵盤導航、Esc 返回觸發鈕、Tab 離開關閉、`inert`／`aria-hidden`）與 `cd424b0`（移除容器 `onBlur` 關閉，修 Safari 按下按鈕不取得焦點而重開選單）。fork 的 `Menu.tsx` 與 `item-copy.test.ts` 原與上游 `41cee09` 相同（`Menu.tsx` 第 13 行 Escape 只 `setOpen(false)`、無 `triggerRef`），整檔改為 `cd424b0` 內容，兩檔皆非分岔登記檔。同 PR 的 webkit 與 Chromium 回歸隨 `item-copy.test.ts` 一併採納。 |
| #324、#325、#326、#327、#329、#330、#331、#332 | merged，分別對應以上八個 commit，全部採納。 |

issue #320 之後無新增，issue 水位不變。


### 本機驗證（2026-11-03，整合來源 `41cee09`）

- Node.js 24.22.1：`tools/dev_check.ps1` exit 0（typecheck、SSR build、網頁 65/65、分岔契約 9/9、freshness 契約 2/2）；`npm run test:standalone` 249/249，`npm audit --package-lock-only` 0 vulnerabilities，`check_upstream_updates.py --strict` exit 0。
- HTTP cookie 回歸在舊實作為 `true !== false`，採納後 5/5 fork 安全回歸通過。分岔檢查器新增回歸：基準新增檔存在但未追蹤時，舊檢查器誤報刪除；改依 Git filtered blob 比對後，相同內容與不同內容兩個案例皆通過，實際 15 列登記吻合。
- 公開樣本只下載一次後由 localhost fake server 重播：Google Research RSS 100 筆、Hugging Face RSS 895 筆，以及各自最新一篇原文；以 load hook 載入起點 `92d91d7` 原始碼，與採納後比對。995 筆的 URL、標題、日期、摘要、正文與狀態完全相同；兩篇正文分別 9424、9686 字元，SHA-256 與日期也完全相同。這項比對未呼叫模型或連線資料庫。
- 預設 Node.js 26.12.1 的 standalone 為 248/249：既有 secure-proxy fixture 把 IP 設為 SNI，Node 26 拋 `ERR_INVALID_ARG_VALUE`；同一程式與測試在專案指定的 Node 24.22.1 通過。沒有修改 TLS 驗證或放寬斷言。
- `git diff --check` 唯一提示為上游原有的 `tests/collection-body-preservation.test.ts:73` 檔尾空行；保留上游內容，沒有為格式建立額外分岔。

### 既有資料庫升級驗證（2026-11-09，`main` `94a2492`）

- 環境：EDB 官方免安裝 zip `postgresql-17.11-5-windows-x64-binaries.zip`（與 CI 的 `postgres:17` 同主版本；EDB 未公布雜湊、執行檔無數位簽章，記下 SHA-256 `80379b2c04d51c30225532e0ae04509899141e9957ed096fe749d7fd9df8f82f`，Defender 掃描無威脅），只聽 `127.0.0.1:5433`，未註冊服務；Node.js 24.22.1。驗完已停止並移除。
- 起點：以採納前 `92d91d7` 的遷移檔（0001–0089 共 64 檔，與現行同名檔內容相同）建 `aihot_upgrade_test`，灌入受影響三表的樣本：`sources` 4 列（四種 tier、三種參與模式）、`feedback` 200 列（五種狀態）、`articles` 50,000 列（含帶 `&sn=`、帶 `#` 片段的微信長網址身分鍵、`/s/` 短網址、`raw.externalId` 微信與非微信值）。
- 升級：在 `main` 執行 `npm run db:migrate`，exit 0，依序 `applied` 0090、0091、0092、0105（transaction，3–15ms）與 0121、0122、0123（index，88–135ms），`7 migration(s) applied`；重跑回報 `database is up to date`。
- 結果：`sources.selection_class`、`feedback.kind`、`feedback.idea` 為可 NULL `text`，`sources.uses` 為 `text[] NOT NULL DEFAULT '{}'`，既有列分別為 NULL 與 `{}`；三個 `articles_wechat_*` 索引 `indisvalid`、`indisready` 皆為 true，`EXPLAIN` 對應查詢都走該索引。三表原有欄位與 0089 以前 `schema_migrations` 的逐列 MD5 前後相同；刪除樣本後 `pg_dump --schema-only` 與同版本空庫全新安裝逐行相同。
- `npm test`：樣本留在模板庫時，告警與讀取負載測試會把樣本算進積壓與信源數而失敗（測試假設模板是空庫），故以刪除樣本的升級庫副本 `aihot_upgraded_test` 為模板跑：1042 項中 1010 通過、26 失敗、6 取消。其中 16 項是 Windows 本機限制，與遷移無關：`backup.test.ts` 10 項（GNU tar 把 `C:` 當遠端主機、建 symlink 需權限、`pg_dump` 錯誤訊息被在地化，且該檔跑完不退出）、`analyze-shutdown.test.ts` 與 `translate-shutdown.test.ts` 6 項（Windows 沒有可攔截的 SIGTERM，120 秒逾時），三檔合計 10 失敗 6 取消，在空庫全新安裝上結果相同；`page-metadata`、`malformed-public-paths` 14 項是先跑測試、未先 `npm run build -w @aihot/web`，建置後與並行時偶發失敗的 `signals`、`topics-withdrawal` 一起重跑 26/26 通過。同一 commit 在 Linux 的 [check.yml run 42414832835](https://github.com/SanHsien/AIHOT/actions/runs/42414832835) 完整 `npm test` 成功。

## Main commits

- `cc66cce` 以前：2026-10-03 已整批採納（#89–#91，另有安全修補 `e4478cb`、`879afa3`、`14fe1da`、`31fa181`）。
- `cc66cce..ce83484`（124 個 commit，PR #92–#269）：2026-10-25 **整樹採納**。做法是把上游 `cc66cce..ce83484` 的差量以 3-way 套到 fork 樹，再重做分岔檔。上游此段包含 4.0.0 引擎／站點分層（`site/`、`modules/`，#92、#95）、模型榜與 Codex 重置監控移出框架、資料庫遷移約定、安全邊界（#197、#223 的內網放行與雲端中繼位址拒絕）、`sanitize-html` 2.18.x／`fastify`／`undici` 安全版本（`b3998dc`）、日期解析與採集修正。
- `ce83484..79d962e`（3 個 commit，PR #273–#275，10 檔 +179／−16）：2026-10-28 **整批採納**，3-way 套用無衝突（這 10 檔都不在分岔表內）。
  - `aa8e5b1`（#273）：告警可改走群組自訂機器人 Webhook（`FEISHU_ALERT_WEBHOOK_URL`），600 ms 間隔、18 000 位元組分段；只在 `FEISHU_INTERNAL_ENABLED=true` 且設了該變數時生效，本 fork 預設關，行為不變。回應了 #271。
  - `04427b9`（#274）：日報切換 chip、前後日連結與跟進徽章跨年時帶年份（`format.ts`、`ReportPaper.tsx`＋`report-year.test.ts`）。
  - `79d962e`（#275）：`extract.ts` 的登入頁路徑正則補 `sign_in`、`log_in`、`sign_up`、`wp-login.php` 與 `.php/.aspx/.html/.jsp` 副檔名（＋`sign-in-paths.standalone.test.ts`）。
  - 判準八：對 `ce83484..79d962e` 差量掃「空白夾程式」（`\S\s{40,}\S`）、`eval(`／`new Function(`／`globalThis`、120 字以上 base64，0 命中。
- 判準八（隱藏內容）：對整份 `cc66cce..ce83484` 差量掃描「空白夾程式」「超長單行」「`eval`／`new Function(`」「掛 `require`」「長 base64／hex」，0 筆命中。

## 本 fork 先前移植、已由上游自行解決（分岔列已刪）

| 原移植 | 上游現況 |
|---|---|
| PR #79 `tests/architecture.test.ts` 路徑正規化 | 上游測試已用 posix 路徑（`path.posix.relative`），Windows 缺陷不存在；採上游版。 |
| PR #83 `summaryIsBody` | 上游 `rss.ts` 已有 `source.config.summaryIsBody === true`，並寫入 `docs/sources.md`；採上游版。本 fork 的 `tests/rss-summary-body.test.ts` 保留。 |
| PR #85 `_aihot.initialBackfillOnly` | 上游以 `50b562b`（#105）內建等效行為：首次匯入後只收首次匯入前 48 小時內與之後的條目，不需 opt-in 開關；`collect.ts`／`config-keys.ts`／`docs/sources.md` 採上游版，移除 fork 的開關。 |

## 本 fork 保留的分岔

以 [`DIVERGENCE.md`](DIVERGENCE.md) 的逐檔登記與收斂判準為準。目前除 README／AGENTS 繁中化、`CLAUDE.md` 刪除，也保留產品碼與測試分岔；依賴補丁已於 2026-11-03 隨上游安全版本收斂：

- 導航與瀏覽器測試：文章目錄邊界鍵盤捲動、phone card 停用 view transition，以及瀏覽器啟動失敗時的測試清理與 router／DOM 一致性回歸。
- 安全修正：Agent Markdown 連結文字跳脫反斜線、prefix 轉址將路徑當資料替換、登入嘗試表修剪時保留全站計數。逐筆判讀與理由見 [`DECISIONS.md`](DECISIONS.md) 第 9 條。

上游修改對應檔案時，依分岔表比對行為與回歸證據；只有包含等價修正才移除 fork 補丁與登記列，不以產品碼零分岔為前提。

## 2026-11-02 上游積壓審查（commit `79d962e..6e0cfaf`；PR #279–#322；issue #276–#320）

換上游檢查器正本後 `--strict` 回 exit 1，本節逐筆審完 40 個 commit、34 筆 PR、10 筆 issue。**commit 水位刻意不推進**：`tools/check_divergence.py` 以 `reviewed_through` 為基準，要求工作樹與該基準的差異恰等於 `DIVERGENCE.md` 的登記；基準推到 `6e0cfaf` 而樹沒有同步，就會有約 200 個檔案被當成未登記分岔。因此 commit 軸只能是「整樹採納」或「不推進」，不能只挑幾筆。本輪沒有採納，理由與工作量如下。

### 為什麼這輪不做整樹採納

- 規模：`git diff --stat 79d962e upstream/main` 為 212 個檔、+4107／-1728；其中 `packages/backend` 65 檔、`apps/web` 59 檔、`apps/api` 10 檔，另有 4 個資料庫遷移（`0090_source_selection_class`、`0091_feedback_kind`、`0092_feedback_idea`、`0105_source_uses`）。
- 動到產品主流程：告警交給自動處理服務（`operations/alerts.ts` +240 行）、信源類別門槛與採集（`sources/collect.ts`）、通知（`notify/agent.ts`、`notify/feishu.ts`）、事件歸組（`events/group.ts`）、全部動態只列 40 分以上、新增回饋類型與信源用途資料表。這些是行為變更，需要 PostgreSQL 完整驗收（`DATABASE_URL` 整合測試）與遷移演練，不是一個小時的工作。
- 與分岔檔重疊：上游差量碰到 DIVERGENCE 已登記的 `apps/api/src/routes/admin-auth.ts`（-48／+，與 fork 的全站 `all` 計數補丁同檔）、`apps/web/app/routes/item.tsx`（68 行，與目錄邊界鍵盤補丁同檔）、`apps/web/app/features/feed/FeedItem.tsx`、`packages/contracts/src/http-policy.ts`（上游刪掉了 `/sources` 的 prefix 規則那一行，但第 83 行的 `location.replace("*", …)` 程式仍在，fork 的 `replaceAll` 補丁修的是程式而非規則，分岔列不能因此刪），另有 `package.json`／`package-lock.json`／`README.md`／`AGENTS.md`。每一個都要判讀後重做補丁。
- 上一輪（124 個 commit）的做法是整樹 3-way 套用後重做分岔檔；本批同樣適用，但需要排一個完整工作段，已列入 [`ROADMAP.md`](../ROADMAP.md) 近期表。

掃描（判準八）：對每個 commit 的完整 diff 新增行掃 `eval(`／`new Function(`／`globalThis.require`、零寬／雙向控制字元、120 字元以上 base64／hex、行內 40 空白以上夾內容，另加 400 字元以上單行。只有 `c9e68c3`（`apps/web/app/routes/hot.tsx`、`docs/deploy.md`、`tests/media-performance.test.ts`）與 `a846c43`（`ReportPaper.tsx`）有超長單行，已讀過：是 Picture 的 srcSet／sizes 字串、Nginx 與備份說明文件，以及 sharp 測試的內嵌 SVG，非隱藏內容；其餘 0 命中。PR #263 原追蹤的 head `656564f` 已被作者改成 `7dd34dc` 後合併為 `823db74`，該 commit 同樣掃描 0 命中。

### 相關既有追蹤項的狀態變更

- PR #263（全文譯文導入入口）：**2026-11-01 已合併**（head `656564f` → `7dd34dc`，合併 commit `823db74`，`translate.ts`＋測試共 +34／-3）。先前「暫不移植」的理由（上游未收下）不再成立；改為隨整樹採納一併帶入，ROADMAP 中期列「重評全文譯文入口」的觸發條件已成立。
- issue #261：上游 closed（completed），隨 #263 處理。issue #267：上游 closed，由 #291（`7265071`、`ef2aaa6`、`0b52749`）實作站點補充字體；ROADMAP「處理分享圖缺字」的觸發條件之一（上游出現實作）已成立，隨整樹採納。

### Commit 軸（40 筆：37 defer、3 skip）

| Commit | 檔數 | 裁決與理由 |
| --- | ---: | --- |
| `d86c120` | 2 | **defer**：獨立小修（admin-auth.ts +cookie Secure 按請求協議判斷，回應 issue #278）；該檔是 DIVERGENCE 分岔檔，需與 fork 的「保留全站 all 計數」補丁合併 |
| `846e6f3` | 1 | **defer**：文件，隨 d86c120 |
| `c535666` | 2 | **defer**：隨 d86c120 |
| `0c75802` | 1 | **defer**：獨立小修（`http-fetch.ts` 單檔，P-256 重試，回應 issue #282）；不在分岔檔內 |
| `fd54d04` | 1 | **defer**：隨 0c75802（只對 GET／HEAD 重放） |
| `5b2aaaa` | 1 | **defer**：隨 0c75802（只認 refused key share） |
| `a9ab0c8` | 2 | **defer**：獨立小修（`jina.ts` 與測試，列表頁收費記錄不再以時鐘當編號） |
| `c9e68c3` | 129 | **defer**：整樹採納時一併帶入；掃描命中新增行超過 400 字元（apps/web/app/routes/hot.tsx, docs/deploy.md, tests/media-performance.test.ts），已讀過新增的長行：JSX srcSet／sizes 字串、Nginx 設定範例、備份說明與 sharp 測試用內嵌 SVG，皆為正常內容，非隱藏內容，不拒收 |
| `4d50183` | 1 | **skip**：已具備：fork lock 的 `fast-uri` 為 4.2.3／3.1.9，與上游相同 |
| `7432095` | 4 | **defer**：「同步引擎」引擎同步包（4 檔，主要在 packages/backend、tests/agent-wake.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `598289e` | 16 | **defer**：「同步引擎」引擎同步包（16 檔，主要在 packages/backend、apps/web），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `c3a83e0` | 26 | **defer**：「同步引擎」引擎同步包（26 檔，主要在 apps/web、packages/backend），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `85a1632` | 3 | **skip**：已具備且更新：fork 的 `zod` 為 4.6.7（安全修補 GHSA-mrhx-c7xc-m3w5），高於上游 4.6.6；DIVERGENCE 列待上游追上 4.6.7 再刪 |
| `0659e91` | 8 | **defer**：「同步引擎」引擎同步包（8 檔，主要在 packages/backend、tests/source-uses.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `eada774` | 2 | **defer**：「同步引擎」引擎同步包（2 檔，主要在 packages/backend、tests/source-uses.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `77cdb36` | 2 | **defer**：「同步引擎」引擎同步包（2 檔，主要在 packages/backend、tests/jina-listing.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `37318e0` | 10 | **defer**：「同步引擎」引擎同步包（10 檔，主要在 packages/backend、apps/api），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `9460570` | 1 | **defer**：「同步引擎」引擎同步包（1 檔，主要在 packages/backend），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `a846c43` | 12 | **defer**：整樹採納時一併帶入；掃描命中新增行超過 400 字元（apps/web/app/features/report/ReportPaper.tsx），已讀過新增的長行：JSX srcSet／sizes 字串、Nginx 設定範例、備份說明與 sharp 測試用內嵌 SVG，皆為正常內容，非隱藏內容，不拒收 |
| `877813d` | 3 | **defer**：「同步引擎」引擎同步包（3 檔，主要在 packages/backend、tests/agent-wake.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `65fe2f1` | 5 | **defer**：「同步引擎」引擎同步包（5 檔，主要在 packages/backend、apps/api），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `edfa18f` | 21 | **defer**：「同步引擎」引擎同步包（21 檔，主要在 packages/backend、apps/web），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `ce9a504` | 12 | **defer**：「同步引擎」引擎同步包（12 檔，主要在 packages/backend、apps/web），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `4be9cc0` | 1 | **defer**：「同步引擎」引擎同步包（1 檔，主要在 site/site.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `823db74` | 2 | **defer**：「同步引擎」引擎同步包（2 檔，主要在 packages/backend、tests/translate.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `7265071` | 3 | **defer**：「同步引擎」引擎同步包（3 檔，主要在 docs/customize.md、packages/backend），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `ef2aaa6` | 3 | **defer**：「同步引擎」引擎同步包（3 檔，主要在 packages/backend、tests/media-performance.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `0b52749` | 1 | **defer**：「同步引擎」引擎同步包（1 檔，主要在 tests/media-performance.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `fe530c0` | 1 | **skip**：已具備：fork lock 的 `undici` 為 7.30.1，與上游相同 |
| `05d700d` | 2 | **defer**：「同步引擎」引擎同步包（2 檔，主要在 README.md/、docs/deploy.md），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `ed628d9` | 7 | **defer**：「同步引擎」引擎同步包（7 檔，主要在 apps/web、apps/api），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `77cdcbf` | 6 | **defer**：「同步引擎」引擎同步包（6 檔，主要在 .github/workflows、AGENTS.md/），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `f6b9dd2` | 2 | **defer**：「同步引擎」引擎同步包（2 檔，主要在 packages/backend、tests/owner-alerts.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `9d7b6a6` | 4 | **defer**：「同步引擎」引擎同步包（4 檔，主要在 packages/backend、apps/web），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `d4e0374` | 7 | **defer**：「同步引擎」引擎同步包（7 檔，主要在 packages/backend、tests/agent-wake.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `027d50a` | 7 | **defer**：「同步引擎」引擎同步包（7 檔，主要在 apps/api、apps/web），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `38d130f` | 7 | **defer**：「同步引擎」引擎同步包（7 檔，主要在 apps/web、packages/backend），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `46a9334` | 3 | **defer**：「同步引擎」引擎同步包（3 檔，主要在 packages/backend、tests/source-health.test.ts），與其他同步包相依，不能單挑；整樹採納時一併帶入 |
| `5c10a6e` | 2 | **defer**：獨立小修（`content/materials.ts`，列表源末尾實時計數不觸發內容修訂，回應 issue #314） |
| `6e0cfaf` | 4 | **defer**：小修但跨 `admin/models.tsx`、`contracts/admin.ts`（回應 issue #319） |

### PR 軸（34 筆：30 defer、4 skip）

| PR | 狀態 | head | 標題 | 裁決與理由 |
| ---: | --- | --- | --- | --- |
| #279 | MERGED | `12e6973` | fix(auth): 后台 cookie 的 Secure 按请求协议判断，明文入口不再丢会话 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #281 | MERGED | `07471ae` | fix(http): TLS 握手被拒时改用 P-256 重试一次，救回一批 Node 打不开的政府站 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #285 | MERGED | `7951291` | fix(http): P-256 重试只认 ERR_SSL_BAD_ECPOINT | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #287 | MERGED | `2c4e9d7` | fix(sources): 列表页按次读取的收费记录不再拿时钟当编号 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #288 | MERGED | `782fa8d` | 同步引擎：告警可先交给自动处理服务、信源类别门槛、全部动态只列 40 分以上 | **defer**：已合併；掃描命中的長行已讀過為正常內容（見上）；隨整樹採納 |
| #289 | MERGED | `553e2c7` | chore(deps): bump fast-uri | **skip**：已合併；fork lock 已有相同版本 |
| #290 | MERGED | `c1e457f` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #291 | MERGED | `cb41887` | feat(og): 站点可另加补充字体，补上 Noto Sans SC 子集缺的字 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #292 | MERGED | `07fb377` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #293 | MERGED | `6531976` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #294 | MERGED | `fd15fea` | fix(deps): zod 升到 4.6.6 | **skip**：已合併；fork 的 zod 4.6.7 高於其 4.6.6 |
| #295 | MERGED | `71b64d1` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #296 | MERGED | `a3b0847` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #297 | MERGED | `12f00fb` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #298 | MERGED | `6d200ca` | chore(deps): bump undici from 7.30.0 to 7.30.1 | **skip**：已合併；fork lock 已有相同版本 |
| #299 | MERGED | `4d4aeab` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #300 | MERGED | `45f7cb6` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #301 | MERGED | `15c8310` | 同步引擎 | **defer**：已合併；掃描命中的長行已讀過為正常內容（見上）；隨整樹採納 |
| #302 | MERGED | `1b1c4e6` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #303 | MERGED | `2e52fd1` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #304 | MERGED | `fa1d5ec` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #305 | MERGED | `dea9bd7` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #307 | MERGED | `26e97ff` | 文档：补上怎么省模型费用，说明 Agent Skill 只在线上 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #308 | MERGED | `f9c9b22` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #309 | MERGED | `df3757e` | 文档与配置：customize.md 不重抄字段注释，补齐 OpenAPI retryAfter 与 test:web | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #310 | MERGED | `5b1b102` | 把通知注释里的 Webhook hub 改成 Agent 自动化中台 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #311 | CLOSED | `b322466` | 同步引擎 | **skip**：closed 未合併；改 `notify/feishu.ts` 與 `tests/owner-alerts.test.ts`（告警產品行為），上游未收，fork 預設關閉飛書通知，不採用 |
| #312 | MERGED | `24d626d` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #313 | MERGED | `ff5c66f` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #316 | MERGED | `ba9ba27` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #317 | MERGED | `b7702d3` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #318 | MERGED | `b015cd6` | 同步引擎 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #321 | MERGED | `88ca762` | 修复：列表源末尾的实时计数不再触发内容修订 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |
| #322 | MERGED | `9312ba2` | 修复：模型配置写了不存在的名字时，后台页面给出提示 | **defer**：已合併，內容就是上表同名 commit；隨整樹採納 |

### Issue 軸（10 筆：4 defer、6 skip；全部在上游已 closed）

| Issue | 標題 | 裁決與理由 |
| ---: | --- | --- |
| #276 | codex-resets：announced 事件预估窗口过期后永不收口，确认帖只新增独立事件，旧预告永久滞留「待确认」 | **skip**：上游 not_planned 關閉（維護者逐條對過，接口行為符合約定）；codex-resets 模組已移出框架，fork 不含 |
| #277 | 正文兜底：可选用 Keenable 读取，代替 Jina（BODY_READER=keenable） | **skip**：上游 not_planned 關閉（Keenable 讀取方不收）；功能請求 |
| #278 | 后台登录在非 HTTPS 入口永远失败：cookie 的 Secure 只看 SITE_URL | **defer**：上游已由 #279（`d86c120`）修；fork 同樣有此缺陷（`apps/api/src/routes/admin-auth.ts:26` 的 `secure()` 只看 `config.siteUrl.startsWith("https://")`），隨整樹採納 |
| #280 | feat(sources): 新增网页搜索型信源（search kind），用查询词覆盖没有稳定列表页的长尾 | **skip**：上游 not_planned 關閉（搜索型信源不放進開源版）；功能請求 |
| #282 | 部分政务站 Node 握手报 ERR_SSL_BAD_ECPOINT，curl 与浏览器却正常 | **defer**：上游已由 #281／#285（`0c75802` 等三個 commit）修；缺陷在 Node 對部分政務站的 TLS 握手，fork 未加此重試，隨整樹採納 |
| #286 | 官方 /api/v1/hot-topics 返回 567 blocked，反馈页同时返回 520 | **skip**：上游 not_planned 關閉（共用 Cloudflare 出口被站點限流，上游託管服務的問題） |
| #314 | 列表源的实时计数（Stars/Forks）进入内容哈希，热门条目每天被重分析上百次 | **defer**：上游已由 #321（`5c10a6e`）修；隨整樹採納 |
| #315 | 崩溃残留的 'received' 回执/attempts 永不回收，永久闸住对应请求与文章 | **skip**：上游 not_planned 關閉，維護者以真實資料反駁：`received` 不是崩溃殘留，不該回收 |
| #319 | 模型配置指向不存在的预设名时静默落回默认，后台无任何提示 | **defer**：上游已由 #322（`6e0cfaf`）修；隨整樹採納 |
| #320 | 提议：模型路由插口——每步的候选链/暂停可由模块动态提供，适配多免费档并用 | **skip**：上游 not_planned 關閉（模型路由插口框架先不加）；功能提案 |

PR 水位推到 #322、issue 水位推到 #320：這兩軸已逐筆分流。commit 水位維持 `79d962e`，所以 `--strict` 仍回 exit 1，直到整樹採納完成。

## Open pull requests

| PR | Head | 決定 | 重新審查條件 |
|---:|---|---|---|
| [#263](https://github.com/KKKKhazix/AIHOT/pull/263) | `656564f`（2026-10-27 重取 `refs/pull/263/head` 仍是同一 SHA，無 force-push） | **2026-11-01 已合併**（head 已由 `656564f` 變為 `7dd34dc`，合併 commit `823db74`，`translate.ts`＋測試 +34／-3）；不再是 open，隨整樹採納，見 2026-11-02 一節。舊判讀：暫不移植。新增「全文譯文導入入口」，動 `editorial/translate.ts`＋測試共 35 行；屬新的寫入入口（對應 open issue #261），產品行為尚未被上游收下，本 fork 沒有需要它的模組。判準八掃描 0 命中（2026-10-27 對 `b3998dc..656564f` 差量重掃：2 檔 35 行，無「空白夾程式」、無超長單行、無 `eval`／`new Function(`／`globalThis`、無長 base64）。 | head SHA 或狀態改變。 |

## Closed, unmerged pull requests

判準六：本 fork 已有產品碼與測試分岔，不能因 PR 未被上游採納就排除其修復本 fork 缺陷的可能。審查時對照 [`DIVERGENCE.md`](DIVERGENCE.md) 的現行差異，檢查缺陷是否仍存在、是否涉及 fork 的安全與導航修正或額外承擔的情境（Windows、繁中），並以回歸測試證明是否需要移植；安全告警的逐筆理由沿用 [`DECISIONS.md`](DECISIONS.md) 第 9 條，不在本檔複製。以下保留既有逐筆結論；若本 fork 的相關分岔、source/sink 或防護邊界改變，即重新評估受影響項目，不必等上游重開。

#93、#94、#101 的主題已由上游整合的 #105／#116 吸收；#255（Dockerfile 釘 `node:24.22.1`）不收：基底映像 `node:24-trixie-slim` 是浮動標籤，重建時就會取得最新 24.x，釘死反而不會自動跟進安全版；#158／#159（`dev.sh`）依賴 POSIX shell，本 fork 的本機驗證走 `tools/dev_check.*`。其餘（#99、#100、#113–#115、#118、#129、#194、#207、#211、#240、#245、#247、#248、#258、#262、#264，加上先前 #24–#72 系列）皆為新功能、資料提案或已被合併 PR 取代；除上述 fork 變動外，上游重開或以新 PR 重提時也重新評估。判準八對全部 66 個未合併 PR 的現行 head 掃描：命中的只有 PR 內的測試素材（`tests/fixtures/game-sources/*`）、品牌圖檔（`site/brand/nameplates/*.svg`）與一行測試用 `new Function(SIDEBAR_BOOT_SCRIPT)`，皆非隱藏載荷，且都不移植。

`#56`、`#100`、`#194`、`#258` 觸及本 fork 分岔檔（`publication/agent.ts`、`http-policy.ts`、`FeedItem.tsx`、`routes/item.tsx`、`navigation-performance.test.ts`），2026-11-02 已依判準六逐筆讀 `gh pr diff` 與現行檔案重審，整體不採用（#194 整包不採用，但其中一個 `agent.ts` hunk 經判準六判定為本 fork 也有的缺陷，已於 fork 另行實作，見 [`DIVERGENCE.md`](DIVERGENCE.md) 的 agent／items／publish／v1／openapi 列）：

- #56（週報公開 API）：不移植。其 `agent.ts` 只改 `agentGuide()` 的一行週報說明，`http-policy.ts` 只在 `V1_CACHE_CONTROL` 加 `weeklies`／`latestWeekly`／`weeklyByWeek`；現行 fork 已無該常數，週報 v1 端點改由 `apps/api/src/routes/v1.ts` 的 `weeklies` 路徑與 `V1_OPERATIONS` 提供，`agentGuide()` 也已改由模組組裝。該 PR 動的行不含 fork 補丁（`linkText` 反斜線跳脫在 `agent.ts:42`、`replaceAll("*", () => …)` 在 `http-policy.ts:85`），無衝突，也不涉及連結跳脫或轉址替換缺陷。
- #100（把「推薦理由」「AI 評分」改讀 `ITEM_COPY`）：不移植，現行 fork 已有等效。`site/site.ts` 已有 `ITEM_COPY.reasonLabel`／`showScore`，`FeedItem.tsx:118`、`item.tsx:238,413,511`、`agent.ts:71,79` 已經使用；該 PR 的 `agent.ts`／`item.tsx`／`FeedItem.tsx` 改動只是文案常數化，不碰 `linkText`、`isPhone()` 或目錄邊界鍵盤攔截。
- #194（大型介面改版，另含 ask 模組、遷移、部署 workflow，`gh pr view 194` 回報 338 檔）：不採用。其 `FeedItem.tsx`／`item.tsx` 改動是 spotlight 卡片、標題 `viewTransitionName`、Toast 重構、入選說明面板；`FeedItem.tsx` 的 `IntentLink viewTransition` 在 PR 側仍無條件啟用，且再替標題加共享 view-transition 名稱，與本 fork 的 phone 停用（`viewTransition={!isPhone()}`，WebKit 回歸）方向相反，採用會重新暴露那個缺陷。`navigation-performance.test.ts` 的改動只是把 fixture 分類換成 `new-games`／`esports` 遊戲行業分類，沒有 router／DOM 一致性斷言，無法取代 fork 的回歸。也不涉及 `item.tsx` 的目錄邊界鍵盤攔截（hunk 止於 ReadingProgress 與 Toast 一帶）。
  - 另有兩個後端檔：`apps/api/src/routes/agent.ts`（+11／−3）讓模組 ability 接受可選查詢參數並把業務錯誤轉成 problem 回應，屬新功能，不採用。`packages/backend/src/publication/agent.ts`（+29／−3）新增 `itemTimeBits`，在 agent 輸出加「站內時間 `timelineAt`」，來源與站內時間差 1 分鐘以上才另列「原文發布於」，並在 `BRIEF_HINTS` 提示「最近 N 小時」要按站內時間過濾。**本 fork 當時有同樣缺陷**：`v1.ts` 的 `latest`／`search` 以 `p.sort_at`／`p.timeline_at` 判視窗與排序（agent 走 `by: "timeline"`），但 `V1ItemPayload` 沒有 `timelineAt`，`itemLines` 只印 `發布於 publishedAt`。條目 `publishedAt` 早於進站時間時，agent 依畫面上的時間做「最近 N 小時」過濾會誤刪視窗內的條目；這與服務端視窗語意不一致，不是 fork 獨有但 fork 同樣中招。**值得移植，但不能整段套用**：該 hunk 的上下文是舊的未跳脫 `linkText` 正則（`/([[\]])/g`），而 fork 是 `/([\\[\]])/g`（`agent.ts:42`，反斜線跳脫安全修正），整段套用會把補丁蓋掉；且 `V1ItemPayload` 與帳本 payload 沒有 `timelineAt`，要先擴充公開契約。2026-11-02 已於 fork 另行實作（保留反斜線跳脫；`V1ItemPayload`、帳本 payload 與 v1 OpenAPI 加可選 `timelineAt`；舊帳本缺欄位時退回原輸出；回歸測試在 `tests/fork-security-fixes.standalone.test.ts`），分岔列見 [`DIVERGENCE.md`](DIVERGENCE.md)。舊 `selected_ledger` payload 不回填：缺欄位時維持原輸出，個別條目重新 sync 時自然帶上。
- #258（分享卡片按鈕）：不採用。`item.tsx` 改動是把「分享卡片」做成原文連結旁的按鈕、手機工具列 `onShare` 改開海報、並在手機動作表新增分享列；這是版面偏好，現行 fork 已可從選單與手機動作表使用「生成分享海報」（`item.tsx:346,362`）。不涉及目錄邊界鍵盤攔截，與 fork 補丁無衝突，也未修任何本 fork 的缺陷。

查證範圍：四筆 diff 皆以 `gh pr diff` 或 `gh api pulls/<n>/files`（#194 的整份 diff 過大，改取檔案 patch）唯讀取得；未在本機執行這些 PR 的測試，結論來自 diff 與現行程式碼比對。

## Open issues

| Issue | 決定 | 重新審查條件 |
|---:|---|---|
| [#261](https://github.com/KKKKhazix/AIHOT/issues/261) | **2026-11-01 上游 closed（completed）**，隨 #263 處理。舊判讀：模組恢復全文譯文的寫入入口提案；與 PR #263 同一件事，本 fork 暫不跟。 | #263 合併或 issue 有結論。 |
| [#267](https://github.com/KKKKhazix/AIHOT/issues/267) | **上游已 closed**，由 #291 實作站點補充字體（`7265071`），隨整樹採納。舊判讀：分享圖允許站點補充字體（補 Noto Sans SC 子集缺字）。本 fork 沒有自訂分享圖字體的需求；缺字只影響罕用字。 | 上游提出實作，或本 fork 站點出現分享圖缺字。 |
| [#270](https://github.com/KKKKhazix/AIHOT/issues/270) | 使用者詢問公眾號與社媒信源為何常被阻擋；純提問、無缺陷、無 PR，不需動作。2026-10-26 上游維護者回覆並**關閉**（狀態由 open 變 closed）：公眾號走 `mp_account`（`DAJIALA_KEY`）、X 走 `x_search`，其他走 RSSHub／外部推送，設定見 `docs/sources.md`；仍無程式變更。 | 上游重開，或出現缺陷結論或關聯 PR。 |
| [#271](https://github.com/KKKKhazix/AIHOT/issues/271) | **2026-10-26 上游關閉**：由 `aa8e5b1`（PR #273，告警 Webhook）實作，本 fork 已隨 commit 軸採納。以下為原判讀：詢問飛書系統告警為何走應用機器人而非 Webhook，建議告警可選 Webhook。**不是缺陷、無 PR**：維護者 2026-10-26 回覆原因（內部群同時轉發帶截圖的反饋，圖片上傳只有應用機器人能做），「告警單獨走 Webhook 要先在產品上定」，尚無結論。本 fork 實況：`packages/backend/src/notify/feishu.ts:111-121` 的 `sendAlert` 只走 `FEISHU_ALERT_CHAT_ID`／`FEISHU_INTERNAL_CHAT_ID` 應用機器人，且 `FEISHU_INTERNAL_ENABLED` 預設關（`.env.example:73`）；本 fork 未啟用飛書，上游額度痛點不適用（判準七：理由的主詞是飛書個人免費企業的使用者，不是本 fork）。不移植、無需動作。 | 上游出現告警 Webhook 的 PR／commit，或本 fork 開啟 `FEISHU_INTERNAL_ENABLED`。 |

已關閉的舊追蹤項（#67、#77、#86、#88）全部在上游關閉，結論見上節。#88（推理模型 `max_tokens`）已由 #105 的「推理模型額度」處理，workaround `LLM_EXTRA_JSON` 不再需要；README 已記載 `LLM_REASONING_TOKENS`。

## Branches, tags, releases

- 上游分支：只有 `main`（2026-10-28 `git ls-remote` 為 `79d962e`）；無 tag、無 GitHub Release。issue 編號 #272 查詢回 404（已刪除或移轉），沒有可審內容。
- 本 fork 分支：只有 `main`（`ci/job-names-20261024`、`security/alerts-20261024`、`tmp-probe-delete` 已於 2026-10-25 清除）；無 tag、無 Release。
