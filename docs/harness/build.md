
## 基础环境

1. 编辑器: cursor 买pro
2. openrouter + ccswitch 使用minimax2.5模型
3. claude code 使用第三方api
4. 安装superpower
5. 安装openspec
6. 使用cursor去新建项目
7. 在cursor的控制台中使用claude code打开这个项目


我这里将任务分成三类
1. 大部分简单重复的编程任务 交给claude执行
   + 代码实现
   + 代码审核阶段1
   + 测试用例审核阶段1
   + 文档生成

2. 大部分人主导的简单但是关键的任务(harness介入控制) 使用 人+cursor(composer2)
   + 需求分析
   + 代码审核阶段2
   + 测试用例审核阶段2
   + harness相关规范维护
   + 文档维护

3. 人主导的复杂任务(人+高级模型兜底) 使用 人+cursor(sonet4.6)
   + 性能优化
   + 架构维护
   + 

### 工作流

1. 项目初始化
   + 使用cursor初始化项目 这里使用最新的vite新建了react项目
   + 安装superpowers和openspec
   + 在cursor控制台打开claude code, 并执行/init
   + 写CLAUDE.md 中敲定 大致技术栈 贴上关键规范文档的链接 
   + 
2. 