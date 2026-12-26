// 魔劍士 達納托斯的記憶（原作編號 1708）
// MVP 頭目：出現在第 3 章「達納托斯塔頂」(standalone-thanatos-tower.js)。
export const thanatos = {
  id: "thanatos",
  apiVersion: 1,
  monsters: [
    { id: "thanatos_memory", sprite: "thanatos", name: "Memory of Thanatos",
      level: 131, hp: 1500000, speed: 90, damage: 25, exp: 750, radius: 40,
      boss: "mvp", scale: 1.3, bgm: "thana_boss" },
  ],
  translations: { "zh-TW": { "Memory of Thanatos": "魔劍士 達納托斯的記憶",
    "Cima de Thanatos": "達納托斯塔頂", "Cima de la torre": "塔頂" } },
  gearDrops: { thanatos_memory: [{ id: 2515, rate: 20 }] },
};
