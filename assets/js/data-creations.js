/* ============================================================
 * 个人作品数据（插件 / 小工具 / 创作笔记，博客流）
 * 维护方式：复制一个 { ... } 对象，改掉字段即可，位置任意
 * （渲染时会按 date 倒序自动重排）。字段说明见根目录 README.md。
 * 图片路径固定写 ../assets/images/creations/…，不要以 / 开头。
 * ============================================================ */
window.SiteData = window.SiteData || {};

window.SiteData.creations = [
  // 示例条目（复制取消注释后按需修改）：
   {
     id: "creations-2026-001",
     date: "2026-7-29",
     title: "喜欢用的素材网站",
     tags: ["RPG Maker MZ", "BGM"],
     summary: "日本社区创作者的免费素材网站。",
     body: "Moon☆Wind四人组，非常棒的创意网站。",
     images: ["../assets/images/creations/test1.webp"],
     link: "https://moonwind.pw/material_sound.html"
   },
   {
     id: "creations-2026-002",
     date: "2026-11-29",
     title: "自制追击插件",
     tags: ["RPG Maker MZ", "插件"],
     summary: "被标记的敌人受到攻击时，让追击队发动追击！",
     body: "一个带有状态检查的简易追击插件，让特定角色可以在处于特定异常状态的敌人受到攻击时追击。专门排除了特定追击行动占用回合导致角色在本回合的正常行动不会发动的问题。",
     images: ["../assets/images/creations/plugin1.webp"],
     link: "https://github.com/Bobo-28997/mzplugin_passivechaser"
   },
];
