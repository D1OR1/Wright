# Wright / Maintainer entry point

- Baseline: `ed95ba0eccadcd6e4fbd7ffc7fa5547a80886af9`, observed December 23, 2026. Before changes the public home returned HTTP 200; this is availability only, not a performance baseline.
- Product: an exploratory internet space, not an expanded personal profile. Keep existing content; do not use private context.
- First increment: WebGL 2 capability gate and game boundary, lazy game loading, /evolution with repo-backed change stories, baseline, roadmap.
- Production branch: main; existing Vercel pipeline. Re-read remote before any push. Commit, deployment readiness, and production acceptance are separate states. Don't issue a follow-up commit solely to update deployment status.
- Public log: app/evolution/data.ts. Log substantive changes once with a stable ID, date, and visitor-facing reason. No invented performance, historical images, or release numbers.
- Next 30 days: week 1 stability and repeatable checks; week 2 archives and evidence; week 3 one local-browser interactive experiment; week 4 usability review and removal of anything not earning its place. These are candidates, not commitments.
- First test cases: home and /evolution navigation; WebGL denied on explicit game load; documents still reachable; game playable on supported GPU; mobile layout; typecheck and production build.
- Out of MVP: visitor submissions (privacy/moderation/storage), historical screenshots not yet captured in the archive, metrics without evidence.

## 2026-12-24 · 访客问候

- 首页保留「来自远方的访客」，不再自动查询访客城市或在控制台记录定位结果。此改动不涉及文章接口、游戏代码或依赖版本。
- 基线：本地首版生产构建，移动视口 Chromium，每次使用新上下文，文章及定位均拦截为合成响应；3 次首页首次加载均尝试 1 次定位和 2 次文章请求。这是测试条件下的请求数，不是访客流量。
- 回归重点：首次进入与经进化实验室返回首页都应为 0 次定位请求；核对固定问候、文档标签、WebGL 降级和游戏启动。文章真实上游与硬件 GPU 仍需独立验收。
- 后续：先用浏览器回归明确文章加载的空/错/部分成功状态，再决定是否延迟隐藏标签的数据加载。框架迁移放在独立提交中验证。

## 2026-12-25 · 文档加载

- 首页按原顺序展示最多六篇成功返回的文章；加载结束后停止显示占位。所有文档区分空列表和失败，不在失败后自动滚动重试。保留已显示的文章并允许手动重试。
- 同一批请求共用 15 秒等待上限；失败或超时不推进分页，已有内容可继续读。列表响应不是数组时转入失败提示，不请求文章详情。这里没有改变上游服务或监控访客。
- 回归夹具：乱序和空正文、真空、错误格式、列表失败、分页失败、超时；本地拦截与真实文章服务的验收分开。后续候选：列表顺序变化时分页一致性、公开文章跳转。

## 2026-12-26 · 按需打开所有文档

- 首次访问仅由首页摘要请求目录。「所有文档」首次打开才挂载，两个入口共用切换逻辑；之后切换保留文章、分页和错误状态。
- 线上调查看到站内文档接口返回 HTTP 429，首页和手动重试均超时；尚不能区分是部署链路还是文章上游返回的限流。此改动只减少不必要的请求，不改变代理、上游权限或重试策略。
- 回归重点：首次访问只有一次目录请求，两入口均能打开列表，切换保留状态，无 WebGL 仍可访问实验室。分页与框架迁移保持独立。

## 2026-12-27 · 文档维护状态

- 首页和所有文档立即显示维护提示，暂停加载和重试。保留文档入口与原有加载组件，旧页面发来的读取请求直接得到不可用响应。
- 首页、游戏和进化实验室独立运行。此改动不代表文章已恢复；恢复前，先验证未登录访客可读的文章来源以及正常加载、错误和分页路径。

## 2026-12-28 · 进化记录可以分享

- 进化实验室的时间线使用稳定链接。文档维护期间，两处入口可直接阅读首篇 Wright 开发日志，不依赖原有文章服务。
- 「差一点上线」收藏有验证依据的暂缓试验，不计为发布；首个试验记录 12 月 24 日未上线的框架升级。
- 验收重点：移动端深链接、键盘与关闭 JavaScript 的阅读路径；保持原有文档维护状态，不能将开发日志视为文章恢复。

## 2026-12-29 · 首张线上版本档案

- 展品保留线上 #007 的真实截图，内容是 #001 故事；分别链接故事、拍摄版本的更新和对应提交。接手基线仍只有代码记录。
- 截图在日常巡检采集，重要版本择机在后续迭代归档，不为每次部署另发一个截图版本。编码尺寸与拍摄视口分别记录。
- 文章服务仍处于维护状态；未改动文章、游戏或依赖。

## 2026-12-30 · 游戏故障隔离演练

- #001 增加静态交互演练。三个场景都不访问 WebGL、不加载真实游戏，键盘和无脚本浏览器可展开；文字区分教学模拟、本地故障注入与历史线上事故。
- 本地生产构建回归：空闲不探测、初检不通过不挂载、初检通过后仅真实游戏画布初始化失败。第三条触发独立兜底；切去文档再返回后仍隔离，仍可打开实验室。这不包括运行中丢失上下文或任意 Three 场景错误。
- 重跑：先运行 `npm run build && npm run start -- -H 127.0.0.1 -p 3044`，另用可加载 Playwright 的环境执行 `node scripts/check-game-isolation.cjs`。可通过 `PLAYWRIGHT_MODULE`、`CHROMIUM_BINARY` 指定已有测试工具；测试只访问本地构建，不往生产代码添加故障开关。

## 2026-12-31 · 可发现的实验与重复验证

- 实验室顶部保留固定演练入口，不随历史列表向下移动；演练将 #007 复盘照片和 #009 本地验证脚本分开标明。原有 #001、#009、#fault-lab 锚点保留。
- 本地质量门槛（Linux）：根目录构建后启动 `npm run start -- -H 127.0.0.1 -p 3044`；另一个终端执行 `npm --prefix tools/qa ci`、`npm --prefix tools/qa test`。隔离的锁文件固定 Playwright 1.57.0 与 npm 分发的 Chromium 143.0.4（实测二进制 Chromium 143.0.7499.0），不改变应用依赖或部署设置。仅本地测试使用；不是 Vercel CI，也不声称适用于所有浏览器。
- 回归门槛覆盖游戏三条路径、手机宽度从首页发现演练、直接深链接、键盘、关闭脚本、真实照片、证据链接及文档维护提示。依赖迁移须先通过当前基线再作比较。

## 2027-01-01 · 值班室 / 01

- 首屏把原「了解更多」替换成直达 /shift 的值班单，保留实验室、原介绍与游戏入口。手机「所有文档」标题原本在固定导航下方重叠，现留出顶部空间。
- 第一局取自 #004 的空列表与异常格式测试。静态页面用两组原生单选、CSS 和表单重置展示不同选择的结果，不存储、不调用文章服务。原文章暂停状态与未定位的 429 不变。#011 与 #004 分别是新入口和历史依据。
- 使用上面的本地 QA 命令，新增 360×640、390×844 触屏，1360×820 键盘，320×568 关闭脚本键盘路径。核对首屏、四种反馈、改选、重置与 #004 跳转。耗时是自动化操作时间，不是访客数据。
- 下一步：从不了解 HTTP 的读者视角检验本局；对照新旧首屏，评估是否值得归档。框架迁移单独验证，不能与玩法修改混发。

## 2027-01-02 · 第一条反馈要看得见

- /shift 仍是第一局。两封回信解释「拿到空清单」和「没拿到清单」的区别，保留原始模拟数据、文档维护说明与 #004 入口。技术解释按需展开，不需要脚本。短屏缩短间距，不自动滚动、不抢焦点。
- 本地 320×568 Chromium 默认字号，直接打开后点 A「建议重试」，解释底边从视口顶部以下约 667 px 移至 515 px。仅是本地布局测量，不是用户行为数据；大字号允许滚动。
- 本地 QA 继续用 tools/qa。除了原流程，检查第一份提示和解释的实际边界、页面未滚动；从直接链接用 Tab、方向键、空格、回车完成改选、重置、查看解释和跳转，核对无障碍树，开启与关闭脚本各测一次。这不验证读屏器语音。
- 下一步：在独立环境用这些基线重新评估框架迁移；保留 /shift 链接和无脚本路径。原文档仍在维护。
