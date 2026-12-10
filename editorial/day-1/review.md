# Day 1 审稿说明

状态：初稿，未发布。博客、LinkedIn 和 X 都为英文，延续 Day 0 面向海外 SaaS builder 的读者定位。

建议标题：**Building TeaQL in Public — Day 1: Models, Queries, and SaaS Isolation**。
本次草拟日期为北京时间 2026-11-26；发布时再确认日期。Day 1 是系列篇号，不代表所有功能只用一个自然日完成。

## 这一篇讲什么

主线是多租户 SaaS 的身份与访问管理（IAM）领域。围绕“一个账户拥有多个 Organization，成员按组织获得权限，Owner 可以转让”这个完整场景，说明模型如何表达业务关系，再解释 TeaQL 生成的库和手写业务服务分别做什么。

这里的 model 指业务语义模型：实体、关系、状态；不是大语言模型，也不是客户上传的模型文件。博客中的关系图展示核心关系，配套 walkthrough 列出全部 16 个实体及代码位置。

读者可以带走：成员与账户分离的关系设计、角色权限矩阵、Owner 转让规则，以及跨组织访问、撤销成员、过期转让、退出后重放会话等失败用例。正文不声称已经提供公开可下载的 starter。

## 文件和演示

- `blog.md`：博客初稿，带系列标题、slug、固定 tags 和 `draft: true`。
- `iam-walkthrough.md`：先行编写的操作说明、领域模型表、实现位置和复用清单。
- `social.md`：LinkedIn 文案、X 单帖和四帖线程；发布链接为 `[BLOG_URL]` 占位符。
- `assets/organizations.png`、`assets/members-and-ownership.png`：从运行中的本地界面截取，全部为虚构账户。

演示入口：`http://127.0.0.1:3101/demo/sign-in`。
运行命令：在 workbench 下执行 `npm --prefix iam-backend-service/typescript-web-hono run demo:day-one`。
它使用独立临时 SQLite 数据库，仅监听本机，不读取正式 GitHub 凭据；Ctrl+C 后清理自己的数据库与日志。普通生产启动没有这个演示登录入口。

## 已做的核对

- 新演示脚本语法检查通过，实际本地运行并完成浏览器截图，未观察到页面脚本错误。
- 博客和 walkthrough 的本地相对链接存在，Markdown/MDX 编译通过。
- 官网文档契约检查通过；没有运行或发布整个官网。
- X 单帖按链接预留 23 字符后为 260 字符；线程分别为 211、238、238、250 字符，均低于 280。
- 先前实现验收中的 40 个测试通过记录作为本次引用依据，未将其描述为本次新跑的测试或生产保障。

## 发布前需要确定

1. 审定标题、篇幅和是否保留 provider ID 类型推断的小插曲。
2. 确定源代码的公开版本、可见性与分发入口，再把本地 walkthrough 和证据引用换成读者能访问的链接。工作目录有 Apache-2.0 LICENSE，但本次未确认远端仓库可见性，也未推送任何内容。
3. 把最终博客搬到约定的 `blog/YYYY-MM-DD-building-teaql-in-public-day-1.md`，处理配图与 guide 的网站路径并运行官网构建，然后再发布。当前稿件仅位于 `editorial/day-1/`，不会进入博客发布列表。
4. 发布博客后把社交文案的 `[BLOG_URL]` 替换为真实地址，再分别发布 LinkedIn 和 X。

真实 GitHub OAuth App 仍待配置；截图展示的是隔离的本地演示登录。Paddle、账务界面、模型内容权限端点尚未实现，文案没有把它们写成已经完成。


## 技术长文扩充

根据本轮反馈，博客增加了实际 KSML 声明、SQLite 建表结果、DDD 边界与一致性约束，以及三组可执行的 Query/E 方法。完整代码位于 workbench 的 `src/day-one-query-examples.ts`，由新增的 SQLite 场景测试调用。

`technical-walkthrough.md` 是先于本次博客扩充编写的技术说明；`technical-evidence.md` 和 `technical-verification.json` 记录本轮结果。最终完整测试为 **41 项通过、0 失败**。博客与技术说明里的三个方法都与实际源文件对应片段一致。

新增隐私内容区分了查询投影、响应字段白名单、审计元数据、敏感字段声明、SQL 参数遮蔽、会话摘要与部署加密。SQL 诊断中的邮箱呈现部分遮蔽值，不等于匿名化；授权数据库读取仍获得原值。当前审计回调观察到的是字段名等元数据，没有捏造带遮蔽 before/after 的载荷格式。

当前隔离由应用服务的身份、成员、权限与资源范围检查实现；固定的 IamPlatform root 和 permissive provider policy 不等于强制租户行级策略。文章已明确这个限制。当前 DDL 也没有宣称已安装外键或业务唯一约束。网站仍未发布。

上方早期 X 字数仅对应第一稿；当前版本的单帖和线程字数以 `verification.json` 的最新检查为准。


## 数据库与语言说明

新增一小节：SQLite 便于本地演示，切换 PostgreSQL 主要落在 provider 与连接初始化层，模型和大部分 Q/E 业务代码保留。明确当前项目尚未验证 PG 数据迁移，也没有把 IAM_DATABASE 文件参数写成已支持 PG URL 的开关。

另外六种语言为 Java、Rust、Go、Python、C#/.NET、Swift。已核对 2026-11-26 在线生成服务的七语言目标表，以及本项目安装的 @teaql/teaql@0.7.0 的 PostgreSQL/SQLite provider 导出。这里说明的是 TeaQL 生成能力，不声称这套 IAM 已有七种语言的完整实现或各 provider 全部等价。


## 本次协作时间跨度

2026-11-26，北京时间 **14:18—17:48，约 3 小时 30 分钟**。
依据本会话当天从服务命名到 PostgreSQL/多语言说明完成的记录。
这是协作的时间跨度，包含讨论、阅读、测试等待及中间停顿，不作为纯编码耗时、双人工时或性能基准。
用户要求保留此时间跨度；当前仅记入编辑记录，未加入博客正文。


用户已授权将约 3.5 小时的协作时间跨度用于 LinkedIn 和 X 文案；已加入草稿，并保留讨论、实现、测试和写作的范围说明。未发布。


## 系列名称调整

系列名称改为 Monetizing TeaQL in Public，强调订阅、账务和商业化能力。工程建议名为 TeaQL Monetization Workbench；本次不重命名 GitHub 工程仓库或本地项目目录。Day 0 保留已上线的旧 URL，Day 1 使用新的 monetizing slug。公开文章的本地审稿链接已替换为小体积的模型、源码片段和结果下载，并明确不属于完整 starter。
