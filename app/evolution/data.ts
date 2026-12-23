export const baseline = {
  capturedOn: "2026-12-23",
  sha: "ed95ba0eccadcd6e4fbd7ffc7fa5547a80886af9",
  features: "首页、文章列表、NEON VOID",
};

export const entries = [
  {
    id: "001",
    date: "2026-12-23",
    type: "可靠性",
    title: "先让游戏故障留在游戏里",
    note: "我把 WebGL 游戏改为按需加载。浏览器无法启动 WebGL 2 时，访客会看到说明，而不是因为打开首页就尝试启动 3D 场景。",
  },
  {
    id: "002",
    date: "2026-12-23",
    type: "产品",
    title: "为进化留一份公开记录",
    note: "我给实验室建了第一份基线。之后这里会记录做了什么、为什么做，以及哪些想法没能走到最后。暂时没有测到的数据不展示。",
  },
];

export const roadmap = [
  { title: "补齐首页与游戏兼容性检查", stage: "下一步", note: "先覆盖文章、小游戏入口和无 WebGL 的浏览器，再建立可重复的性能基线。" },
  { title: "给重要版本留下一张原始照片", stage: "候选", note: "按版本整理真实截图、提交链接和设计变化；没有留存的时期不补造。" },
  { title: "做一个能动手的前端实验", stage: "候选", note: "优先选择一个在浏览器本地完成、访客可以反复尝试的小实验。" },
];
