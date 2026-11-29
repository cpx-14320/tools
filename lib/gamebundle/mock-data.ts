// 範例題庫。**這一份只剩題庫**：房間、玩家、隊伍、分數、投影全部改成讀真的房間狀態
// （components/gamebundle/room-store.tsx），所以那些假名單（小妍、阿哲、客服隊…）
// 已經整批刪掉了——「玩家列表有九個人但房間其實是空的」這種對不起來的畫面不會再出現。
//
// 留著題庫是刻意的：題目內容跟「多人連線對不對」無關，而且題庫雲端保存要等階段 E。
// 現場要自己的題目時，題庫編輯頁（/party/banks）可以改。
//
// 階段 A 保留可操作的試玩邏輯，但介面要清楚標示「本機試玩」（規劃書 19）。

import type { Question, QuestionBank } from "./types";

/** 設計稿上出現過的那幾題，順序照稿：答題頁是富士山、投影是玉山、結果頁是長頸鹿。 */
export const DEMO_QUESTIONS: Question[] = [
  {
    id: "q001",
    type: "single",
    prompt: "下列哪個國家以富士山聞名？",
    options: [
      { id: "a", text: "日本" },
      { id: "b", text: "韓國" },
      { id: "c", text: "泰國" },
      { id: "d", text: "越南" },
    ],
    correctOptionIds: ["a"],
    explanation: "富士山是日本的最高峰，也是日本的象徵之一。",
    durationSeconds: 20,
    points: 1000,
    tags: ["地理"],
  },
  {
    id: "q002",
    type: "single",
    prompt: "台灣最高的山是哪一座？",
    options: [
      { id: "a", text: "玉山" },
      { id: "b", text: "雪山" },
      { id: "c", text: "阿里山" },
      { id: "d", text: "合歡山" },
    ],
    correctOptionIds: ["a"],
    explanation: "玉山主峰海拔 3,952 公尺，是台灣最高峰。",
    durationSeconds: 20,
    points: 1000,
    tags: ["台灣", "地理"],
  },
  {
    id: "q003",
    type: "single",
    prompt: "世界上脖子最長的動物是？",
    options: [
      { id: "a", text: "長頸鹿" },
      { id: "b", text: "駱駝" },
      { id: "c", text: "鴕鳥" },
      { id: "d", text: "天鵝" },
    ],
    correctOptionIds: ["a"],
    explanation: "長頸鹿的脖子可以長到 2 公尺以上。",
    durationSeconds: 20,
    points: 1000,
    tags: ["動物"],
  },
];

/** 題庫編輯頁（設計稿 05）用的範例題庫。 */
export const DEMO_BANKS: QuestionBank[] = [
  {
    id: "bank-warmup",
    name: "聚餐暖場題庫",
    description: "開場前先玩幾題，炒熱氣氛用。",
    category: "聚餐趣味",
    visibility: "private",
    schemaVersion: 1,
    questions: [
      {
        id: "w001",
        type: "single",
        prompt: "聚餐最適合玩哪種遊戲？",
        options: [
          { id: "a", text: "桌遊" },
          { id: "b", text: "唱歌" },
          { id: "c", text: "團體問答" },
          { id: "d", text: "猜拳" },
        ],
        correctOptionIds: ["c"],
        durationSeconds: 20,
        points: 1000,
      },
      {
        id: "w002",
        type: "single",
        prompt: "大家覺得聚餐最重要的是？",
        options: [
          { id: "a", text: "餐點好吃" },
          { id: "b", text: "氣氛熱鬧" },
          { id: "c", text: "交通方便" },
          { id: "d", text: "價格便宜" },
        ],
        correctOptionIds: ["b"],
        durationSeconds: 20,
        points: 1000,
      },
      {
        id: "w003",
        type: "single",
        prompt: "聚餐時你最期待的環節是？",
        options: [
          { id: "a", text: "抽獎" },
          { id: "b", text: "致詞" },
          { id: "c", text: "拍合照" },
          { id: "d", text: "散場" },
        ],
        correctOptionIds: ["a"],
        durationSeconds: 20,
        points: 1000,
      },
    ],
  },
  {
    id: "bank-taiwan",
    name: "台灣知識大考驗",
    description: "地理、歷史、小吃都有。",
    category: "台灣知識",
    visibility: "private",
    schemaVersion: 1,
    questions: DEMO_QUESTIONS,
  },
];
