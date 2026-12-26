// 第 3 章：達納托斯塔頂 (thana_boss)，Lv 90–95。
export const THANATOS_ID = "thana_boss";
export const THANATOS_NAME = "Cima de Thanatos";

export const THANATOS_STAGE = {
  map: THANATOS_ID, bgm: THANATOS_ID, runLength: 600, jobCap: 100, jobExp: 4, mobExp: 4.2,
  // 出生點在中央環形平台南側（north-up GAT 座標）。
  start: [126, 150],
  waves: [
    { from: 0, to: 90, pool: ["tha_alice", "tha_elder"], perSecond: 1.5, maxAlive: 66 },
    { from: 90, to: 180, pool: ["tha_alice", "tha_elder", "tha_mimic"], perSecond: 2.2, maxAlive: 104 },
    { from: 180, to: 360, pool: ["tha_alice", "tha_elder", "tha_mimic", "tha_plasma"], perSecond: 3, maxAlive: 150 },
    { from: 360, to: 600, pool: ["tha_mimic", "tha_plasma", "tha_alice", "tha_elder"], perSecond: 4, maxAlive: 205 },
  ],
  // 3:00、6:00 各出兩隻菁英，7:00 MVP。
  bosses: [
    { t: 180, id: "tha_odium" }, { t: 180, id: "tha_despero" },
    { t: 360, id: "tha_maero" }, { t: 360, id: "tha_dolor" },
    { t: 420, id: "thanatos_memory" },
  ],
  // MVP 出場後的限時（秒）：420 + 180 = 整場 10 分鐘。
  mvpTime: 180,
};
