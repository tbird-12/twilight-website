import { describe, expect, it } from "vitest";
import {
  clinicianProfiles,
  getClinicianPageData,
} from "../../src/data/clinicianProfiles";

describe("clinician profile data", () => {
  it("is non-empty", () => {
    expect(clinicianProfiles.length).toBeGreaterThan(0);
  });

  it("includes required page metadata for every clinician", () => {
    for (const profile of clinicianProfiles) {
      expect(profile.slug).toMatch(/^[a-z0-9-]+$/);
      expect(profile.pageTitle).toBeTruthy();
      expect(profile.pageDescription).toBeTruthy();
      expect(profile.jobTitle).toBeTruthy();
      expect(profile.badge).toBeTruthy();
      expect(profile.headingPrimary).toBeTruthy();
      expect(profile.headingAccent).toBeTruthy();
    }
  });

  it("resolves every clinician profile to a provider", () => {
    for (const profile of clinicianProfiles) {
      const pageData = getClinicianPageData(profile.slug);

      expect(pageData).toBeDefined();
      expect(pageData?.provider.slug).toBe(profile.slug);
      expect(pageData?.provider.name).toBeTruthy();
    }
  });

  it("Cornett profile reflects PsyPact nationwide coverage", () => {
    const profile = clinicianProfiles.find((p) => p.slug === "heather-cornett");
    expect(profile).toBeDefined();
    const combined = `${profile!.pageTitle} ${profile!.pageDescription}`.toLowerCase();
    expect(combined).toContain("psypact");
    expect(combined).toMatch(/40\+|40 \+|forty/);
  });

  it("provider states_served aligns with clinician profile coverage claims", () => {
    const cornett = getClinicianPageData("heather-cornett");
    expect(cornett?.provider.states_served.some((s) => /psypact/i.test(s))).toBe(true);
  });

  it("Haney profile is available for child, teen, and young adult therapy in Kentucky", () => {
    const haney = getClinicianPageData("ashley-haney");

    expect(haney).toBeDefined();
    expect(haney?.profile.badge).toBe("Clinical Social Worker");
    expect(haney?.profile.pageTitle).toContain("— KY");
    expect(haney?.profile.pageDescription.length).toBeGreaterThanOrEqual(140);
    expect(haney?.profile.pageDescription.length).toBeLessThanOrEqual(160);
    expect(haney?.provider.age_groups).toEqual(["Child (3–11)", "Teen (12–17)", "Adult (18–64)"]);
  });

  it("Williams profile covers psychological and psychoeducational testing for all ages", () => {
    const williams = getClinicianPageData("olivia-williams");

    expect(williams).toBeDefined();
    expect(williams?.profile.badge).toContain("Part-Time");
    expect(williams?.profile.pageTitle).toContain("Kentucky");
    expect(williams?.profile.pageDescription.length).toBeGreaterThanOrEqual(140);
    expect(williams?.profile.pageDescription.length).toBeLessThanOrEqual(160);
    expect(williams?.provider.wait_times.testing_insurance).toBe("4 weeks");
    expect(williams?.provider.wait_times.testing_out_of_pocket).toBe("4 weeks");
  });
});
