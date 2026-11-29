import { describe, expect, it } from "vitest";
import { FUTURES_CONTRACTS, TOTAL_CONTRACTS } from "./futures-contracts";

describe("Position Calculator contracts", () => {
  it("contains no Nano group or Nano contracts", () => {
    expect(Object.keys(FUTURES_CONTRACTS)).not.toContain("Nano E-mini");
    expect(Object.values(FUTURES_CONTRACTS).flat().map((contract) => contract.symbol)).not.toContain("NES");
    expect(Object.values(FUTURES_CONTRACTS).flat().map((contract) => contract.symbol)).not.toContain("NNQ");
  });

  it("keeps all 37 Mini, Micro, and other futures contracts", () => {
    expect(TOTAL_CONTRACTS).toBe(37);
    expect(FUTURES_CONTRACTS["E-mini"]).toHaveLength(4);
    expect(FUTURES_CONTRACTS["Micro E-mini"]).toHaveLength(4);
  });
});
