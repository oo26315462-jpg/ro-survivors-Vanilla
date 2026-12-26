// 魔劍士 達納托斯的記憶（原作編號 1708）
// MVP 頭目：出現在第 3 章「達納托斯塔頂」(standalone-thanatos-tower.js)。
export const thanatos = {
  id: "thanatos",
  apiVersion: 1,
  monsters: [
    { id: "thanatos_memory", sprite: "thanatos", name: "Memory of Thanatos",
      level: 131, hp: 1500000, speed: 90, damage: 245, exp: 6800, radius: 40,
      boss: "mvp", scale: 1.3, bgm: "thana_boss" },
    // 小怪：血量、等級取自原作資料；攻擊力依本遊戲尺度換算。
    { id: "tha_mimic", sprite: "mimic", name: "Ancient Mimic", level: 112, hp: 14700, speed: 112, damage: 60, exp: 30, radius: 18 },
    { id: "tha_plasma", sprite: "tha_plasma", name: "Blue Plasma", level: 115, hp: 24651, speed: 108, damage: 50, exp: 32, radius: 15 },
    { id: "tha_alice", sprite: "alice", name: "Maid Alice", level: 100, hp: 9230, speed: 136, damage: 55, exp: 24, radius: 16 },
    { id: "tha_elder", sprite: "elder", name: "Tower Elder", level: 92, hp: 7341, speed: 92, damage: 48, exp: 22, radius: 19,
      ranged: { range: 340, cd: 4.4, warn: 0, windup: .35, radius: 0, fx: "fx_fireball", arrow: 380 } },
    // 菁英：血量為原作的 10 倍。外觀使用客戶端圖檔 (custom-assets/sprites/tha)。
    { id: "tha_odium", sprite: "tha_odium", name: "Thanatos Odium", level: 129, hp: 402000, speed: 118, damage: 170, exp: 2400, radius: 34, scale: 1.15, boss: "mini" },
    { id: "tha_despero", sprite: "tha_despero", name: "Thanatos Despero", level: 129, hp: 411110, speed: 112, damage: 175, exp: 2400, radius: 34, scale: 1.15, boss: "mini" },
    { id: "tha_maero", sprite: "tha_maero", name: "Thanatos Maero", level: 129, hp: 425990, speed: 124, damage: 165, exp: 2400, radius: 30, scale: 1.15, boss: "mini" },
    { id: "tha_dolor", sprite: "tha_dolor", name: "Thanatos Dolor", level: 129, hp: 450000, speed: 108, damage: 160, exp: 2400, radius: 28, scale: 1.8, boss: "mini" },
  ],
  translations: { "zh-TW": { "Memory of Thanatos": "魔劍士 達納托斯的記憶",
    "Cima de Thanatos": "達納托斯塔頂", "Cima de la torre": "塔頂",
    "Ancient Mimic": "狂暴邪惡箱", "Blue Plasma": "藍色等離子體", "Maid Alice": "愛麗絲女僕", "Tower Elder": "邪靈魔導士",
    "Thanatos Odium": "達納托斯的憎恨", "Thanatos Despero": "達納托斯的絕望",
    "Thanatos Maero": "達納托斯的悲哀", "Thanatos Dolor": "達納托斯的苦惱" } },
  gearDrops: { thanatos_memory: [{ id: 2515, rate: 20 }] },
};
