import type { RiceWalletResponse } from "./semi_api";

export interface RiceDisplay {
  balance: number;
  frozen: number;
}

/**
 * 把 GET /rice/balance 的响应转成首页稻米行展示数据。
 * 未启用、未绑定或响应异常时返回 null，整行隐藏。
 */
export function toRiceDisplay(res: RiceWalletResponse | null | undefined): RiceDisplay | null {
  if (!res || res.enabled !== true || res.linked !== true) return null;

  const balance =
    typeof res.balance === "number" && Number.isFinite(res.balance) ? res.balance : 0;
  const frozen =
    typeof res.frozen === "number" && Number.isFinite(res.frozen) ? res.frozen : 0;

  return { balance, frozen };
}

/** 冻结文案；frozen <= 0 时返回 null，不显示。 */
export function formatRiceFrozen(frozen: number, label: string): string | null {
  return frozen > 0 ? `${label} ${frozen}` : null;
}
