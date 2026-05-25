## 1. 架构设计

```mermaid
flowchart TD
    A["前端 (React + TypeScript)"] --> B["后端 (Express + Node.js)"]
    B --> C["数据库 (MongoDB)"]
    A --> D["状态管理 (Zustand)"]
    A --> E["图表库 (Recharts)"]
    A --> F["UI组件 (Tailwind CSS)"]
```

## 2. 技术描述

- **前端**: React@18 + TypeScript + Vite + TailwindCSS@3 + Zustand + Recharts
- **初始化工具**: vite-init (react-express-ts 模板)
- **后端**: Express@4 + Node.js + TypeScript + Mongoose
- **数据库**: MongoDB (使用 mongoose ODM)

## 3. 路由定义

### 前端路由

| 路由 | 页面 | 用途 |
|-------|------|---------|
| / | 计时器页面 | 番茄时钟主界面 |
| /tasks | 任务管理页面 | 待办任务增删改查 |
| /history | 历史记录页面 | 专注历史查询展示 |
| /stats | 数据统计页面 | 日/周统计饼图展示 |

### 后端 API 路由

| 方法 | 路由 | 用途 |
|------|-------|---------|
| GET | /api/tasks | 获取所有任务列表 |
| POST | /api/tasks | 创建新任务 |
| PUT | /api/tasks/:id | 更新任务信息 |
| DELETE | /api/tasks/:id | 删除任务 |
| GET | /api/sessions | 获取所有专注记录 |
| POST | /api/sessions | 创建新的专注记录 |
| GET | /api/stats/daily | 获取每日统计数据 |
| GET | /api/stats/weekly | 获取每周统计数据 |

## 4. API 定义

### 4.1 数据类型定义

```typescript
// 任务类型
interface Task {
  _id: string;
  name: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// 专注记录类型
interface Session {
  _id: string;
  taskId: string;
  taskName: string;
  startTime: Date;
  endTime: Date;
  duration: number; // 秒
  interruptions: number;
  completed: boolean;
  createdAt: Date;
}

// 统计数据类型
interface StatsData {
  name: string;
  value: number;
  color: string;
}
```

### 4.2 请求/响应示例

**GET /api/tasks 响应:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "60d21b4667d0d8992e610c85",
      "name": "完成项目文档",
      "completed": false,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

**POST /api/sessions 请求:**
```json
{
  "taskId": "60d21b4667d0d8992e610c85",
  "taskName": "完成项目文档",
  "startTime": "2024-01-01T00:00:00.000Z",
  "endTime": "2024-01-01T00:25:00.000Z",
  "duration": 1500,
  "interruptions": 2,
  "completed": true
}
```

## 5. 服务器架构图

```mermaid
flowchart TD
    A["客户端 (React)"] --> B["Express 服务器"]
    B --> C["Controller 层"]
    C --> D["Service 层 (业务逻辑)"]
    D --> E["Repository 层 (Mongoose)"]
    E --> F["MongoDB 数据库"]
```

## 6. 数据模型

### 6.1 ER 图

```mermaid
erDiagram
    TASK {
        ObjectId _id
        string name
        boolean completed
        Date createdAt
        Date updatedAt
    }
    
    SESSION {
        ObjectId _id
        ObjectId taskId
        string taskName
        Date startTime
        Date endTime
        number duration
        number interruptions
        boolean completed
        Date createdAt
    }
    
    TASK ||--o{ SESSION : has
```

### 6.2 Mongoose Schema

**Task Schema:**
```typescript
const taskSchema = new Schema({
  name: { type: String, required: true, trim: true },
  completed: { type: Boolean, default: false }
}, { timestamps: true });
```

**Session Schema:**
```typescript
const sessionSchema = new Schema({
  taskId: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
  taskName: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  duration: { type: Number, required: true },
  interruptions: { type: Number, default: 0 },
  completed: { type: Boolean, default: true }
}, { timestamps: true });
```

## 7. 项目结构

```
AI_solo_coder_task_576/
├── src/                          # 前端代码
│   ├── components/               # 组件目录
│   │   ├── Timer.tsx            # 计时器组件
│   │   ├── TaskList.tsx         # 任务列表组件
│   │   ├── TaskForm.tsx         # 任务表单组件
│   │   ├── SessionList.tsx      # 历史记录列表
│   │   ├── StatsChart.tsx       # 统计图表组件
│   │   └── Navbar.tsx           # 导航栏组件
│   ├── pages/                    # 页面目录
│   │   ├── TimerPage.tsx        # 计时器页面
│   │   ├── TasksPage.tsx        # 任务管理页面
│   │   ├── HistoryPage.tsx      # 历史记录页面
│   │   └── StatsPage.tsx        # 统计页面
│   ├── hooks/                    # 自定义 hooks
│   │   └── useTimer.ts          # 计时器 hook
│   ├── store/                    # 状态管理
│   │   └── useStore.ts          # Zustand store
│   ├── utils/                    # 工具函数
│   │   ├── api.ts               # API 封装
│   │   └── format.ts            # 格式化函数
│   ├── App.tsx                  # 应用入口组件
│   └── main.tsx                 # React 入口
├── api/                          # 后端代码
│   ├── controllers/              # 控制器
│   │   ├── taskController.ts
│   │   ├── sessionController.ts
│   │   └── statsController.ts
│   ├── models/                   # 数据模型
│   │   ├── Task.ts
│   │   └── Session.ts
│   ├── routes/                   # 路由定义
│   │   ├── tasks.ts
│   │   ├── sessions.ts
│   │   └── stats.ts
│   ├── config/                   # 配置文件
│   │   └── db.ts                # 数据库连接
│   └── index.ts                 # 服务器入口
├── shared/                       # 共享类型
│   └── types.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```
