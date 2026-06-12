# 简绩

简单高效的成绩管理工具

## 功能特性

- 📚 **记录成绩** - 简单快捷地录入考试成绩和课程分数
- 📊 **数据分析** - 可视化分析学习趋势和成绩变化
- 🎯 **目标追踪** - 设定学习目标，追踪进度，见证成长

## 技术栈

- **框架**: Next.js 16
- **语言**: TypeScript
- **样式**: Tailwind CSS 4
- **组件库**: shadcn/ui
- **图标**: Lucide React

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看效果。

### 构建生产版本

```bash
npm run build
```

### 启动生产服务器

```bash
npm run start
```

## 项目结构

```
.
├── app/                    # Next.js App Router 目录
│   ├── layout.tsx          # 根布局组件
│   ├── page.tsx            # 首页
│   └── globals.css         # 全局样式
├── components/             # 组件目录
│   ├── ui/                 # shadcn/ui 组件
│   │   └── Button.tsx      # 按钮组件
│   ├── Header.tsx          # 顶部导航
│   └── Footer.tsx          # 底部组件
├── lib/                    # 工具函数
│   └── utils.ts            # 工具函数
├── public/                 # 静态资源
├── package.json
├── tsconfig.json
├── next.config.ts
└── postcss.config.mjs
```

## 开发指南

### 添加新页面

在 `app/` 目录下创建新的页面文件，例如 `app/grades/page.tsx`。

### 添加新组件

在 `components/` 目录下创建新组件文件。

### 使用 shadcn/ui

项目已配置 shadcn/ui，可以通过以下命令添加新组件：

```bash
npx shadcn@latest add <component-name>
```

## 许可证

MIT
