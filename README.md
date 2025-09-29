# 華源鑑定 CRM 客戶關係管理系統

<div align="center">

![華源鑑定 Logo](https://via.placeholder.com/200x100/2563eb/ffffff?text=TYG)

**專業的客戶關係管理系統，專為資產鑑價服務業設計**

[![Next.js](https://img.shields.io/badge/Next.js-14.0-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![AI SDK](https://img.shields.io/badge/AI_SDK-3.0-FF6B6B?style=flat-square)](https://sdk.vercel.ai/)

</div>

## 📋 目錄

- [項目簡介](#項目簡介)
- [功能特色](#功能特色)
- [技術架構](#技術架構)
- [快速開始](#快速開始)
- [系統需求](#系統需求)
- [安裝指南](#安裝指南)
- [使用說明](#使用說明)
- [API 文檔](#api-文檔)
- [部署指南](#部署指南)
- [開發指南](#開發指南)
- [貢獻指南](#貢獻指南)
- [許可證](#許可證)

## 🏢 項目簡介

華源鑑定CRM系統是專為**華源鑑定顧問股份有限公司**設計的客戶關係管理系統。本系統針對資產鑑價服務業的特殊需求，提供完整的客戶管理、案件追蹤、報價合約、收款管理等功能。

### 公司背景
- **公司名稱**：華源鑑定顧問股份有限公司 (Wau Yuan Property Appraisal Co., Ltd.)
- **成立時間**：2010年
- **服務範圍**：不動產鑑價、動產鑑價、無形資產評估
- **官方網站**：[www.wauyuan.com](https://www.wauyuan.com/)

## ✨ 功能特色

### 🎯 核心功能

#### 📊 智能儀表板
- 實時業務數據展示
- 重要事項提醒
- 快速操作入口
- 業績趨勢分析

#### 👥 客戶管理
- **客戶主檔管理**：完整的客戶基本資料
- **客戶分級**：A/B/C級客戶分類管理
- **客戶類別**：企業、私人、政府機關等分類
- **聯絡人管理**：多聯絡人資訊維護
- **客戶來源追蹤**：記錄客戶獲取管道

#### 📁 案件管理
- **案件主檔**：完整的案件資訊管理
- **進度追蹤**：案件狀態即時更新
- **評價類型**：不動產、動產、無形資產分類
- **交付管理**：交付日期與品質控制

#### 💰 報價合約管理
- **報價單製作**：專業報價單生成
- **合約條件**：付款條件、特殊條款管理
- **有效期管理**：報價有效期追蹤
- **簽約狀態**：合約簽署進度管理

#### 💳 收款管理
- **應收帳款**：完整的收款狀況追蹤
- **逾期管理**：逾期款項自動提醒
- **發票管理**：發票開立與追蹤
- **催收功能**：系統化催收流程

#### 📞 聯繫紀錄
- **拜訪紀錄**：詳細的客戶拜訪記錄
- **電話紀錄**：通話內容與後續追蹤
- **Email紀錄**：郵件往來記錄
- **後續追蹤**：自動提醒與任務分派

#### 📅 行事曆管理
- **行程安排**：客戶拜訪、會議安排
- **提醒功能**：重要事項自動提醒
- **逾期追蹤**：逾期事項管理
- **團隊協作**：多人行程協調

#### 📈 分析報表
- **客戶價值分析**：客戶貢獻度分析
- **業績統計**：個人與團隊業績
- **案件分析**：案件類型與完成效率
- **地區產業分析**：市場分布統計

### 🤖 AI 智能助手

#### 💬 智能對話
- **自然語言查詢**：支援中文對話查詢
- **業務知識庫**：專業鑑價領域知識
- **快速操作**：常用功能快捷入口
- **智能建議**：基於數據的業務建議

#### 🔍 智能查詢
- 客戶資訊快速查詢
- 案件狀態即時查詢
- 收款狀況分析
- 業績數據統計

## 🛠 技術架構

### 前端技術棧
- **框架**：Next.js 14 (App Router)
- **語言**：TypeScript 5.0
- **樣式**：Tailwind CSS 3.3
- **UI組件**：shadcn/ui
- **圖標**：Lucide React
- **狀態管理**：React Hooks
- **表單處理**：React Hook Form
- **日期處理**：date-fns
 - **多國語系**：next-intl（預設 `zh-TW`，可切換 `en`）

### 後端技術棧
- **運行環境**：Node.js
- **API框架**：Next.js API Routes
- **AI集成**：Vercel AI SDK
- **AI模型**：OpenAI GPT-4o

### 開發工具
- **包管理器**：npm/yarn/pnpm
- **代碼規範**：ESLint + Prettier
- **類型檢查**：TypeScript
- **構建工具**：Next.js內建

### 部署平台
- **推薦平台**：Vercel
- **替代方案**：Docker + 任何雲端平台

## 🚀 快速開始

### 系統需求
- Node.js 18.0 或更高版本
- npm 9.0 或更高版本
- 現代瀏覽器（Chrome, Firefox, Safari, Edge）

### 一鍵安裝

\`\`\`bash
# 克隆項目
git clone https://github.com/wauyuan/crm-system.git
cd crm-system

# 安裝依賴
npm install

# 設置環境變數
cp .env.example .env.local

# 啟動開發服務器
npm run dev
\`\`\`

訪問 [http://localhost:3000](http://localhost:3000) 開始使用！

## 📦 安裝指南

### 1. 環境準備

確保您的系統已安裝：
- Node.js 18+ 
- npm 9+ 或 yarn 1.22+ 或 pnpm 8+

### 2. 項目安裝

\`\`\`bash
# 使用 npm
npm install

# 或使用 yarn
yarn install

# 或使用 pnpm
pnpm install
\`\`\`

### 3. 環境配置

創建 \`.env.local\` 文件：

\`\`\`env
# OpenAI API Key (用於AI助手功能)
OPENAI_API_KEY=your_openai_api_key_here

# 數據庫配置 (可選)
DATABASE_URL=your_database_url_here

# 其他配置
NEXT_PUBLIC_APP_URL=http://localhost:3000
\`\`\`

### 4. 啟動開發服務器

\`\`\`bash
npm run dev
\`\`\`

## 📖 使用說明

### 基本操作流程
### 多國語系使用

- 語言切換：頁面右上角可切換「繁體中文 / English」。
- 儲存方式：選擇會寫入 `NEXT_LOCALE` cookie，重新整理後持續生效。
- 技術實作：`middleware.ts` 啟用 cookie 語言，`i18n/request.ts` 載入 `messages/*.json`，`app/layout.tsx` 使用 `NextIntlClientProvider`。


#### 1. 客戶管理
1. 點擊「客戶管理」進入客戶列表
2. 點擊「新增客戶」建立客戶檔案
3. 填寫完整的客戶資訊
4. 設定客戶分級和來源

#### 2. 案件建立
1. 進入「案件管理」頁面
2. 點擊「新增案件」
3. 選擇客戶並填寫案件詳情
4. 設定評價目的和交付日期

#### 3. 報價製作
1. 在「報價合約」頁面點擊「新增報價單」
2. 選擇客戶和案件
3. 填寫報價項目和金額
4. 設定付款條件和有效期限

#### 4. 聯繫記錄
1. 點擊「聯繫紀錄」
2. 選擇聯繫類型（拜訪/電話/Email）
3. 記錄詳細的聯繫內容
4. 設定後續追蹤事項

### AI助手使用

#### 啟動AI助手
- 點擊右下角的聊天機器人圖標
- 選擇快速操作或直接輸入問題

#### 常用查詢範例
- "查詢台積電的客戶資訊"
- "本月有哪些逾期款項？"
- "顯示進行中的案件列表"
- "分析本季度業績表現"

## 🔌 API 文檔

### AI Chat API

#### POST /api/chat

與AI助手進行對話

**請求格式：**
\`\`\`json
{
  "messages": [
    {
      "role": "user",
      "content": "查詢客戶資訊"
    }
  ]
}
\`\`\`

**回應格式：**
\`\`\`json
{
  "id": "chatcmpl-xxx",
  "object": "chat.completion",
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "我可以幫您查詢客戶資訊..."
      }
    }
  ]
}
\`\`\`

## 🚀 部署指南

### Vercel 部署（推薦）

1. **連接 GitHub**
   \`\`\`bash
   # 推送代碼到 GitHub
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Vercel 部署**
   - 訪問 [vercel.com](https://vercel.com)
   - 導入 GitHub 項目
   - 設定環境變數
   - 點擊部署

3. **環境變數設定**
   在 Vercel 控制台設定：
   - \`OPENAI_API_KEY\`
   - \`DATABASE_URL\` (如果使用數據庫)

### Docker 部署

\`\`\`dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

\`\`\`bash
# 構建和運行
docker build -t crm-system .
docker run -p 3000:3000 crm-system
\`\`\`

## 👨‍💻 開發指南

### 項目結構

\`\`\`
crm-system/
├── app/                    # Next.js App Router
│   ├── api/               # API 路由
│   ├── customers/         # 客戶管理頁面
│   ├── cases/            # 案件管理頁面
│   ├── contacts/         # 聯繫紀錄頁面
│   ├── quotes/           # 報價合約頁面
│   ├── payments/         # 收款管理頁面
│   ├── analytics/        # 分析報表頁面
│   ├── calendar/         # 行事曆頁面
│   ├── about/            # 公司簡介頁面
│   ├── layout.tsx        # 根布局
│   └── page.tsx          # 首頁
├── components/            # 共用組件
│   ├── ui/               # UI 基礎組件
│   ├── sidebar.tsx       # 側邊欄
│   ├── header.tsx        # 頂部導航
│   ├── ai-chatbot.tsx    # AI 聊天機器人
│   └── company-logo.tsx  # 公司 Logo
├── lib/                  # 工具函數
├── public/               # 靜態資源
└── styles/               # 樣式文件
\`\`\`

### 開發命令

\`\`\`bash
# 開發模式
npm run dev

# 構建項目
npm run build

# 啟動生產服務器
npm run start

# 代碼檢查
npm run lint

# 類型檢查
npm run type-check
\`\`\`

### 代碼規範

- 使用 TypeScript 進行類型安全開發
- 遵循 ESLint 規則
- 組件使用 PascalCase 命名
- 文件使用 kebab-case 命名
- 提交信息使用 Conventional Commits 格式

### 新增功能

1. **新增頁面**
   \`\`\`bash
   # 在 app 目錄下創建新頁面
   mkdir app/new-feature
   touch app/new-feature/page.tsx
   \`\`\`

2. **新增組件**
   \`\`\`bash
   # 在 components 目錄下創建組件
   touch components/new-component.tsx
   \`\`\`

3. **新增 API**
   \`\`\`bash
   # 在 app/api 目錄下創建 API 路由
   mkdir app/api/new-endpoint
   touch app/api/new-endpoint/route.ts
   \`\`\`

## 🤝 貢獻指南

我們歡迎所有形式的貢獻！

### 如何貢獻

1. **Fork 項目**
2. **創建功能分支** (\`git checkout -b feature/AmazingFeature\`)
3. **提交更改** (\`git commit -m 'Add some AmazingFeature'\`)
4. **推送到分支** (\`git push origin feature/AmazingFeature\`)
5. **開啟 Pull Request**

### 貢獻類型

- 🐛 Bug 修復
- ✨ 新功能開發
- 📝 文檔改進
- 🎨 UI/UX 優化
- ⚡ 性能優化
- 🔧 配置改進

### 開發規範

- 確保代碼通過所有測試
- 遵循現有的代碼風格
- 添加適當的註釋和文檔
- 更新相關的 README 文檔

## 📞 支援與聯繫

### 技術支援
- **Email**: tech-support@wauyuan.com.tw
- **電話**: (02) 2388-1234

### 公司資訊
- **官方網站**: [www.wauyuan.com](https://www.wauyuan.com/)
- **地址**: 台北市中正區重慶南路一段122號8樓
- **營業時間**: 週一至週五 09:00-18:00

### 問題回報
如果您發現任何問題，請：
1. 檢查 [Issues](https://github.com/wauyuan/crm-system/issues) 是否已有相同問題
2. 如果沒有，請創建新的 Issue
3. 提供詳細的問題描述和重現步驟

## 📄 許可證

本項目採用 MIT 許可證 - 詳見 [LICENSE](LICENSE) 文件

## 🙏 致謝

感謝以下開源項目：
- [Next.js](https://nextjs.org/) - React 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [shadcn/ui](https://ui.shadcn.com/) - UI 組件庫
- [Vercel AI SDK](https://sdk.vercel.ai/) - AI 集成工具
- [Lucide](https://lucide.dev/) - 圖標庫

---

<div align="center">

**華源鑑定顧問股份有限公司**  
*We Provide Fair Value Solutions*

Made with ❤️ by the Wau Yuan Development Team

</div>
\`\`\`
