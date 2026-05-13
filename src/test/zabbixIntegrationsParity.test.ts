import { describe, it, expect } from "vitest";
import { ZABBIX_INTEGRATIONS } from "@/pages/itsm-center/zabbixIntegrations";

/**
 * Ensures every Zabbix integration entry has parallel PT/EN localized fields
 * and that the step arrays have the same length on both sides. This guards
 * against accidental gaps when adding new integrations in bulk.
 */
describe("ZABBIX_INTEGRATIONS PT/EN parity", () => {
  it("has unique names (no duplicate integrations)", () => {
    const names = ZABBIX_INTEGRATIONS.map((i) => i.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it.each(ZABBIX_INTEGRATIONS.map((i) => [i.name, i] as const))(
    "%s has all required PT/EN fields populated",
    (_name, item) => {
      expect(item.descPt.trim().length).toBeGreaterThan(0);
      expect(item.descEn.trim().length).toBeGreaterThan(0);
      expect(item.linuxPt.length).toBeGreaterThan(0);
      expect(item.linuxEn.length).toBeGreaterThan(0);
      expect(item.windowsPt.length).toBeGreaterThan(0);
      expect(item.windowsEn.length).toBeGreaterThan(0);
    }
  );

  it.each(ZABBIX_INTEGRATIONS.map((i) => [i.name, i] as const))(
    "%s has matching step counts between PT and EN",
    (_name, item) => {
      expect(item.linuxPt.length).toBe(item.linuxEn.length);
      expect(item.windowsPt.length).toBe(item.windowsEn.length);
    }
  );

  it.each(ZABBIX_INTEGRATIONS.map((i) => [i.name, i] as const))(
    "%s has no empty step entries",
    (_name, item) => {
      const all = [
        ...item.linuxPt,
        ...item.linuxEn,
        ...item.windowsPt,
        ...item.windowsEn,
      ];
      for (const s of all) {
        expect(s.trim().length).toBeGreaterThan(0);
      }
    }
  );
});
