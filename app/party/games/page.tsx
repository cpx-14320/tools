import { GamesView } from "./games-view";

/** 遊戲大廳＋遊戲介紹（設計稿 04）。遊戲清單是靜態資料（lib/gamebundle/games.ts），
 *  不用進資料庫，所以這頁可以靜態算繪。 */
export default function GamesPage() {
  return <GamesView />;
}
