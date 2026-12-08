export const SUPPORTED_LOCALES = ['zh-CN', 'zh-TW', 'en']

export function detectDefaultLocale() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : [navigator.language]
  for (const candidate of candidates) {
    if (typeof candidate !== 'string' || !candidate.trim()) continue
    const normalized = candidate.toLowerCase()
    if (normalized.startsWith('zh')) return /(?:tw|hk|mo|hant)/i.test(normalized) ? 'zh-TW' : 'zh-CN'
    if (normalized.startsWith('en')) return 'en'
  }
  return 'en'
}

const catalogs = {
  'zh-TW': {
    '更多操作': '更多操作', '打开文件': '開啟檔案', '打开目录': '開啟資料夾', '全局搜索': '全域搜尋', '任务': '任務', '目录': '目錄', '大纲': '大綱',
    '搜索标题、目录或文件…': '搜尋標題、目錄或檔案…', '导出大纲截图': '匯出大綱截圖', '还没有导出任务': '尚無匯出任務', '清除已完成': '清除已完成', '导出 PDF': '匯出 PDF', '导出 PNG': '匯出 PNG', '导出 PDF 或 PNG 后，可在这里查看进度和结果': '匯出 PDF 或 PNG 後，可在這裡查看進度和結果',
    '偏好设置': '偏好設定', '开源项目': '開源專案', '收缩侧边栏': '收合側邊欄', '展开侧边栏': '展開側邊欄', '打开的文档': '已開啟的文件',
    '扩展已经更新，为了保证功能正常的使用，请先刷新页面。': '擴充功能已更新，為確保功能正常，請先重新整理頁面。', '刷新页面': '重新整理頁面', '直接打开本地 Markdown 需要启用“允许访问文件网址”。': '直接開啟本機 Markdown 需要啟用「允許存取檔案網址」。', '开启权限': '開啟權限',
    '如何直接在 Chrome 中打开本地文件？': '如何在 Chrome 中直接開啟本機檔案？', '开启 1 个开关，即可在浏览器中双击或拖拽任意 Markdown 文件直接阅读': '開啟 1 個選項，即可在瀏覽器中雙擊或拖曳 Markdown 檔案直接閱讀', '点击下方按钮前往扩展设置': '點擊下方按鈕前往擴充功能設定', '打开“允许访问文件网址”': '開啟「允許存取檔案網址」', '开启权限后，刷新页面即可开始阅读': '開啟權限後，重新整理頁面即可開始閱讀', '我知道了': '我知道了',
    '打开 Markdown 文档': '開啟 Markdown 文件', '在 Chrome 中畅享原生级排版与极速渲染，本地离线解析，隐私零上传。': '在 Chrome 中享受原生排版與快速呈現，本機離線解析，保障隱私。', '选择文件': '選擇檔案', '选择目录': '選擇資料夾', '也可以将 Markdown 文件或整个目录直接拖入此页面': '也可以將 Markdown 檔案或整個資料夾直接拖曳到此頁面',
    '多级大纲与目录': '多層大綱與目錄', '智能层级解析，支持大纲导出长图': '智慧層級解析，支援大綱匯出長圖', '流程图与公式': '流程圖與公式', '支持 Mermaid 绘图与 KaTeX 科学排版': '支援 Mermaid 圖表與 KaTeX 數學排版', '秒级全局搜索': '秒級全域搜尋', '双击 Shift 键快速检索所有文档内容': '連按兩次 Shift 快速搜尋所有文件內容', '纯本地离线运行': '純本機離線執行', '沙箱环境解析，隐私数据绝不上云': '在沙箱環境解析，隱私資料絕不上雲端',
    '松开即可在此打开': '放開即可在此開啟', '支持拖入 Markdown 文档或整个项目目录': '支援拖曳 Markdown 文件或整個專案資料夾', '关于刷新后继续阅读': '關於重新整理後繼續閱讀', '本地文件持久化阅读小建议': '本機檔案持續閱讀小建議', '当前方式': '目前方式', '推荐方式': '建議方式', '不再提示': '不再提示', '前往开启': '前往開啟', '关闭提示': '關閉提示',
    '搜索目录树中的所有 Markdown 文档': '搜尋目錄樹中的所有 Markdown 文件', '搜索范围': '搜尋範圍', '已选目录 (0 个)': '已選目錄 (0 個)', '打开的文档 (0 个)': '已開啟的文件 (0 個)', '搜索已选目录中的文档': '搜尋已選目錄中的文件', '输入文字后，将按文档列出匹配内容': '輸入文字後，將依文件列出符合的內容', '输入关键词开始搜索': '輸入關鍵字開始搜尋', '选择': '選取', '打开': '開啟', '清空搜索': '清除搜尋', '清空': '清除', '关闭全局搜索': '關閉全域搜尋', '关闭（Esc）': '關閉（Esc）',
    '偏好设置分类': '偏好設定分類', '外观与主题': '外觀與主題', '排版与阅读': '排版與閱讀', '导出设置': '匯出設定', '数据与隐私': '資料與隱私', '关于软件': '關於軟體', '打开偏好设置': '開啟偏好設定', '退出此弹窗': '關閉此視窗', '关闭偏好设置 (ESC)': '關閉偏好設定 (ESC)', '关闭': '關閉', '选择适合您阅读环境的色彩风格，偏好设置将自动保存并记录。': '選擇適合閱讀環境的色彩風格，偏好設定會自動儲存。',
    '跟随系统': '跟隨系統', '根据系统或浏览器的深浅色模式自动自适应切换': '依照系統或瀏覽器的深色／淺色模式自動切換', '明亮浅色': '明亮淺色', '明亮清爽浅色模式，还原纸质级纯净阅读质感': '清爽明亮的淺色模式，呈現紙本般的閱讀質感', '极客暗黑': '極客深色', '极客暗黑高对比模式，护眼沉浸，特别适合夜晚与代码排版': '高對比深色模式，適合夜間閱讀與程式碼排版',
    '正文缩放与排版': '正文縮放與排版', 'Markdown 内容区宽度': 'Markdown 內容區寬度', '调整正文两侧阅读边距与中心视口黄金宽度比例': '調整正文兩側邊距與中央閱讀區寬度', '重置': '重設', '窄版 (60%)': '窄版 (60%)', '标准 (72%)': '標準 (72%)', '宽屏 (85%)': '寬版 (85%)', '全宽 (100%)': '全寬 (100%)', '代码块排版': '程式碼區塊排版', '代码区自动换行': '程式碼自動換行', '阅读辅助': '閱讀輔助', '显示阅读进度百分比': '顯示閱讀進度百分比', '提示': '提示', '自动滚动阅读': '自動捲動閱讀', '精读': '精讀', '适中': '適中', '速览': '快速瀏覽',
    '文档转长图': '文件轉長圖', '单张图片最大高度限制': '單張圖片最大高度限制', '图片清晰度': '圖片清晰度', '导出像素比': '匯出像素比', '导出图片下载': '匯出圖片下載', '网络图片下载失败时自动重试': '網路圖片下載失敗時自動重試', '失败重试次数': '失敗重試次數', '单次请求超时': '單次請求逾時', '本地存储与隐私': '本機儲存與隱私', '清除所有本地数据与缓存': '清除所有本機資料與快取', '清除所有数据': '清除所有資料', '不可撤销': '無法復原', '官方主页': '官方網站', '访问': '前往', '联系与反馈': '聯絡與意見回饋', '复制': '複製', '复制失败：': '複製失敗：', '已复制': '已複製', '已复制原始内容': '已複製原始內容', '已复制名称': '已複製名稱', '已复制路径': '已複製路徑', '已复制文件路径': '已複製檔案路徑', '没有可复制的内容': '沒有可複製的內容', '浏览器未能访问剪贴板': '瀏覽器無法存取剪貼簿',
    '已移除打开的目录': '已移除開啟的資料夾', '暂无 Markdown 文件': '尚無 Markdown 檔案', '目录树已更新': '目錄樹已更新', '文件已更新': '檔案已更新', '搜索失败': '搜尋失敗', '文档加载失败': '文件載入失敗', '文档内容为空': '文件內容為空', '读取文件失败': '讀取檔案失敗', '读取 Markdown 文档失败': '讀取 Markdown 文件失敗', '已重新加载': '已重新載入', '打开失败': '開啟失敗', '取消等待': '取消等待', '加载图片': '載入圖片', '文档统计': '文件統計', '文档目录': '文件目錄', '全部': '全部', '文件': '檔案', '批量新增': '批次新增', '批量删除': '批次刪除', '目录变更': '目錄變更', '恢复默认': '還原預設值', '当前为本篇文档临时设置，关闭标签页后自动失效。': '此設定僅套用於目前文件，關閉分頁後即失效。',
  },
  en: {
    '更多操作': 'More actions', '打开文件': 'Open file', '打开目录': 'Open folder', '全局搜索': 'Global search', '任务': 'Tasks', '目录': 'Files', '大纲': 'Outline',
    '搜索标题、目录或文件…': 'Search titles, folders, or files…', '导出大纲截图': 'Export outline image', '还没有导出任务': 'No export tasks yet', '清除已完成': 'Clear completed', '导出 PDF': 'Export PDF', '导出 PNG': 'Export PNG', '导出 PDF 或 PNG 后，可在这里查看进度和结果': 'Export a PDF or PNG to view progress and results here',
    '偏好设置': 'Preferences', '开源项目': 'Open-source project', '收缩侧边栏': 'Collapse sidebar', '展开侧边栏': 'Expand sidebar', '打开的文档': 'Open documents',
    '扩展已经更新，为了保证功能正常的使用，请先刷新页面。': 'The extension has been updated. Refresh this page to continue.', '刷新页面': 'Refresh page', '直接打开本地 Markdown 需要启用“允许访问文件网址”。': 'Enable “Allow access to file URLs” to open local Markdown directly.', '开启权限': 'Enable access',
    '如何直接在 Chrome 中打开本地文件？': 'How do I open local files directly in Chrome?', '开启 1 个开关，即可在浏览器中双击或拖拽任意 Markdown 文件直接阅读': 'Enable one setting to open Markdown files in the browser by double-clicking or dragging them in', '点击下方按钮前往扩展设置': 'Open the extension settings using the button below', '打开“允许访问文件网址”': 'Enable “Allow access to file URLs”', '开启权限后，刷新页面即可开始阅读': 'Refresh this page after enabling access to start reading', '我知道了': 'Got it',
    '打开 Markdown 文档': 'Open a Markdown document', '在 Chrome 中畅享原生级排版与极速渲染，本地离线解析，隐私零上传。': 'Read Markdown in Chrome with polished typography and fast offline rendering. Your files stay private.', '选择文件': 'Choose file', '选择目录': 'Choose folder', '也可以将 Markdown 文件或整个目录直接拖入此页面': 'You can also drag a Markdown file or folder onto this page',
    '多级大纲与目录': 'Nested outlines and folders', '智能层级解析，支持大纲导出长图': 'Smart heading structure and outline image export', '流程图与公式': 'Diagrams and equations', '支持 Mermaid 绘图与 KaTeX 科学排版': 'Mermaid diagrams and KaTeX math typesetting', '秒级全局搜索': 'Fast global search', '双击 Shift 键快速检索所有文档内容': 'Double-tap Shift to search across documents', '纯本地离线运行': 'Private and offline', '沙箱环境解析，隐私数据绝不上云': 'Files are parsed locally and never uploaded',
    '松开即可在此打开': 'Release to open here', '支持拖入 Markdown 文档或整个项目目录': 'Drop a Markdown document or project folder', '关于刷新后继续阅读': 'Continue reading after refresh', '本地文件持久化阅读小建议': 'A tip for keeping local files available', '当前方式': 'Current method', '推荐方式': 'Recommended', '不再提示': 'Do not show again', '前往开启': 'Enable now', '关闭提示': 'Close notice',
    '搜索目录树中的所有 Markdown 文档': 'Search all Markdown documents in the folder tree', '搜索范围': 'Search scope', '已选目录 (0 个)': 'Selected folders (0)', '打开的文档 (0 个)': 'Open documents (0)', '搜索已选目录中的文档': 'Search selected folders', '输入文字后，将按文档列出匹配内容': 'Enter text to see matching content grouped by document', '输入关键词开始搜索': 'Enter a keyword to search', '选择': 'Select', '打开': 'Open', '清空搜索': 'Clear search', '清空': 'Clear', '关闭全局搜索': 'Close global search', '关闭（Esc）': 'Close (Esc)',
    '偏好设置分类': 'Preference categories', '外观与主题': 'Appearance', '排版与阅读': 'Reading', '导出设置': 'Export', '数据与隐私': 'Data & privacy', '关于软件': 'About', '打开偏好设置': 'Open preferences', '退出此弹窗': 'Close this dialog', '关闭偏好设置 (ESC)': 'Close preferences (Esc)', '关闭': 'Close', '选择适合您阅读环境的色彩风格，偏好设置将自动保存并记录。': 'Choose a color theme for your reading environment. Preferences are saved automatically.',
    '跟随系统': 'System', '根据系统或浏览器的深浅色模式自动自适应切换': 'Automatically match your system or browser theme', '明亮浅色': 'Light', '明亮清爽浅色模式，还原纸质级纯净阅读质感': 'A clean, bright theme with a paper-like reading feel', '极客暗黑': 'Dark', '极客暗黑高对比模式，护眼沉浸，特别适合夜晚与代码排版': 'A high-contrast theme for night reading and code',
    '正文缩放与排版': 'Content layout', 'Markdown 内容区宽度': 'Markdown content width', '调整正文两侧阅读边距与中心视口黄金宽度比例': 'Adjust page margins and the width of the reading area', '重置': 'Reset', '窄版 (60%)': 'Narrow (60%)', '标准 (72%)': 'Standard (72%)', '宽屏 (85%)': 'Wide (85%)', '全宽 (100%)': 'Full width (100%)', '代码块排版': 'Code blocks', '代码区自动换行': 'Wrap code lines', '阅读辅助': 'Reading aids', '显示阅读进度百分比': 'Show reading progress', '提示': 'Notices', '自动滚动阅读': 'Auto-scroll reading', '精读': 'Careful', '适中': 'Comfortable', '速览': 'Quick scan',
    '文档转长图': 'Document images', '单张图片最大高度限制': 'Maximum image height', '图片清晰度': 'Image quality', '导出像素比': 'Export pixel ratio', '导出图片下载': 'Image downloads', '网络图片下载失败时自动重试': 'Retry failed image downloads', '失败重试次数': 'Retry attempts', '单次请求超时': 'Request timeout', '本地存储与隐私': 'Local storage & privacy', '清除所有本地数据与缓存': 'Clear local data and cache', '清除所有数据': 'Clear all data', '不可撤销': 'Cannot be undone', '官方主页': 'Website', '访问': 'Visit', '联系与反馈': 'Contact & feedback', '复制': 'Copy', '复制失败：': 'Copy failed: ', '已复制': 'Copied', '已复制原始内容': 'Source copied', '已复制名称': 'Name copied', '已复制路径': 'Path copied', '已复制文件路径': 'File path copied', '没有可复制的内容': 'Nothing to copy', '浏览器未能访问剪贴板': 'The browser could not access the clipboard',
    '暂无 Markdown 文件': 'No Markdown files', '目录树已更新': 'Folder tree updated', '文件已更新': 'File updated', '搜索失败': 'Search failed', '文档加载失败': 'Document failed to load', '文档内容为空': 'The document is empty', '读取文件失败': 'Could not read the file', '读取 Markdown 文档失败': 'Could not read the Markdown document', '已重新加载': 'Reloaded', '打开失败': 'Could not open', '取消等待': 'Cancel wait', '加载图片': 'Load image', '文档统计': 'Document statistics', '文档目录': 'Document folders', '全部': 'All', '文件': 'Files', '批量新增': 'Items added', '批量删除': 'Items removed', '目录变更': 'Folder changes', '恢复默认': 'Restore default', '当前为本篇文档临时设置，关闭标签页后自动失效。': 'This setting applies to this document and resets when its tab is closed.',
  },
}

Object.assign(catalogs['zh-TW'], {
  '界面语言': '介面語言', '语言': '語言', '选择界面语言': '選擇介面語言', '简体中文': '簡體中文', '繁體中文': '繁體中文', 'English': 'English', '主题模式': '主題模式', '浅色': '淺色', '深色': '深色', '重置 72%': '重設 72%', '50,000 px (默认)': '50,000 px (預設)', '100,000 px (最大)': '100,000 px (上限)', '1.5× (默认)': '1.5× (預設)', '4.0× (最大)': '4.0× (上限)',
  '代码区自动换行': '程式碼自動換行', '开启后 Markdown 文档中的代码块会按内容区宽度自动折行；关闭后保持单行并支持横向滚动。': '開啟後，Markdown 文件中的程式碼區塊會依內容區寬度自動換行；關閉後維持單行並支援水平捲動。', '显示阅读进度百分比': '顯示閱讀進度百分比', '在文档右上角显示当前阅读进度，关闭后隐藏进度徽标。': '在文件右上角顯示目前閱讀進度，關閉後隱藏進度標記。', '打开文件或目录后显示刷新提醒': '開啟檔案或資料夾後顯示重新整理提醒', '提醒通过选择或拖入打开的内容在刷新后可能需要重新打开。': '提醒您，透過選取或拖曳開啟的內容在重新整理後可能需要重新開啟。',
  '作为每篇文档自动滚动的默认值。文档右上角可以临时调整，临时设置不会影响这里，关闭文档后自动失效。': '作為每篇文件自動捲動的預設值。可在文件右上角暫時調整；暫時設定不會影響此處，關閉文件後即失效。', '当前基准速度：约': '目前基準速度：約', '像素/秒': '像素/秒', '舒适匀速': '舒適速度', '◷ 默认滚动间隔': '◷ 預設捲動間隔', '毫秒': '毫秒', '↕ 默认滚动幅度': '↕ 預設捲動幅度', '点': '點',
  '超过该高度后，文档转图片将自动按阅读逻辑平滑拆分为多张高清图片并顺序编号。': '超過此高度後，文件轉圖片會依閱讀順序平滑拆分為多張高畫質圖片並依序編號。', '重置默认': '重設為預設值', '数值越高，导出图片越清晰，同时会增加内存占用和导出时间。': '數值越高，匯出圖片越清晰，但會增加記憶體使用量與匯出時間。', '导出长图或 PDF 时若包含外部网络图片，遇网络波动将按设定规则重试，超时后显示失败占位图。': '匯出長圖或 PDF 若包含外部網路圖片，遇到網路波動時會依設定重試；逾時後會顯示失敗佔位圖。', '0 ~ 10 次，0 表示不重试': '0～10 次，0 表示不重試', '单张网络图片最长等待时长': '單張網路圖片最長等待時間', '次': '次', '秒': '秒',
  '隐私安全保证：您的文档完全运行在本地浏览器沙箱中，绝不上传任何外部网络。': '隱私安全保證：您的文件完全在本機瀏覽器沙箱中執行，絕不會上傳至外部網路。', '危险操作': '危險操作', '清除所有本地数据与缓存': '清除所有本機資料與快取', '不可撤销': '無法復原', '将彻底清空保存在此 Chrome 中的 IndexedDB 工作区、已打开标签、本地目录树展开记录及个性化偏好。您的原始本地 Markdown 文件不会受到任何改动。': '這會徹底清除儲存在此 Chrome 中的 IndexedDB 工作區、已開啟分頁、本機目錄樹展開記錄及個人化偏好。原始本機 Markdown 檔案不會受到影響。',
  '直接打开或拖入': '直接開啟或拖曳', '前往开启“允许访问文件网址”': '前往開啟「允許存取檔案網址」', '本地文件直开权限已就绪，可在 Chrome 中直接打开或关联': '本機檔案直接開啟權限已就緒，可在 Chrome 中直接開啟或關聯', '开启权限后，也可以将本地 Markdown 文件拖入任意 Chrome 标签页直接打开，文件会替换该标签页的当前内容。': '開啟權限後，也可以將本機 Markdown 檔案拖曳至任意 Chrome 分頁直接開啟，檔案會取代該分頁目前的內容。', '通过选择或拖入当前工作区打开的文件和目录，刷新网页（⌘R / F5）后需要重新打开。': '透過選取或拖曳至目前工作區開啟的檔案與資料夾，在重新整理網頁（⌘R / F5）後需要重新開啟。', '💡 推荐方式': '💡 建議方式', '将本地': '將本機', '文件直接拖入': '檔案直接拖曳至', 'Chrome 顶部标签栏': 'Chrome 頂部分頁列', '打开，刷新后仍可自动保持阅读位置。': '開啟，重新整理後仍可自動保留閱讀位置。', '在 Chrome 直接打开本地文件前，需在扩展详情页开启「允许访问文件网址」。': '在 Chrome 直接開啟本機檔案前，請先在擴充功能詳細資料頁開啟「允許存取檔案網址」。',
  '高颜值、现代化的原生 Markdown 阅读器。': '現代化的原生 Markdown 閱讀器。', '支持 LaTeX 矢量数学公式、Mermaid 流程图拓扑、Viewer.js 沉浸大图与多根目录浏览。': '支援 LaTeX 向量數學公式、Mermaid 流程圖、Viewer.js 沉浸式圖片檢視與多根目錄瀏覽。', 'KaTeX 矢量公式': 'KaTeX 向量公式', 'Mermaid 拓扑': 'Mermaid 圖表', 'Viewer.js 4K 沉浸': 'Viewer.js 沉浸檢視', '本地绝对安全': '本機隱私安全', '© 2026 Lumina Studio. 保留所有权利。': '© 2026 Lumina Studio. 保留所有權利。',
  // 标签页右键菜单
  '重新加载': '重新載入', '新页面打开': '在新分頁開啟', '查看源码': '檢視原始碼', '下载原始内容': '下載原始內容', '复制标题': '複製標題', '复制路径': '複製路徑', '关闭当前': '關閉目前分頁', '关闭左侧': '關閉左側分頁', '关闭右侧': '關閉右側分頁', '关闭其它': '關閉其他分頁', '关闭所有': '關閉所有分頁',
  // 全局搜索
  '搜索已选目录中的 Markdown 文档': '搜尋已選目錄中的 Markdown 文件', '搜索所有已打开的 Markdown 文档': '搜尋所有已開啟的 Markdown 文件', '搜索已打开的文档': '搜尋已開啟的文件',
  // 自动滚动弹窗与文档内控件
  '自动滚动阅读设置': '自動捲動閱讀設定', '已暂停': '已暫停', '正在阅读': '正在閱讀', '速度预设': '速度預設', '◴ 精读': '◴ 精讀', '▤ 适中': '▤ 適中', 'ϟ 速览': 'ϟ 快速瀏覽',
  '当前速度：约': '目前速度：約', '细致精读': '細緻精讀', '快速速览': '快速瀏覽', '时间间隔': '時間間隔', '滚动幅度': '捲動幅度',
  '减少时间间隔': '減少時間間隔', '增加时间间隔': '增加時間間隔', '减少滚动幅度': '減少捲動幅度', '增加滚动幅度': '增加捲動幅度',
  '开始阅读': '開始閱讀', '暂停阅读': '暫停閱讀', '回顶': '回頂部', '默认': '預設', '自动阅读进行中': '自動閱讀進行中',
  '当前为全局默认配置，修改后仅在此文档生效。': '目前為全域預設設定，修改後僅在此文件生效。',
  '回到顶部': '回到頂部', '去到底部': '前往底部', '点击跳转至相应查阅进度': '點擊跳轉至對應閱讀進度',
  // index.html & 工具栏 & 提示补全
  '双 Shift': '連按兩次 Shift', '“允许访问文件网址”': '「允許存取檔案網址」', '文档': '文件', '打开 Markdown 文件 (⌘O)': '開啟 Markdown 檔案 (⌘O)', '打开本地目录': '開啟本機資料夾', '全局搜索（双击 Shift）': '全域搜尋（連按兩次 Shift）', '共 0 个文档': '共 0 個文件', '侧边栏面板': '側邊欄面板', '目录搜索类型': '目錄搜尋類型', '偏好设置 (⌘,)': '偏好設定 (⌘,)', '查看 Shiming Markdown 开源项目': '檢視 Shiming Markdown 開源專案',
  '访问官方网站：md.withqq.com': '前往官方網站：md.withqq.com', '点击复制联系邮箱 puppylyx@gmail.com': '點擊複製聯絡信箱 puppylyx@gmail.com', '复制联系方式 puppylyx@gmail.com': '複製聯絡方式 puppylyx@gmail.com',
  '搜索大纲标题…': '搜尋大綱標題…', '搜索目录与文件…': '搜尋目錄與檔案…', '移除目录': '移除資料夾',
  // 大纲与目录空状态
  '暂无文档大纲': '尚無文件大綱', '打开 Markdown 文档后即可查看大纲导航': '開啟 Markdown 文件後即可檢視大綱導覽', '当前文档没有标题': '目前文件沒有標題', '文档中未包含 # 一级至六级标题，添加标题后可自动生成多级大纲目录': '文件中未包含 # 一至六級標題，新增標題後將自動產生多層大綱', '没有匹配的标题': '沒有符合的標題', '暂无打开的目录': '尚無開啟的資料夾', '点击上方“打开目录”或拖拽文件夹至窗口浏览': '點擊上方「開啟資料夾」或拖曳資料夾至視窗瀏覽',
  // 文档内工具栏与任务状态
  '放大': '放大', '缩小': '縮小', '适应画布': '符合畫布', '全屏': '全螢幕', '导出图片': '匯出圖片', '导出流程图图片': '匯出流程圖圖片', '复制代码': '複製程式碼', '导出代码图片': '匯出程式碼圖片', '导出表格图片': '匯出表格圖片', '按住 Command 点击预览': '按住 Command 點擊預覽', '按住 Ctrl 点击预览': '按住 Ctrl 點擊預覽', '双击恢复默认': '連按兩下還原預設值', '文档已查阅完毕 (100%)，点击返回顶部': '文件已閱讀完畢 (100%)，點擊返回頂部',
  '正在取消…': '正在取消…', '导出成功': '匯出成功', '已取消': '已取消', '导出失败': '匯出失敗', '取消中…': '取消中…', '取消': '取消', '移除任务': '移除任務', '准备中…': '準備中…', '准备导出…': '準備匯出…', '导出中…': '匯出中…', '解析失败': '解析失敗', '正在加载 Markdown 文档': '正在載入 Markdown 文件', '导出已开始，可在左侧任务列表查看进度': '匯出已開始，可在左側任務清單檢視進度', '导出已取消': '匯出已取消', '导出完成': '匯出完成', '已复制标题': '已複製標題', '已复制完整 URL': '已複製完整 URL', '已复制绝对路径': '已複製絕對路徑',
  // index.html 补全 (aria-label)
  '减少默认滚动间隔': '減少預設捲動間隔', '默认滚动间隔': '預設捲動間隔', '增加默认滚动间隔': '增加預設捲動間隔',
  '减少默认滚动幅度': '減少預設捲動幅度', '默认滚动幅度': '預設捲動幅度', '增加默认滚动幅度': '增加預設捲動幅度',
  '减少重试次数': '減少重試次數', '图片下载失败重试次数': '圖片下載失敗重試次數', '增加重试次数': '增加重試次數',
  '减少请求超时时间': '減少請求逾時時間', '图片下载请求超时时间': '圖片下載請求逾時時間', '增加请求超时时间': '增加請求逾時時間',
  // 偏好设置副标题与控件
  '自适应正文视口黄金比例与长行折行排版规则。': '自適應正文視窗比例與長行自動換行排版規則。',
  '配置文件转图片分页切片与高质量 PDF 导出。': '設定文件轉圖片分頁切片與高畫質 PDF 匯出。',
  '管理保存在 Chrome 本地存储、缓存以及 IndexedDB 数据库中的工作区数据。': '管理儲存在 Chrome 本機儲存、快取與 IndexedDB 資料庫中的工作區資料。',
  '最小值': '最小值', '最大值': '最大值',
  '打开 Markdown 文件 (Ctrl+O)': '開啟 Markdown 檔案 (Ctrl+O)', '偏好设置 (Ctrl+,)': '偏好設定 (Ctrl+,)',
  // 文档内控件、预览与目录树
  'Markdown 文档': 'Markdown 文件', '图片预览': '圖片預覽', '复制文件路径': '複製檔案路徑', '复制 Markdown 原始内容': '複製 Markdown 原始內容',
  '在 Markdown 中使用 # 快速创建标题': '在 Markdown 中使用 # 快速建立標題', '正在加载图片并恢复阅读位置…': '正在載入圖片並還原閱讀位置…',
  '代码已复制到剪贴板': '程式碼已複製到剪貼簿', '已复制联系方式': '已複製聯絡方式',
  '搜索目录和文件名…': '搜尋目錄與檔案名稱…', '正在搜索…': '正在搜尋…', '（空行）': '（空行）',
  '(暂无 Markdown)': '(尚無 Markdown)', '(暂无 Markdown 文件)': '(尚無 Markdown 檔案)', '该目录下暂无可预览的 Markdown 文件': '此目錄下尚無可預覽的 Markdown 檔案',
  '新增文件': '新增檔案', '新增目录': '新增目錄', '删除文件': '刪除檔案', '删除目录': '刪除目錄',
  '已从打开的标签中移除': '已從開啟的分頁中移除', '已同步外部变更并重新渲染': '已同步外部變更並重新渲染',
  // 导出任务状态与进度
  '正在取消': '正在取消', '大纲内容为空': '大綱內容為空', '准备大纲 PNG 分片': '準備大綱 PNG 分片', '生成大纲 PNG 分片': '產生大綱 PNG 分片',
  '打包 ZIP': '打包 ZIP', '大纲 PNG 图片已下载': '大綱 PNG 圖片已下載', '文档渲染尚未完成': '文件渲染尚未完成',
  '准备 PNG 分片': '準備 PNG 分片', '生成 PNG 分片': '產生 PNG 分片', 'PNG 图片已下载': 'PNG 圖片已下載',
  '分析文档版面': '分析文件版面', '文档中没有可导出的内容': '文件中沒有可匯出的內容',
  '生成 PDF 页面': '產生 PDF 頁面', '渲染 PDF 页面': '渲染 PDF 頁面', '写入 PDF 页面': '寫入 PDF 頁面', '生成 PDF 文件': '產生 PDF 檔案', 'PDF 文件已下载': 'PDF 檔案已下載',
  // Toast 与错误提示
  '代码图片生成失败': '程式碼圖片產生失敗', '表格尺寸无效': '表格尺寸無效', '表格图片生成失败': '表格圖片產生失敗', '流程图图片生成失败': '流程圖圖片產生失敗',
  '图片下载失败': '圖片下載失敗', '请检查网络或图片访问权限': '請檢查網路或圖片存取權限',
  '原始内容尚未加载完成': '原始內容尚未載入完成', '原始内容不可用': '原始內容無法使用',
  '导出文件大小无效': '匯出檔案大小無效', '导出文件读取失败': '匯出檔案讀取失敗', '导出后台清理失败': '匯出背景清理失敗',
  'PDF 后台处理失败': 'PDF 背景處理失敗', 'PNG 分片传输失败': 'PNG 分片傳輸失敗', '图片导出后台处理失败': '圖片匯出背景處理失敗',
  '无法确认文件的绝对路径：请从该文件所在目录的 file:// 页面打开': '無法確認檔案的絕對路徑：請從該檔案所在目錄的 file:// 頁面開啟',
  '原文档标签已关闭': '原文件分頁已關閉', '当前文件没有可直接打开的地址': '目前檔案沒有可直接開啟的網址',
  '无法读取本地 Markdown 文件': '無法讀取本機 Markdown 檔案', '无法重新读取远程 Markdown 页面': '無法重新讀取遠端 Markdown 頁面',
  '该文档没有可重新读取的文件路径': '此文件沒有可重新讀取的檔案路徑',
  '若文档引用同目录图片，请使用“打开目录”以授权读取图片文件。': '若文件引用同目錄圖片，請使用「開啟資料夾」以授權讀取圖片檔案。',
  '当前 Chrome 不支持文件系统访问 API': '目前 Chrome 不支援檔案系統存取 API', '无法打开文件': '無法開啟檔案',
  '当前 Chrome 不支持目录访问 API': '目前 Chrome 不支援目錄存取 API', '未获准访问此目录': '未獲准存取此目錄', '无法打开目录': '無法開啟資料夾',
  '无法读取本地目录': '無法讀取本機目錄', '请先打开包含此文档的目录': '請先開啟包含此文件的目錄', '当前文档不在已打开的目录中': '目前文件不在已開啟的目錄中',
  '读取 Markdown 文件失败': '讀取 Markdown 檔案失敗', '无法在当前窗口打开 Markdown 文档': '無法在目前視窗開啟 Markdown 文件',
  '读取文档时发生错误': '讀取文件時發生錯誤', '未能定位匹配内容': '無法定位符合的內容',
  '拖入的文件非 Markdown 格式（.md、.markdown）': '拖曳的檔案非 Markdown 格式（.md、.markdown）',
  '无法获取文件网址访问权限': '無法取得檔案網址存取權限', '已清除所有数据与缓存，正在重置...': '已清除所有資料與快取，正在重設...',
  '无法在新标签页打开链接': '無法在新分頁開啟連結', '未知错误': '未知錯誤', '无法打开链接': '無法開啟連結', 'Markdown 链接地址无效': 'Markdown 連結網址無效',
  '确定要清除所有本地数据与缓存吗？': '確定要清除所有本機資料與快取嗎？',
  '• 此操作将重置所有偏好设置为出厂默认': '• 此操作將重設所有偏好設定為出廠預設值',
  '• 清空所有已打开的文档标签与工作区记录': '• 清空所有已開啟的文件分頁與工作區記錄',
  '• 清除本地目录记忆与展开历史': '• 清除本機目錄記憶與展開歷史',
  '注意：您的本地实际 Markdown 文件不会受到任何改动。': '注意：您的本機實際 Markdown 檔案不會受到任何改動。',
})
Object.assign(catalogs.en, {
  '界面语言': 'Interface language', '语言': 'Language', '选择界面语言': 'Choose interface language', '简体中文': 'Simplified Chinese', '繁體中文': 'Traditional Chinese', 'English': 'English', '主题模式': 'Theme', '浅色': 'Light', '深色': 'Dark', '重置 72%': 'Reset to 72%', '50,000 px (默认)': '50,000 px (default)', '100,000 px (最大)': '100,000 px (maximum)', '1.5× (默认)': '1.5× (default)', '4.0× (最大)': '4.0× (maximum)',
  '代码区自动换行': 'Wrap code lines', '开启后 Markdown 文档中的代码块会按内容区宽度自动折行；关闭后保持单行并支持横向滚动。': 'When enabled, code blocks wrap to the content width. When disabled, lines stay unwrapped and scroll horizontally.', '显示阅读进度百分比': 'Show reading progress', '在文档右上角显示当前阅读进度，关闭后隐藏进度徽标。': 'Show the current reading progress in the upper-right corner of the document.', '打开文件或目录后显示刷新提醒': 'Show refresh reminder after opening files or folders', '提醒通过选择或拖入打开的内容在刷新后可能需要重新打开。': 'Remind you that selected or dropped content may need to be reopened after a refresh.',
  '作为每篇文档自动滚动的默认值。文档右上角可以临时调整，临时设置不会影响这里，关闭文档后自动失效。': 'Default auto-scroll settings for each document. Temporary changes reset when the document closes.', '当前基准速度：约': 'Current baseline speed: about', '像素/秒': 'pixels/second', '舒适匀速': 'Comfortable pace', '◷ 默认滚动间隔': '◷ Default scroll interval', '毫秒': 'ms', '↕ 默认滚动幅度': '↕ Default scroll distance', '点': 'px',
  '超过该高度后，文档转图片将自动按阅读逻辑平滑拆分为多张高清图片并顺序编号。': 'Above this height, the document is split into multiple high-resolution images in reading order.', '重置默认': 'Restore default', '数值越高，导出图片越清晰，同时会增加内存占用和导出时间。': 'Higher values produce sharper images but use more memory and take longer to export.', '导出长图或 PDF 时若包含外部网络图片，遇网络波动将按设定规则重试，超时后显示失败占位图。': 'When an export includes remote images, failed downloads are retried. Timed-out images use a failure placeholder.', '0 ~ 10 次，0 表示不重试': '0–10 attempts; 0 disables retries', '单张网络图片最长等待时长': 'Maximum wait time for each remote image', '次': 'attempts', '秒': 'sec',
  '隐私安全保证：您的文档完全运行在本地浏览器沙箱中，绝不上传任何外部网络。': 'Privacy guarantee: documents stay in your local browser sandbox and are never uploaded.', '危险操作': 'Danger zone', '清除所有本地数据与缓存': 'Clear local data and cache', '不可撤销': 'Cannot be undone', '将彻底清空保存在此 Chrome 中的 IndexedDB 工作区、已打开标签、本地目录树展开记录及个性化偏好。您的原始本地 Markdown 文件不会受到任何改动。': 'This permanently clears the IndexedDB workspace, open tabs, folder expansion state, and preferences stored in Chrome. Your original Markdown files are not changed.',
  '直接打开或拖入': 'Open directly or drop', '前往开启“允许访问文件网址”': 'Enable “Allow access to file URLs”', '本地文件直开权限已就绪，可在 Chrome 中直接打开或关联': 'Local file access is ready. Open or associate Markdown files directly in Chrome.', '开启权限后，也可以将本地 Markdown 文件拖入任意 Chrome 标签页直接打开，文件会替换该标签页的当前内容。': 'Once enabled, drop a local Markdown file onto any Chrome tab to open it. It replaces that tab’s current page.', '通过选择或拖入当前工作区打开的文件和目录，刷新网页（⌘R / F5）后需要重新打开。': 'Files and folders opened by selection or drag-and-drop may need to be reopened after refreshing this page (⌘R / F5).', '💡 推荐方式': '💡 Recommended', '将本地': 'Drag a local ', '文件直接拖入': 'file directly onto the', 'Chrome 顶部标签栏': 'Chrome tab strip', '打开，刷新后仍可自动保持阅读位置。': 'to open it and keep your reading position after refresh.', '在 Chrome 直接打开本地文件前，需在扩展详情页开启「允许访问文件网址」。': 'To open local files directly in Chrome, enable “Allow access to file URLs” on the extension details page.',
  '高颜值、现代化的原生 Markdown 阅读器。': 'A modern native Markdown reader.', '支持 LaTeX 矢量数学公式、Mermaid 流程图拓扑、Viewer.js 沉浸大图与多根目录浏览。': 'Includes LaTeX math, Mermaid diagrams, immersive Viewer.js image viewing, and multiple folder roots.', 'KaTeX 矢量公式': 'KaTeX math', 'Mermaid 拓扑': 'Mermaid diagrams', 'Viewer.js 4K 沉浸': 'Immersive Viewer.js', '本地绝对安全': 'Private and local', '© 2026 Lumina Studio. 保留所有权利。': '© 2026 Lumina Studio. All rights reserved.',
  // 标签页右键菜单
  '重新加载': 'Reload', '新页面打开': 'Open in new tab', '查看源码': 'View source', '下载原始内容': 'Download raw content', '复制标题': 'Copy title', '复制路径': 'Copy path', '关闭当前': 'Close tab', '关闭左侧': 'Close tabs to the left', '关闭右侧': 'Close tabs to the right', '关闭其它': 'Close other tabs', '关闭所有': 'Close all tabs',
  // 全局搜索
  '搜索已选目录中的 Markdown 文档': 'Search Markdown files in selected folders', '搜索所有已打开的 Markdown 文档': 'Search all open Markdown documents', '搜索已打开的文档': 'Search open documents',
  // 自动滚动弹窗与文档内控件
  '自动滚动阅读设置': 'Auto-scroll reading settings', '已暂停': 'Paused', '正在阅读': 'Reading', '速度预设': 'Speed presets', '◴ 精读': '◴ Careful', '▤ 适中': '▤ Moderate', 'ϟ 速览': 'ϟ Fast',
  '当前速度：约': 'Current speed: ~', '细致精读': 'Careful pace', '快速速览': 'Fast scan', '时间间隔': 'Interval', '滚动幅度': 'Step size',
  '减少时间间隔': 'Decrease interval', '增加时间间隔': 'Increase interval', '减少滚动幅度': 'Decrease step size', '增加滚动幅度': 'Increase step size',
  '开始阅读': 'Start reading', '暂停阅读': 'Pause reading', '回顶': 'Top', '默认': 'Default', '自动阅读进行中': 'Auto-scrolling',
  '当前为全局默认配置，修改后仅在此文档生效。': 'Using global defaults. Changes here apply to this document only.',
  '回到顶部': 'Back to top', '去到底部': 'Go to bottom', '点击跳转至相应查阅进度': 'Click to jump to reading position',
  // index.html & 工具栏 & 提示补全
  '双 Shift': 'Double Shift', '“允许访问文件网址”': '“Allow access to file URLs”', '文档': 'Docs', '打开 Markdown 文件 (⌘O)': 'Open Markdown file (⌘O)', '打开本地目录': 'Open local folder', '全局搜索（双击 Shift）': 'Global search (Double Shift)', '共 0 个文档': '0 documents', '侧边栏面板': 'Sidebar panels', '目录搜索类型': 'Folder search filter', '偏好设置 (⌘,)': 'Preferences (⌘,)', '查看 Shiming Markdown 开源项目': 'View Shiming Markdown open-source project',
  '访问官方网站：md.withqq.com': 'Visit official site: md.withqq.com', '点击复制联系邮箱 puppylyx@gmail.com': 'Click to copy email puppylyx@gmail.com', '复制联系方式 puppylyx@gmail.com': 'Copy contact email puppylyx@gmail.com',
  '搜索大纲标题…': 'Search headings…', '搜索目录与文件…': 'Search folders and files…', '移除目录': 'Remove folder',
  // 大纲与目录空状态
  '暂无文档大纲': 'No outline yet', '打开 Markdown 文档后即可查看大纲导航': 'Open a Markdown document to view its outline', '当前文档没有标题': 'No headings in this document', '文档中未包含 # 一级至六级标题，添加标题后可自动生成多级大纲目录': 'Add Markdown headings (# to ######) to generate a table of contents automatically', '没有匹配的标题': 'No matching headings', '暂无打开的目录': 'No open folders', '点击上方“打开目录”或拖拽文件夹至窗口浏览': 'Click “Open folder” above or drag a folder here to browse',
  // 文档内工具栏与任务状态
  '放大': 'Zoom in', '缩小': 'Zoom out', '适应画布': 'Fit to canvas', '全屏': 'Fullscreen', '导出图片': 'Export image', '导出流程图图片': 'Export diagram image', '复制代码': 'Copy code', '导出代码图片': 'Export code image', '导出表格图片': 'Export table image', '按住 Command 点击预览': 'Hold Command and click to preview', '按住 Ctrl 点击预览': 'Hold Ctrl and click to preview', '双击恢复默认': 'Double-click to reset', '文档已查阅完毕 (100%)，点击返回顶部': 'Finished reading (100%), click to return to top',
  '正在取消…': 'Cancelling…', '导出成功': 'Exported', '已取消': 'Cancelled', '导出失败': 'Export failed', '取消中…': 'Cancelling…', '取消': 'Cancel', '移除任务': 'Remove task', '准备中…': 'Preparing…', '准备导出…': 'Preparing export…', '导出中…': 'Exporting…', '解析失败': 'Parse failed', '正在加载 Markdown 文档': 'Loading Markdown document', '导出已开始，可在左侧任务列表查看进度': 'Export started. Check progress in the Tasks panel.', '导出已取消': 'Export cancelled', '导出完成': 'Export complete', '已复制标题': 'Title copied', '已复制完整 URL': 'URL copied', '已复制绝对路径': 'Path copied',
  '已移除打开的目录': 'Folder removed',
  // index.html 补全 (aria-label)
  '减少默认滚动间隔': 'Decrease default scroll interval', '默认滚动间隔': 'Default scroll interval', '增加默认滚动间隔': 'Increase default scroll interval',
  '减少默认滚动幅度': 'Decrease default scroll distance', '默认滚动幅度': 'Default scroll distance', '增加默认滚动幅度': 'Increase default scroll distance',
  '减少重试次数': 'Decrease retry attempts', '图片下载失败重试次数': 'Image download retry attempts', '增加重试次数': 'Increase retry attempts',
  '减少请求超时时间': 'Decrease request timeout', '图片下载请求超时时间': 'Image download request timeout', '增加请求超时时间': 'Increase request timeout',
  // 偏好设置副标题与控件
  '自适应正文视口黄金比例与长行折行排版规则。': 'Customize content width, line wrapping, and reading aids.',
  '配置文件转图片分页切片与高质量 PDF 导出。': 'Configure image slicing, pixel ratio, and PDF export options.',
  '管理保存在 Chrome 本地存储、缓存以及 IndexedDB 数据库中的工作区数据。': 'Manage workspace data saved in Chrome local storage, cache, and IndexedDB.',
  '最小值': 'Minimum', '最大值': 'Maximum',
  '打开 Markdown 文件 (Ctrl+O)': 'Open Markdown file (Ctrl+O)', '偏好设置 (Ctrl+,)': 'Preferences (Ctrl+,)',
  // 文档内控件、预览与目录树
  'Markdown 文档': 'Markdown Document', '图片预览': 'Image preview', '复制文件路径': 'Copy file path', '复制 Markdown 原始内容': 'Copy raw Markdown',
  '在 Markdown 中使用 # 快速创建标题': 'Use # in Markdown to create headings', '正在加载图片并恢复阅读位置…': 'Loading images and restoring scroll position…',
  '代码已复制到剪贴板': 'Code copied to clipboard', '已复制联系方式': 'Contact email copied',
  '搜索目录和文件名…': 'Search folders and filenames…', '正在搜索…': 'Searching…', '（空行）': '(Empty line)',
  '(暂无 Markdown)': '(No Markdown)', '(暂无 Markdown 文件)': '(No Markdown files)', '该目录下暂无可预览的 Markdown 文件': 'No Markdown files in this folder',
  '新增文件': 'File added', '新增目录': 'Folder added', '删除文件': 'File removed', '删除目录': 'Folder removed',
  '已从打开的标签中移除': 'Removed from open tabs', '已同步外部变更并重新渲染': 'Synced external changes and re-rendered',
  // 导出任务状态与进度
  '正在取消': 'Cancelling', '大纲内容为空': 'Outline is empty', '准备大纲 PNG 分片': 'Preparing outline PNG slices', '生成大纲 PNG 分片': 'Generating outline PNG slices',
  '打包 ZIP': 'Packaging ZIP', '大纲 PNG 图片已下载': 'Outline PNG downloaded', '文档渲染尚未完成': 'Document is still rendering',
  '准备 PNG 分片': 'Preparing PNG slices', '生成 PNG 分片': 'Generating PNG slices', 'PNG 图片已下载': 'PNG image downloaded',
  '分析文档版面': 'Analyzing document layout', '文档中没有可导出的内容': 'No exportable content in document',
  '生成 PDF 页面': 'Preparing PDF pages', '渲染 PDF 页面': 'Rendering PDF pages', '写入 PDF 页面': 'Writing PDF pages', '生成 PDF 文件': 'Generating PDF file', 'PDF 文件已下载': 'PDF file downloaded',
  // Toast 与错误提示
  '代码图片生成失败': 'Failed to generate code image', '表格尺寸无效': 'Invalid table dimensions', '表格图片生成失败': 'Failed to generate table image', '流程图图片生成失败': 'Failed to generate diagram image',
  '图片下载失败': 'Image download failed', '请检查网络或图片访问权限': 'Check your network or image permissions',
  '原始内容尚未加载完成': 'Raw content is still loading', '原始内容不可用': 'Raw content is unavailable',
  '导出文件大小无效': 'Invalid export file size', '导出文件读取失败': 'Failed to read export file', '导出后台清理失败': 'Failed to clean up export worker',
  'PDF 后台处理失败': 'PDF background processing failed', 'PNG 分片传输失败': 'PNG slice transfer failed', '图片导出后台处理失败': 'Image export background processing failed',
  '无法确认文件的绝对路径：请从该文件所在目录的 file:// 页面打开': 'Cannot determine absolute path: open from a file:// page in the same folder',
  '原文档标签已关闭': 'Original document tab is closed', '当前文件没有可直接打开的地址': 'This file has no direct URL to open',
  '无法读取本地 Markdown 文件': 'Unable to read local Markdown file', '无法重新读取远程 Markdown 页面': 'Unable to reload remote Markdown page',
  '该文档没有可重新读取的文件路径': 'This document has no file path to reload',
  '若文档引用同目录图片，请使用“打开目录”以授权读取图片文件。': 'If the document references local images, use “Open folder” to grant access.',
  '当前 Chrome 不支持文件系统访问 API': 'This Chrome version does not support the File System Access API', '无法打开文件': 'Unable to open file',
  '当前 Chrome 不支持目录访问 API': 'This Chrome version does not support the Directory Picker API', '未获准访问此目录': 'Permission to access this folder was denied', '无法打开目录': 'Unable to open folder',
  '无法读取本地目录': 'Unable to read local folder', '请先打开包含此文档的目录': 'Please open the folder containing this document first', '当前文档不在已打开的目录中': 'This document is not in any open folder',
  '读取 Markdown 文件失败': 'Failed to read Markdown file', '无法在当前窗口打开 Markdown 文档': 'Unable to open Markdown document in this window',
  '读取文档时发生错误': 'Error reading document', '未能定位匹配内容': 'Could not locate matching content',
  '拖入的文件非 Markdown 格式（.md、.markdown）': 'Dropped file is not a Markdown file (.md, .markdown)',
  '无法获取文件网址访问权限': 'Unable to check file URL access permission', '已清除所有数据与缓存，正在重置...': 'All local data and cache cleared. Resetting…',
  '无法在新标签页打开链接': 'Unable to open link in new tab', '未知错误': 'Unknown error', '无法打开链接': 'Unable to open link', 'Markdown 链接地址无效': 'Invalid Markdown link URL',
  '确定要清除所有本地数据与缓存吗？': 'Clear all local data and cache?',
  '• 此操作将重置所有偏好设置为出厂默认': '• Resets all preferences to factory defaults',
  '• 清空所有已打开的文档标签与工作区记录': '• Clears all open document tabs and workspace state',
  '• 清除本地目录记忆与展开历史': '• Clears saved local folders and expansion history',
  '注意：您的本地实际 Markdown 文件不会受到任何改动。': 'Note: Your original local Markdown files will not be modified.',
})

const localeSources = new WeakMap()
const localeRendered = new WeakMap()
const localeObserver = new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'characterData') translateTextNode(record.target)
    else if (record.type === 'attributes') translateAttribute(record.target, record.attributeName)
    else record.addedNodes.forEach(node => translateTree(node))
  }
})
let activeLocale = 'zh-CN'

const trackedIframeDocs = new Set()
const iframeObservers = new WeakMap()

const TRANSLATABLE_ATTRS = ['title', 'aria-label', 'placeholder', 'data-tooltip']
const IFRAME_UI_SELECTOR = '.mdr-document-stats, .mdr-document-load-label, .mdr-document-status, .mdr-mermaid-controls, .mdr-button, .mdr-table-export-button, .mdr-mermaid-parse-badge, .mdr-math-parse-failed small, .mdr-image-link'

function skipped(node) {
  const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement
  if (!element) return true
  if (element.closest('[data-i18n-ignore]')) return true
  if (element.closest('#mdr-content-root') && !element.closest(IFRAME_UI_SELECTOR)) return true
  if (element.closest('#preview') && !element.closest('.mdr-doc-stats, .mdr-auto-scroll-panel, .mdr-auto-scroll-control, .mdr-scroll-jump, .mdr-reading-progress-track, .mdr-reading-progress-badge')) return true
  if (element.closest('#document-tabs .doc-tab-title, .mdr-outline-item, .folder-name, .file-name')) return true
  return false
}

function normalize(value) {
  return value.replace(/\s+/g, ' ').trim()
}

function translateDynamic(source, locale) {
  if (locale === 'zh-CN') return source
  let m
  if ((m = source.match(/^字数 ([\d,]+) · 行数 ([\d,]+) · 大小 (.+)$/))) {
    return locale === 'zh-TW'
      ? `字數 ${m[1]} · 行數 ${m[2]} · 大小 ${m[3]}`
      : `Words ${m[1]} · Lines ${m[2]} · Size ${m[3]}`
  }
  if ((m = source.match(/^打开的文档 \((\d+) 个\)$/))) {
    return locale === 'zh-TW' ? `已開啟的文件 (${m[1]} 個)` : `Open documents (${m[1]})`
  }
  if ((m = source.match(/^已选目录 \((\d+) 个\)$/))) {
    return locale === 'zh-TW' ? `已選目錄 (${m[1]} 個)` : `Selected folders (${m[1]})`
  }
  if ((m = source.match(/^(\d+) 个目录$/))) {
    return locale === 'zh-TW' ? `${m[1]} 個目錄` : `${m[1]} ${Number(m[1]) === 1 ? 'folder' : 'folders'}`
  }
  if ((m = source.match(/^(\d+) 个文档$/))) {
    return locale === 'zh-TW' ? `${m[1]} 個文件` : `${m[1]} ${Number(m[1]) === 1 ? 'document' : 'documents'}`
  }
  if ((m = source.match(/^共 (\d+) 项$/))) {
    return locale === 'zh-TW' ? `共 ${m[1]} 項` : `${m[1]} ${Number(m[1]) === 1 ? 'item' : 'items'}`
  }
  if ((m = source.match(/^开始查阅文档 \((\d+%)\)$/))) {
    return locale === 'zh-TW' ? `開始閱讀文件 (${m[1]})` : `Start reading (${m[1]})`
  }
  if ((m = source.match(/^文档查阅进度 (\d+%)$/))) {
    return locale === 'zh-TW' ? `文件閱讀進度 ${m[1]}` : `Reading progress ${m[1]}`
  }
  if ((m = source.match(/^共 (\d+) 个文档$/))) {
    return locale === 'zh-TW' ? `共 ${m[1]} 個文件` : `${m[1]} ${Number(m[1]) === 1 ? 'document' : 'documents'}`
  }
  if ((m = source.match(/^正在导出 (PDF|PNG)…$/))) {
    return locale === 'zh-TW' ? `正在匯出 ${m[1]}…` : `Exporting ${m[1]}…`
  }
  if ((m = source.match(/^第 (\d+) 行 · 第 (\d+) 处$/))) {
    return locale === 'zh-TW' ? `第 ${m[1]} 行 · 第 ${m[2]} 處` : `Line ${m[1]} · Match ${m[2]}`
  }
  if ((m = source.match(/^版本 (.+)$/))) {
    return locale === 'zh-TW' ? `版本 ${m[1]}` : `Version ${m[1]}`
  }
  if ((m = source.match(/^搜索已选目录，共 (\d+) 个目录$/))) {
    return locale === 'zh-TW' ? `搜尋已選目錄，共 ${m[1]} 個目錄` : `Search selected folders (${m[1]})`
  }
  if ((m = source.match(/^搜索打开的文档，共 (\d+) 个$/))) {
    return locale === 'zh-TW' ? `搜尋已開啟的文件，共 ${m[1]} 個` : `Search open documents (${m[1]})`
  }
  if ((m = source.match(/^恢复默认限制 \((.+)\)$/))) {
    return locale === 'zh-TW' ? `還原預設上限 (${m[1]})` : `Restore default limit (${m[1]})`
  }
  if ((m = source.match(/^耗时 (.+)$/))) {
    return locale === 'zh-TW' ? `耗時 ${m[1]}` : `Elapsed ${m[1]}`
  }
  if ((m = source.match(/^正在下载 (.+)$/))) {
    return locale === 'zh-TW' ? `正在下載 ${m[1]}` : `Downloading ${m[1]}`
  }
  if ((m = source.match(/^关闭 (.+)$/))) {
    return locale === 'zh-TW' ? `關閉 ${m[1]}` : `Close ${m[1]}`
  }
  if ((m = source.match(/^(.+) - Markdown 渲染$/))) {
    return locale === 'zh-TW' ? `${m[1]} - Markdown 渲染` : `${m[1]} - Markdown Preview`
  }
  if ((m = source.match(/^跳转至 (\d+%)$/))) {
    return locale === 'zh-TW' ? `跳轉至 ${m[1]}` : `Jump to ${m[1]}`
  }
  if ((m = source.match(/^当前查阅进度：(\d+%) \(点击切换位置\)$/))) {
    return locale === 'zh-TW' ? `目前閱讀進度：${m[1]} (點擊切換位置)` : `Reading progress: ${m[1]} (click to jump)`
  }
  if ((m = source.match(/^(.+) · 大纲截图$/))) {
    return locale === 'zh-TW' ? `${m[1]} · 大綱截圖` : `${m[1]} · Outline image`
  }
  if ((m = source.match(/^(\d+)\/(\d+) 张$/))) {
    return locale === 'zh-TW' ? `${m[1]}/${m[2]} 張` : `${m[1]}/${m[2]} images`
  }
  if ((m = source.match(/^(\d+) 张大纲截图$/))) {
    return locale === 'zh-TW' ? `${m[1]} 張大綱截圖` : `${m[1]} outline ${Number(m[1]) === 1 ? 'image' : 'images'}`
  }
  if ((m = source.match(/^已打包 (\d+) 张大纲 PNG$/))) {
    return locale === 'zh-TW' ? `已打包 ${m[1]} 張大綱 PNG` : `Packaged ${m[1]} outline PNG ${Number(m[1]) === 1 ? 'image' : 'images'}`
  }
  if ((m = source.match(/^已打包 (\d+) 张 PNG$/))) {
    return locale === 'zh-TW' ? `已打包 ${m[1]} 張 PNG` : `Packaged ${m[1]} PNG ${Number(m[1]) === 1 ? 'image' : 'images'}`
  }
  if ((m = source.match(/^(\d+) 张$/))) {
    return locale === 'zh-TW' ? `${m[1]} 張` : `${m[1]} ${Number(m[1]) === 1 ? 'image' : 'images'}`
  }
  if ((m = source.match(/^(\d+)\/(\d+) 个内容块$/))) {
    return locale === 'zh-TW' ? `${m[1]}/${m[2]} 個內容區塊` : `${m[1]}/${m[2]} blocks`
  }
  if ((m = source.match(/^(\d+)\/(\d+) 页$/))) {
    return locale === 'zh-TW' ? `${m[1]}/${m[2]} 頁` : `${m[1]}/${m[2]} pages`
  }
  if ((m = source.match(/^(\d+) 页$/))) {
    return locale === 'zh-TW' ? `${m[1]} 頁` : `${m[1]} ${Number(m[1]) === 1 ? 'page' : 'pages'}`
  }
  if ((m = source.match(/^PDF 已下载；(\d+) 张图片无法捕获$/))) {
    return locale === 'zh-TW' ? `PDF 已下載；${m[1]} 張圖片無法擷取` : `PDF downloaded; ${m[1]} ${Number(m[1]) === 1 ? 'image' : 'images'} skipped`
  }
  if ((m = source.match(/^(\d+) 项匹配$/))) {
    return locale === 'zh-TW' ? `${m[1]} 項符合` : `${m[1]} ${Number(m[1]) === 1 ? 'match' : 'matches'}`
  }
  if ((m = source.match(/^共 (\d+) 项变动$/))) {
    return locale === 'zh-TW' ? `共 ${m[1]} 項變更` : `${m[1]} ${Number(m[1]) === 1 ? 'change' : 'changes'}`
  }
  if ((m = source.match(/^(目录|文件) (.+) 等 (\d+) 项$/))) {
    const kind = m[1] === '目录' ? (locale === 'zh-TW' ? '目錄' : 'Folder') : (locale === 'zh-TW' ? '檔案' : 'File')
    return locale === 'zh-TW' ? `${kind} ${m[2]} 等 ${m[3]} 項` : `${kind} ${m[2]} and ${m[3]} items`
  }
  if ((m = source.match(/^(目录|文件) (.+)$/))) {
    const kind = m[1] === '目录' ? (locale === 'zh-TW' ? '目錄' : 'Folder') : (locale === 'zh-TW' ? '檔案' : 'File')
    return `${kind} ${m[2]}`
  }
  if ((m = source.match(/^已搜索 (\d+) \/ (\d+) 个文档 · (\d+) 个结果$/))) {
    return locale === 'zh-TW'
      ? `已搜尋 ${m[1]} / ${m[2]} 個文件 · ${m[3]} 個結果`
      : `Searched ${m[1]} / ${m[2]} docs · ${m[3]} ${Number(m[3]) === 1 ? 'result' : 'results'}`
  }
  if ((m = source.match(/^(\d+) 个结果(?: · (\d+) 个文档未能读取)?$/))) {
    if (locale === 'zh-TW') {
      return m[2] ? `${m[1]} 個結果 · ${m[2]} 個文件無法讀取` : `${m[1]} 個結果`
    }
    const base = `${m[1]} ${Number(m[1]) === 1 ? 'result' : 'results'}`
    return m[2] ? `${base} · ${m[2]} unreadable` : base
  }
  if ((m = source.match(/^(\d+) 个已打开文档$/))) {
    return locale === 'zh-TW' ? `${m[1]} 個已開啟文件` : `${m[1]} open ${Number(m[1]) === 1 ? 'document' : 'documents'}`
  }
  if ((m = source.match(/^没有找到“(.+)”$/))) {
    return locale === 'zh-TW' ? `找不到「${m[1]}」` : `No results for “${m[1]}”`
  }
  if ((m = source.match(/^搜索范围：(已选目录|打开的文档)（(\d+) 个）(?:；(\d+) 个文档未能读取)?。试试更短的关键词或切换范围。$/))) {
    const scope = m[1] === '已选目录'
      ? (locale === 'zh-TW' ? `已選目錄（${m[2]} 個）` : `Selected folders (${m[2]})`)
      : (locale === 'zh-TW' ? `已開啟的文件（${m[2]} 個）` : `Open documents (${m[2]})`)
    if (locale === 'zh-TW') {
      const fail = m[3] ? `；${m[3]} 個文件無法讀取` : ''
      return `搜尋範圍：${scope}${fail}。請嘗試更短的關鍵字或切換範圍。`
    }
    const fail = m[3] ? `; ${m[3]} unreadable` : ''
    return `Scope: ${scope}${fail}. Try a shorter keyword or switch scope.`
  }
  if ((m = source.match(/^已添加目录：(.+)$/))) {
    return locale === 'zh-TW' ? `已新增目錄：${m[1]}` : `Folder added: ${m[1]}`
  }
  if ((m = source.match(/^已追加 (\d+) 个目录$/))) {
    return locale === 'zh-TW' ? `已新增 ${m[1]} 個目錄` : `Added ${m[1]} ${Number(m[1]) === 1 ? 'folder' : 'folders'}`
  }
  if ((m = source.match(/^已打开 (\d+) 个 Markdown 文档$/))) {
    return locale === 'zh-TW' ? `已開啟 ${m[1]} 個 Markdown 文件` : `Opened ${m[1]} Markdown ${Number(m[1]) === 1 ? 'document' : 'documents'}`
  }
  if ((m = source.match(/^加载失败：(.+)。点击当前标签重试。$/))) {
    return locale === 'zh-TW' ? `載入失敗：${m[1]}。點擊目前分頁重試。` : `Failed to load: ${m[1]}. Click this tab to retry.`
  }
  if ((m = source.match(/^(代码图片导出失败|表格图片导出失败|流程图图片导出失败|无法进入全屏|重新加载失败|新页面打开失败|复制失败|复制路径失败|打开源码失败|下载原始内容失败|渲染失败|打开搜索结果失败|清除失败|恢复工作区失败)[：:]\s*(.+)$/))) {
    const labels = {
      '代码图片导出失败': ['程式碼圖片匯出失敗', 'Failed to export code image'],
      '表格图片导出失败': ['表格圖片匯出失敗', 'Failed to export table image'],
      '流程图图片导出失败': ['流程圖圖片匯出失敗', 'Failed to export diagram image'],
      '无法进入全屏': ['無法進入全螢幕', 'Unable to enter fullscreen'],
      '重新加载失败': ['重新載入失敗', 'Reload failed'],
      '新页面打开失败': ['在新分頁開啟失敗', 'Failed to open in new tab'],
      '复制失败': ['複製失敗', 'Copy failed'],
      '复制路径失败': ['複製路徑失敗', 'Failed to copy path'],
      '打开源码失败': ['開啟原始碼失敗', 'Failed to open source'],
      '下载原始内容失败': ['下載原始內容失敗', 'Failed to download raw content'],
      '渲染失败': ['渲染失敗', 'Render failed'],
      '打开搜索结果失败': ['開啟搜尋結果失敗', 'Failed to open search result'],
      '清除失败': ['清除失敗', 'Failed to clear data'],
      '恢复工作区失败': ['還原工作區失敗', 'Failed to restore workspace'],
    }
    const pair = labels[m[1]]
    if (pair) return locale === 'zh-TW' ? `${pair[0]}：${m[2]}` : `${pair[1]}: ${m[2]}`
  }
  return null
}

function lookupTranslation(source, locale) {
  if (locale === 'zh-CN') return source
  return catalogs[locale]?.[source] || translateDynamic(source, locale) || source
}

function baseValue(value) {
  const normalized = normalize(value)
  for (const catalog of Object.values(catalogs)) {
    for (const [source, translated] of Object.entries(catalog)) {
      if (translated === normalized) return source
    }
  }
  return normalized
}

function translateTextNode(node) {
  if (skipped(node)) return
  const rendered = localeRendered.get(node)
  let source = localeSources.get(node)
  if (rendered !== undefined && node.data === rendered && source !== undefined) {
    const replacement = lookupTranslation(source, activeLocale)
    if (replacement !== normalize(node.data)) {
      const leading = node.data.match(/^\s*/)?.[0] || ''
      const trailing = node.data.match(/\s*$/)?.[0] || ''
      node.data = `${leading}${replacement}${trailing}`
      localeRendered.set(node, node.data)
    }
    return
  }
  const current = normalize(node.data)
  source = baseValue(current)
  localeSources.set(node, source)
  const replacement = lookupTranslation(source, activeLocale)
  if (!replacement || replacement === current) {
    localeRendered.set(node, node.data)
    return
  }
  const leading = node.data.match(/^\s*/)?.[0] || ''
  const trailing = node.data.match(/\s*$/)?.[0] || ''
  node.data = `${leading}${replacement}${trailing}`
  localeRendered.set(node, node.data)
}

function translateAttribute(element, attribute) {
  if (skipped(element) || !TRANSLATABLE_ATTRS.includes(attribute)) return
  const key = `${attribute}:${element.tagName}:${attribute}`
  const current = element.getAttribute(attribute)
  if (current == null) return
  let sources = localeSources.get(element)
  if (!sources) { sources = {}; localeSources.set(element, sources) }
  const rendered = localeRendered.get(element) || {}
  const source = current === rendered[key] && sources[key] !== undefined ? sources[key] : baseValue(current)
  sources[key] = source
  const replacement = lookupTranslation(source, activeLocale)
  if (replacement !== current) element.setAttribute(attribute, replacement)
  rendered[key] = replacement
  localeRendered.set(element, rendered)
}

function translateTree(root) {
  if (!root) return
  if (root.nodeType === Node.TEXT_NODE) { translateTextNode(root); return }
  if (root.nodeType !== Node.ELEMENT_NODE) return
  if (!skipped(root)) {
    for (const attribute of TRANSLATABLE_ATTRS) translateAttribute(root, attribute)
  }
  const ownerDoc = root.ownerDocument || document
  const walker = ownerDoc.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) translateTextNode(walker.currentNode)
  root.querySelectorAll?.('[title],[aria-label],[placeholder],[data-tooltip]').forEach(element => {
    for (const attribute of TRANSLATABLE_ATTRS) translateAttribute(element, attribute)
  })
}

export function observeIframeDocument(frameDoc) {
  if (!frameDoc?.body) return
  trackedIframeDocs.add(frameDoc)
  frameDoc.documentElement.lang = activeLocale
  translateTree(frameDoc.body)
  let observer = iframeObservers.get(frameDoc)
  if (!observer) {
    observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') translateTextNode(record.target)
        else if (record.type === 'attributes') translateAttribute(record.target, record.attributeName)
        else record.addedNodes.forEach(node => translateTree(node))
      }
    })
    iframeObservers.set(frameDoc, observer)
  }
  observer.disconnect()
  observer.observe(frameDoc.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: TRANSLATABLE_ATTRS})
}

export function applyLocale(locale = 'zh-CN') {
  activeLocale = SUPPORTED_LOCALES.includes(locale) ? locale : 'en'
  document.documentElement.lang = activeLocale
  translateTree(document.body)
  localeObserver.disconnect()
  localeObserver.observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: TRANSLATABLE_ATTRS})
  for (const frameDoc of [...trackedIframeDocs]) {
    if (!frameDoc.defaultView || !frameDoc.body) {
      trackedIframeDocs.delete(frameDoc)
      continue
    }
    observeIframeDocument(frameDoc)
  }
}

export function setLocale(locale) {
  applyLocale(locale)
}

export function t(text) {
  if (typeof text !== 'string') return text
  return lookupTranslation(normalize(text), activeLocale)
}
