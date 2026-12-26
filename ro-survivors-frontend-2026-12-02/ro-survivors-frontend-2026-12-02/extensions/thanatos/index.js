// 魔劍士 達納托斯的記憶（原作編號 1708）
// 數值已縮小成適合本遊戲測試的大小，想調整改下面這行即可。
export const thanatos = {
  id: "thanatos",
  apiVersion: 1,
  monsters: [
    { id: "thanatos_memory", sprite: "thanatos", name: "Memory of Thanatos",
      level: 131, hp: 3000, speed: 90, damage: 40, exp: 100, radius: 30 },
  ],
  translations: { "zh-TW": { "Memory of Thanatos": "魔劍士 達納托斯的記憶" } },
  soloWaves: [{ stage: "prontera", wave: 0, monster: "thanatos_memory" }],
};
