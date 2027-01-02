import { describe, it, expect } from "vitest";
import { providers } from "../../src/data/staff";

describe("staff provider data", () => {
  it("exports a non-empty providers array", () => {
    expect(providers.length).toBeGreaterThan(0);
  });

  it("every provider has required fields", () => {
    for (const p of providers) {
      expect(p.name).toBeTruthy();
      expect(p.slug).toBeTruthy();
      expect(p.credential).toBeTruthy();
      expect(p.name_with_education).toBeTruthy();
      expect(p.services_offered.length).toBeGreaterThan(0);
      expect(p.states_served.length).toBeGreaterThan(0);
      expect(p.ins.length).toBeGreaterThan(0);
    }
  });

  it("every provider has the new matcher fields", () => {
    for (const p of providers) {
      expect(p.service_categories.length).toBeGreaterThan(0);
      expect(p.age_groups.length).toBeGreaterThan(0);
      expect(p.availability_note).toBeTruthy();
      expect(["open", "waitlist", "closed"]).toContain(p.availability_status);
      expect(p.contact_url).toMatch(/^https?:\/\//);
    }
  });

  it("provider slugs are unique", () => {
    const slugs = providers.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("provider slugs are URL-safe kebab-case", () => {
    for (const p of providers) {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("all providers include Kentucky in states_served", () => {
    for (const p of providers) {
      expect(p.states_served).toContain("Kentucky");
    }
  });

  it("Cornett has PsyPact interstate authority", () => {
    const cornett = providers.find((p) => p.slug === "heather-cornett");
    expect(cornett).toBeDefined();
    const hasPsypact = cornett!.states_served.some((s) => /psypact/i.test(s));
    expect(hasPsypact).toBe(true);
  });


  it("Glaser has immediate openings for medication management", () => {
    const glaser = providers.find((p) => p.slug === "sher-glaser");

    expect(glaser).toBeDefined();
    expect(glaser!.wait_times.medication_management).toBe("Immediate openings");
    expect(glaser!.availability_note).toBe("Immediate openings");
    expect(glaser!.availability_status).toBe("open");
    expect(glaser!.out_of_pocket_rates.medication_followup).toBe("$150");
    expect(glaser!.ins).toEqual([
      "Traditional Medicaid",
      "Aetna",
      "Anthem",
      "Cigna",
      "Medicare",
    ]);
  });

  it("Verkamp provides virtual medication management in Kentucky", () => {
    const verkamp = providers.find((p) => p.slug === "charlette-verkamp");

    expect(verkamp).toBeDefined();
    expect(verkamp!.states_served).toEqual(["Kentucky"]);
    expect(verkamp!.services_offered).toContain("Virtual Medication Management");
    expect(verkamp!.wait_times.medication_management).toBe("Immediate openings");
    expect(verkamp!.availability_note).toBe("Immediate openings");
    expect(verkamp!.availability_status).toBe("open");
    expect(verkamp!.age_groups).toContain("Child (3–11)");
  });

  it("Morgan offers older teen and adult neuro-affirming therapy", () => {
    const morgan = providers.find((p) => p.slug === "danielle-morgan");

    expect(morgan).toBeDefined();
    expect(morgan!.services_offered).toContain("Older Teen Individual Therapy (15+)");
    expect(morgan!.services_offered).toContain("Adult Individual Therapy");
    expect(morgan!.services_offered).toContain("Couples Counseling (self-pay)");
    expect(morgan!.availability_note).toBe(
      "Therapy: 3 weeks · Couples: Immediate openings (self-pay)",
    );
    expect(morgan!.wait_times.therapy).toBe("3 weeks");
    expect(morgan!.wait_times.couples).toBe("Immediate openings (self-pay)");
    expect(morgan!.age_groups).toContain("Teen (12–17)");
    expect(morgan!.age_groups).toContain("Older Adult (65+)");
  });

  it("Haney offers immediate child and teen therapy openings", () => {
    const haney = providers.find((p) => p.slug === "ashley-haney");

    expect(haney).toBeDefined();
    expect(haney!.credential).toBe("CSW");
    expect(haney!.service_categories).toEqual(["Therapy"]);
    expect(haney!.services_offered).toContain("Child & Teen Individual Therapy");
    expect(haney!.services_offered).toContain("Family Therapy");
    expect(haney!.wait_times.therapy).toBe("Immediate openings");
    expect(haney!.availability_note).toBe("Immediate openings");
    expect(haney!.availability_status).toBe("open");
    expect(haney!.age_groups).toEqual(["Child (3–11)", "Teen (12–17)", "Adult (18–64)"]);
    expect(haney!.ins).not.toContain("Medicare");
    expect(haney!.ins).not.toContain("UHC Community");
  });

  it("Puckett lists current therapy and self-pay testing waits", () => {
    const puckett = providers.find((p) => p.slug === "ethan-puckett");

    expect(puckett).toBeDefined();
    expect(puckett!.wait_times.therapy).toBe("8 weeks");
    expect(puckett!.wait_times.testing_out_of_pocket).toBe("3 weeks");
    expect(puckett!.availability_note).toBe(
      "Therapy: 8 weeks · Testing (self-pay): 3 weeks",
    );
  });

  it("Williams offers part-time all-age testing with four-week waits", () => {
    const williams = providers.find((p) => p.slug === "olivia-williams");
    const puckett = providers.find((p) => p.slug === "ethan-puckett");

    expect(williams).toBeDefined();
    expect(williams!.service_categories).toEqual(["Psychological Testing"]);
    expect(williams!.services_offered).toContain("Psychological Evaluations (All Ages)");
    expect(williams!.services_offered).toContain("Psychoeducational Testing (All Ages)");
    expect(williams!.wait_times).toEqual({
      testing_insurance: "4 weeks",
      testing_out_of_pocket: "4 weeks",
    });
    expect(williams!.availability_note).toBe("Testing (insurance & self-pay): 4 weeks");
    expect(williams!.availability_status).toBe("waitlist");
    expect(williams!.age_groups).toEqual([
      "Child (3–11)",
      "Teen (12–17)",
      "Adult (18–64)",
      "Older Adult (65+)",
    ]);
    expect(williams!.ins).toEqual(puckett!.ins);
  });

  it("Pennington offers psychological evaluations across all age groups", () => {
    const pennington = providers.find((p) => p.slug === "taylor-pennington");

    expect(pennington).toBeDefined();
    expect(pennington!.services_offered).toContain(
      "Psychological and Psychoeducational Testing (All Ages)",
    );
    expect(pennington!.service_categories).toEqual(["Psychological Testing"]);
    expect(pennington!.services_offered).not.toContain("Therapy (Ages 5-16)");
    expect(pennington!.wait_times.therapy).toBeUndefined();
    expect(pennington!.age_groups).toEqual([
      "Child (3–11)",
      "Teen (12–17)",
      "Adult (18–64)",
      "Older Adult (65+)",
    ]);
  });

  it("service_categories contain only valid values", () => {
    const valid = new Set(["Therapy", "Psychological Testing", "Medication Management"]);
    for (const p of providers) {
      for (const cat of p.service_categories) {
        expect(valid.has(cat)).toBe(true);
      }
    }
  });

  it("uses consistent waitlist time labels", () => {
    const waitPattern = /^(?:\d+ weeks|Immediate openings(?: \(self-pay\))?)$/;

    for (const provider of providers) {
      for (const waitTime of Object.values(provider.wait_times)) {
        expect(waitTime).toMatch(waitPattern);
      }
    }
  });

  it("lists updated wait times for Emeli, Heather, and Taylor", () => {
    const heather = providers.find((provider) => provider.slug === "heather-cornett");
    const emeli = providers.find((provider) => provider.slug === "emeli-evans");
    const taylor = providers.find((provider) => provider.slug === "taylor-pennington");

    expect(heather?.wait_times.testing_insurance).toBe("24 weeks");
    expect(emeli?.wait_times.therapy).toBe("20 weeks");
    expect(taylor?.wait_times.testing_insurance).toBe("20 weeks");
  });

  it("age_groups contain only valid values", () => {
    const valid = new Set(["Child (3–11)", "Teen (12–17)", "Adult (18–64)", "Older Adult (65+)"]);
    for (const p of providers) {
      for (const ag of p.age_groups) {
        expect(valid.has(ag)).toBe(true);
      }
    }
  });
});
