<div align="center">

# Paseo AI Agent Worktree

**[开始实战：从空仓库到第一份可审核的书目说明 →](docs/field-guide/README.md)**

按 13 个连续实验操作，或直接读 [Issue #3 全流程复盘](cases/issue-3.md)。已有仓库的读者请用独立练习目录，不要在正式项目重复建仓。

### 基于 Paseo 与 Git Worktree 的多 AI 智能体协同开发实战

A hands-on guide to multi-agent software development with
Paseo, Git Worktrees and GitHub.

![Git](https://img.shields.io/badge/Git-Worktree-F05032?logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-Actions-2088FF?logo=githubactions&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-In%20Progress-orange)

</div>

---

## 📖 项目介绍

本项目是一套面向开发者的 AI 多智能体协同开发实战教程。

通过从零构建一个图书管理系统，学习如何将 Git Worktree、
Paseo、GitHub Issues、GitHub Projects 和 GitHub Actions
结合起来，建立一套可复现的 AI 辅助软件开发流程。

本项目不仅提供示例代码，更注重完整的开发过程、
操作原理、实战步骤以及常见问题的解决方法。

希望通过本项目，让初次接触 AI 并行开发的开发者，
也能够独立完成一个完整的软件项目。

---

## 🎯 学习目标

通过本项目，你将学习：

- [ ] Git 与 GitHub 基础操作
- [ ] Git 分支管理与协作规范
- [ ] Git Worktree 原理与实际应用
- [ ] Paseo 工作空间管理
- [ ] AI Agent 角色划分与任务分配
- [ ] AI 辅助需求分析与 PRD 编写
- [ ] GitHub Issues 需求驱动开发
- [ ] GitHub Projects 项目管理
- [ ] Milestone 版本规划
- [ ] Dependencies 任务依赖管理
- [ ] 多 AI Agent 并行开发
- [ ] 自动化测试与代码审查
- [ ] Pull Request 与合并冲突处理
- [ ] GitHub Actions 持续集成与部署
- [ ] GitHub Pages 自动发布
- [ ] Git Tag、Release 与版本回退

---

## 🏗️ 实战项目：图书管理系统

本教程计划通过一个轻量级图书管理系统，
逐步演示多个 AI Agent 如何协同完成软件开发。

### 功能规划

| 功能模块 | 功能说明 | 状态 |
|---------|----------|------|
| 基础工程 | 项目初始化、公共样式、基础架构 | ⏳ 计划中 |
| 图书管理 | 图书列表、新增、删除、查询 | ⏳ 计划中 |
| 读者管理 | 读者列表、新增、删除、查询 | ⏳ 计划中 |
| 借阅管理 | 借书、还书、借阅记录 | ⏳ 计划中 |
| 系统集成 | 首页统计、公共导航、模块联动 | ⏳ 计划中 |
| 自动化测试 | 功能测试、集成测试、回归测试 | ⏳ 计划中 |
| 自动部署 | GitHub Actions + GitHub Pages | ⏳ 计划中 |

### 技术栈（计划）

| 技术 | 用途 |
|------|------|
| HTML5 | 页面结构 |
| CSS3 | 页面样式 |
| JavaScript | 业务逻辑 |
| Node.js | 运行环境与自动化测试 |
| Git | 版本控制 |
| Git Worktree | 多工作目录隔离 |
| Paseo | AI Agent 管理 |
| GitHub Actions | 自动化测试与部署 |
| GitHub Pages | 静态网站托管 |

---

## 🧩 项目开发架构

### Git 分支管理

```mermaid
flowchart TD
    A[main 正式分支] --> B[develop 开发分支]
    B --> C[feature/init 基础工程]
    C -->|PR| D[develop]
    D --> E[feature/book 图书管理]
    D --> F[feature/reader 读者管理]
    E -->|PR| G[develop]
    F -->|PR| G
    G --> H[feature/borrow 借阅管理]
    H -->|PR| I[develop]
    I --> J[feature/integration 系统集成]
    J -->|PR| K[develop]
    K -->|发布 PR| L[main 正式发布]
```

### AI Agent 分工

| Agent | 工作分支 | 主要职责 |
|------|----------|---------|
| Project Manager | — | 需求分析、任务拆分与开发计划 |
| Architect | feature/init | 项目基础架构 |
| Book Developer | feature/book | 图书管理模块 |
| Reader Developer | feature/reader | 读者管理模块 |
| Borrow Developer | feature/borrow | 借阅管理模块 |
| Integration Developer | feature/integration | 系统集成与联调 |
| Code Reviewer | — | 代码审查与质量检查 |

---

## 📂 推荐本地项目目录

```text
project/
└── paseo-ai-agent-worktree/
    ├── main/                    # 正式发布版本
    ├── develop/                 # 开发集成版本
    ├── feature-init/            # 基础工程
    ├── feature-book/            # 图书管理
    ├── feature-reader/          # 读者管理
    ├── feature-borrow/          # 借阅管理
    └── feature-integration/     # 系统集成
```

每一个工作目录对应一个独立的 Git Worktree。

所有工作树共享同一个 Git 仓库的提交历史，
同时拥有独立的工作文件、HEAD 和暂存区。

---

## 🚀 学习路线

| 阶段 | 学习内容 |
|------|----------|
| 第一阶段 | GitHub 仓库初始化与分支管理 |
| 第二阶段 | Git Worktree 创建与管理 |
| 第三阶段 | Paseo 工作空间与 AI Agent 配置 |
| 第四阶段 | AI 需求分析与任务拆分 |
| 第五阶段 | GitHub Issues 与 Projects |
| 第六阶段 | 多 AI Agent 并行开发 |
| 第七阶段 | 集成测试与代码审查 |
| 第八阶段 | CI/CD 自动化部署 |
| 第九阶段 | 版本管理与发布 |
| 第十阶段 | 项目复盘与独立练习 |

---

## 🛡️ AI 协作原则

为了保证项目开发过程可控，遵循以下原则：

- 一个独立开发任务对应一个功能分支。
- 一个独立开发任务对应一个独立工作目录。
- 每个 AI Agent 在指定工作目录内开发。
- AI 不得擅自修改其他模块代码。
- AI 不得直接向 main 或 develop 推送业务代码。
- AI 完成开发后通过 Pull Request 提交审核。
- 人工确认后才能合并和发布。
- 不提交密钥、密码、Token 等敏感信息。

---

## 📚 教程文档

| 想做什么 | 直接入口 |
|---|---|
| 新建练习库、分支和第一个 PR | [LAB-001 起步](labs/001-repository.md) |
| 只克隆一次，验证工作树隔离 | [设计对比](docs/field-guide/worktrees.md) · [动手验证](labs/006-isolation.md) |
| 绑定 Paseo、安排 AI 分工 | [已有工作树](labs/007-paseo.md) · [分阶段提示词](prompts/handbook.md) |
| 从任务到可审核的提交 | [父子 Issue](labs/008-issue.md) · [暂存实验](labs/009-index.md) · [提交与推送](labs/010-publish.md) |
| 审核、合并、更新与收尾 | [Review](labs/011-review.md) · [快进同步](labs/012-sync.md) · [安全清理](labs/013-cleanup.md) |
| 排错与验收 | [FAQ](faq/field-guide.md) · [独立复现记录表](docs/field-guide/verification.md) |
| 参与撰写 | [教程规范](docs/WRITING_GUIDE.md) · [实验模板](labs/LAB_TEMPLATE.md) |

后续专题：多 AI 并行开发实测、CI/CD 自动化部署。

---

## 🤝 参与贡献

欢迎通过 Issue 提出建议、反馈问题，
或者通过 Pull Request 参与项目完善。

如果这个项目对你有帮助，欢迎 Star ⭐ 支持。

---

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。
