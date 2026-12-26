// 魔劍士 達納托斯的記憶（原作編號 1708）
// MVP 頭目：普隆德拉原野第 150 秒出場，取代日蝕。數值為本遊戲測試用。
export const thanatos = {
  id: "thanatos",
  apiVersion: 1,
  monsters: [
    { id: "thanatos_memory", sprite: "thanatos", name: "Memory of Thanatos",
      level: 131, hp: 1500000, speed: 90, damage: 25, exp: 750, radius: 40,
      boss: "mvp", scale: 1.3 },
  ],
  translations: { "zh-TW": { "Memory of Thanatos": "魔劍士 達納托斯的記憶" } },
  gearDrops: { thanatos_memory: [{ id: 2515, rate: 20 }] },
  soloBosses: [{ stage: "prontera", t: 150, id: "thanatos_memory", replace: "eclipse" }],
};
