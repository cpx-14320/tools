import { text } from "./theme";

/** 收支統計與帳戶餘額的差異，在手動輸入與解析草稿共用同一段提示。 */
export function UnassignedAccountHint() {
  return (
    <p className={`${text.muted} leading-relaxed`}>
      未指定帳戶時仍計入收支，但不影響帳戶餘額；可至「設定 › 收支分類」指定預設帳戶
    </p>
  );
}
