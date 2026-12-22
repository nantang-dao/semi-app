import { describe, expect, it } from "vitest";
import { formatRiceFrozen, toRiceDisplay } from "../utils/rice";

describe("rice balance row", () => {
  it("已启用且已绑定时显示余额与冻结", () => {
    const display = toRiceDisplay({ enabled: true, linked: true, balance: 888, frozen: 50 });

    expect(display).toEqual({ balance: 888, frozen: 50 });
    expect(formatRiceFrozen(display!.frozen, "冻结")).toBe("冻结 50");
  });

  it("冻结为 0 时仍显示余额，但不显示冻结文案", () => {
    const display = toRiceDisplay({ enabled: true, linked: true, balance: 120, frozen: 0 });

    expect(display).toEqual({ balance: 120, frozen: 0 });
    expect(formatRiceFrozen(display!.frozen, "冻结")).toBeNull();
  });

  it("未绑定用户整行隐藏", () => {
    expect(toRiceDisplay({ enabled: true, linked: false, balance: 999, frozen: 10 })).toBeNull();
  });

  it("桥未配置或上游不可用时整行隐藏", () => {
    expect(toRiceDisplay({ enabled: false, linked: false })).toBeNull();
    expect(toRiceDisplay({ enabled: false, linked: false, unavailable: true })).toBeNull();
  });

  it("空响应或缺失数值时安全处理", () => {
    expect(toRiceDisplay(null)).toBeNull();
    expect(toRiceDisplay(undefined)).toBeNull();
    expect(toRiceDisplay({ enabled: true, linked: true })).toEqual({ balance: 0, frozen: 0 });
  });
});
