import { text } from "./theme";

/** 收支統計與帳戶餘額的差異，在手動輸入與解析草稿共用同一段提示。 */
export function UnassignedAccountHint() {
  return (
    <p className={`${text.muted} leading-relaxed`}>
      未指定帳戶的紀錄仍會計入收支，但不會改變帳戶餘額。可到「設定 › 收支分類」設定分類預設帳戶。
    </p>
  );
}
