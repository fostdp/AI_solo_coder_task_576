# 🍅 番茄时钟 - 专注任务管理器

> 基于番茄工作法的效率工具，帮助你提升专注力和工作效率。

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat&logo=node.js&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![PWA](https://img.shields.io/badge/PWA-Supported-5A0FC8?style=flat&logo=pwa&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![Tests](https://img.shields.io/badge/Tests-43%20passed-brightgreen?style=flat&logo=vitest)](https://vitest.dev/)

## ✨ 功能特性

### 🎯 核心功能
- **专注计时**：标准25分钟番茄钟，环形进度条可视化
- **中断记录**：计时期间可记录中断次数，分析专注质量
- **任务管理**：添加、编辑、删除、完成待办任务
- **历史记录**：自动保存专注记录，随时回顾
- **数据统计**：日/周专注时长饼图，按任务分布统计

### 🚀 技术特性
- **PWA支持**：离线可用，可安装为桌面/移动应用
- **响应式设计**：完美适配桌面和移动端
- **深色主题**：护眼设计，长时间使用不疲劳
- **类型安全**：全栈TypeScript，减少运行时错误

## 🛠️ 技术栈

### 前端
- **框架**：React 18 + TypeScript
- **构建工具**：Vite
- **状态管理**：Zustand
- **图表库**：Recharts
- **样式**：Tailwind CSS
- **PWA**：vite-plugin-pwa + Workbox

### 后端
- **框架**：Express.js
- **数据库**：MongoDB + Mongoose
- **语言**：TypeScript

## 📦 快速开始

### 环境要求
- Node.js >= 18.x
- MongoDB >= 5.x

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
# 同时启动前端和后端
npm run dev

# 仅启动前端
npm run client:dev

# 仅启动后端
npm run server:dev
```

### 构建生产版本
```bash
npm run build
```

### 运行测试
```bash
# 运行所有测试
npm test

# 监听模式
npm run test:watch

# 查看测试覆盖率
npm run test:coverage
```

### 代码检查
```bash
# ESLint检查
npm run lint

# TypeScript类型检查
npm run check
```

## 🍅 番茄工作法使用技巧

### 什么是番茄工作法？
番茄工作法（Pomodoro Technique）是由Francesco Cirillo发明的时间管理方法。核心是将工作时间分割为25分钟的专注时间，中间休息5分钟，每4个番茄钟后休息15-30分钟。

### 🎯 高效使用技巧

#### 1. 任务规划
- **事先规划**：每天开始前列出今天要完成的任务
- **任务拆解**：将大任务拆分为多个番茄钟可以完成的小任务
- **优先级**：使用四象限法则排序，优先完成重要且紧急的任务
- **预估时间**：为每个任务预估需要的番茄钟数量

#### 2. 专注期间
- **避免干扰**：关闭通知，设置"请勿打扰"
- **一次只做一件事**：不要在番茄钟内切换任务
- **心流状态**：利用25分钟进入深度工作状态
- **中断处理**：
  - ✅ 内部中断：记录想法，然后继续工作
  - ✅ 外部中断：告知对方"我稍后回复你"
  - ✅ 使用应用内中断记录功能统计

#### 3. 休息时间
- **强制休息**：每25分钟必须休息5分钟
- **离开屏幕**：站起来走动、喝水、远眺
- **不碰手机**：休息时不要刷社交媒体
- **长休息**：每完成4个番茄钟，休息15-30分钟

#### 4. 统计分析
- **每日回顾**：查看今日完成的番茄钟数量
- **每周回顾**：分析哪类任务占用时间最多
- **效率追踪**：记录中断次数，分析干扰来源
- **持续改进**：根据数据调整工作节奏

### 📊 进阶技巧

#### 时间盒子
为不同类型的任务分配固定数量的番茄钟：
- **深度工作**：上午安排2-4个番茄钟
- **会议沟通**：下午集中处理
- **学习提升**：每天固定1-2个番茄钟
- **日常事务**：批量处理，避免碎片化

#### 仪式感
- 开始前整理桌面
- 喝一杯水
- 戴上耳机（如果需要）
- 按下开始按钮的那一刻，进入专注模式

#### 防止倦怠
- 每天最多完成8-10个番茄钟
- 不要在疲劳时勉强坚持
- 保持充足睡眠和运动
- 周末适当减少工作强度

### ❌ 常见误区

1. **追求数量而非质量**：10个分心的番茄钟不如5个高质量的专注
2. **忽略休息**：休息不是浪费时间，是为了更高的效率
3. **任务太大**：一个番茄钟完不成的任务应该拆分
4. **不记录中断**：中断数据是了解自己的重要依据
5. **不回顾统计**：数据不分析就没有价值

## 📱 PWA离线使用

### 安装应用
1. 在Chrome/Edge浏览器中打开应用
2. 点击地址栏右侧的安装图标
3. 或使用快捷键：`Ctrl+Shift+P` → "安装番茄时钟"

### 离线功能
- ✅ 所有静态资源离线缓存
- ✅ API数据缓存，离线时仍可查看历史记录
- ✅ 后台自动更新，重启后生效

## 🏗️ 项目结构

```
.
├── src/                          # 前端源代码
│   ├── components/               # 组件目录
│   │   ├── Timer.tsx            # 计时器组件
│   │   ├── TaskList.tsx         # 任务列表
│   │   ├── TaskForm.tsx         # 任务表单
│   │   ├── SessionList.tsx      # 历史记录
│   │   ├── StatsChart.tsx       # 统计图表
│   │   └── Navbar.tsx           # 导航栏
│   ├── pages/                    # 页面组件
│   ├── hooks/useTimer.ts        # 计时器Hook
│   ├── store/useStore.ts        # Zustand状态管理
│   ├── utils/                    # 工具函数
│   └── __tests__/               # 测试文件
├── api/                          # 后端源代码
│   ├── services/                 # 业务服务层
│   │   ├── taskService.ts       # 任务服务
│   │   ├── sessionService.ts    # 专注记录服务
│   │   └── statsService.ts      # 统计服务
│   ├── controllers/              # 控制器
│   ├── models/                   # 数据模型
│   ├── routes/                   # 路由定义
│   ├── config/db.ts              # 数据库连接
│   └── __tests__/               # 测试文件
├── public/                       # 静态资源
│   └── manifest.json            # PWA清单
├── shared/types.ts               # 共享类型定义
├── vite.config.ts                # Vite配置
├── eslint.config.js              # ESLint配置
└── package.json
```

## 🧪 测试覆盖

- ✅ **Store测试**：15个测试，覆盖所有状态管理操作
- ✅ **Timer Hook测试**：8个测试，覆盖计时器和防抖逻辑
- ✅ **工具函数测试**：7个测试，覆盖格式化和防抖
- ✅ **统计服务测试**：13个测试，覆盖时区处理和统计计算
- ✅ **总数**：43个测试全部通过

## 📝 开发规范

### Git提交规范
```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式
refactor: 重构
test: 测试相关
chore: 构建/工具相关
```

### 代码规范
- 使用TypeScript，优先使用interface而非type
- 使用ESM模块系统
- 遵循ESLint配置规则
- 编写单元测试覆盖核心逻辑

## 🤝 贡献指南

1. Fork本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'feat: add some amazing feature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 了解详情

---

<div align="center">

**专注当下，成就未来** 💪

*用番茄时钟，成为更好的自己*

</div>
