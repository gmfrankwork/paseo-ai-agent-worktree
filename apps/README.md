# 教学应用｜书屿

[运行与手工验收](library-demo/README.md) · [查看首页截图](../assets/images/library-demo/01-dashboard.png)

建议用集成版本做一次跨页面测试：新增图书和读者 → 借出 → 尝试删除未还图书 → 归还 → 删除 → 检查历史记录。哪些步骤同时依赖两个以上的 Agent？对照[文件分工与接口](../AGENTS.md)找出答案。

单个功能工作树可能没有公共脚本。要组合四份开发成果，按 [LAB-024](../labs/024-integration.md) 操作，不要把其他 Agent 的代码复制到自己的任务分支。

[返回首页](../README.md) · [全部 33 课](../labs/README.md)
