// 隨機暱稱（加入房間時那顆骰子）。放 lib 而不是元件裡：加入頁、掃碼加入頁、之後的
// 「現場手動玩家」都要用同一組詞，分散寫會出現「有的地方有恐龍、有的地方沒有」。

const HEADS = ["快樂", "閃電", "幸運", "神秘", "無敵", "甜甜", "冷靜", "熱血", "迷糊", "穩健"];
const TAILS = ["小熊", "企鵝", "柴犬", "貓咪", "水母", "兔兔", "恐龍", "海豹", "刺蝟", "鯨魚"];

/** 亂數來源可注入，測試才驗得了「同一個種子給同一個名字」。 */
export function randomNickname(random: () => number = Math.random): string {
  const head = HEADS[Math.floor(random() * HEADS.length)];
  const tail = TAILS[Math.floor(random() * TAILS.length)];
  return `${head}${tail}`;
}

/** 這組詞能生出幾種名字——測試用來確認詞庫沒有被改空。 */
export const NICKNAME_COMBINATIONS = HEADS.length * TAILS.length;
