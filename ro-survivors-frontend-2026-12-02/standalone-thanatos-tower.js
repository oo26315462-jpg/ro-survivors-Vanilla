// 第 3 章：達納托斯塔頂 (thana_boss)，Lv 90–95。
export const THANATOS_ID = "thana_boss";
export const THANATOS_NAME = "Cima de Thanatos";

export const THANATOS_STAGE = {
  map: THANATOS_ID, bgm: THANATOS_ID, runLength: 600, jobCap: 100, jobExp: 4, mobExp: 4.2,
  // 出生點在中央環形平台南側（north-up GAT 座標）。
  start: [126, 150],
  // 測試版：不出小怪、怪群、菁英，只出下面列出的頭目。
  bossOnly: true,
  waves: [{ from: 0, to: 600, pool: [], perSecond: 0, maxAlive: 0 }],
  // 正式版預計每 3 分鐘一隻（t: 180、360、540）。測試期間 MVP 開場 10 秒就出現。
  bosses: [{ t: 10, id: "thanatos_memory" }],
  // MVP 出場後的限時（秒）：10 + 590 = 整場 10 分鐘。
  mvpTime: 590,
};
