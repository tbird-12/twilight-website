import { specialties, services } from "./services";

export interface NavigationLinkItem {
  name: string;
  slug: string;
  desc: string;
  href?: string;
}

export interface NavigationNestedItem extends NavigationLinkItem {
  hasNested: true;
  children: NavigationMenuItem[];
  childLabel: string;
  childHrefBase: string;
}

export type NavigationMenuItem = NavigationLinkItem | NavigationNestedItem;

export function isNavigationNestedItem(item: NavigationMenuItem): item is NavigationNestedItem {
  return "hasNested" in item && item.hasNested === true;
}

export function getNavigationItemHref(
  item: Pick<NavigationLinkItem, "slug" | "href">,
  baseHref: string,
): string {
  if (item.href) {
    return item.href;
  }

  if (item.slug.startsWith("/")) {
    return item.slug;
  }

  return `${baseHref}/${item.slug}`;
}

const clinicalStaffServiceSlugs = [
  "therapy",
  "medication-management",
  "psychological-evaluations",
] as const;

const clinicalStaffServiceChildren: NavigationLinkItem[] =
  clinicalStaffServiceSlugs.map((slug) => {
    const service = services.find((item) => item.slug === slug);

    if (!service) {
      throw new Error(`Missing clinical staff service navigation data for: ${slug}`);
    }

    return {
      ...service,
      href: `/about/clinicians/clinicians-lex-ky/#${slug}`,
      desc:
        slug === "therapy"
          ? "Find individual, couples, and child therapy clinicians"
          : service.desc,
    };
  });

const staffMenuChildren: NavigationLinkItem[] = [
  { name: "Samantha Rodarte", slug: "samantha-rodarte" },
  { name: "Ashley Perkins", slug: "ashley-perkins" },
].map((item) => ({
  ...item,
  desc: "Staff profile",
}));

export const aboutMenuItems: NavigationMenuItem[] = [
  {
    name: "Clinical Staff",
    slug: "clinical-staff",
    desc: "Browse clinicians by service",
    hasNested: true,
    children: clinicalStaffServiceChildren,
    childLabel: "Clinicians by Service",
    childHrefBase: "/about/clinicians/clinicians-lex-ky/",
  },
  {
    name: "Admin Staff",
    slug: "admin-staff",
    desc: "Meet our admin team",
    hasNested: true,
    children: staffMenuChildren,
    childLabel: "Our Staff",
    childHrefBase: "/about/staff",
  },
  {
    name: "About Us",
    slug: "twilight-psychology",
    href: "/about/twilight-psychology/",
    desc: "Learn about our mission and values",
  },
  {
    name: "Locations & Service Area",
    slug: "service-area",
    desc: "In-person in Lexington, KY — telehealth across Kentucky+",
  },
  {
    name: "Locations",
    slug: "locations",
    desc: "Find our office locations and hours",
  },
  {
    name: "Careers",
    slug: "careers",
    desc: "Join our team - current job openings",
  },
];

export const clientResourcesMenuItems: NavigationLinkItem[] = [
  { name: "Fees", slug: "fees", desc: "Pricing and payment options" },
  {
    name: "Masking Inventory",
    slug: "masking-inventory",
    desc: "Free self-reflection tool",
  },
  { name: "Concern Catalog", slug: "/catalog", desc: "Areas of Expertise" },
  {
    name: "Waitlist Times",
    slug: "waitlist-times",
    desc: "New Clients Appointments",
  },
  {
    name: "Insurances Accepted",
    slug: "insurances-accepted",
    desc: "Billing Insurance and Networks",
  },
  { name: "New Client", slug: "new-client", desc: "Getting started guide" },
  { name: "Blog", slug: "/blog", desc: "Latest updates" },
];

const therapyMenuChildren: NavigationLinkItem[] = [
  {
    name: "Therapy Overview",
    slug: "/services/therapy",
    desc: "Start with the therapy hub",
  },
  {
    name: "Child & Teen Therapy",
    slug: "child-and-teen-therapy",
    desc: "Neuro-affirming therapy for ages 3–18",
  },
  {
    name: "Cognitive Behavioral Therapy",
    slug: "cognitive-behavioral-therapy",
    desc: "Neuro-affirming CBT for children and adults",
  },
  {
    name: "Therapy Clinicians",
    slug: "clinicians",
    desc: "Compare fit and availability",
  },
  {
    name: "Couples Counseling",
    slug: "couples-counseling",
    desc: "Adult relationship therapy — immediate self-pay openings",
  },
  {
    name: "Group Therapy",
    slug: "group-therapy",
    desc: "Adult skills group and teen D&D social skills group",
  },
  {
    name: "Therapy After Evaluation",
    slug: "after-evaluation",
    desc: "Connected next-step care",
  },
];

function buildServicesMenuItems(items: NavigationLinkItem[]): NavigationMenuItem[] {
  return items.map((item) => {
    if (item.slug === "therapy") {
      return {
        ...item,
        hasNested: true,
        children: therapyMenuChildren,
        childLabel: "Therapy Pages",
        childHrefBase: "/services/therapy",
      };
    }
    if (item.slug === "group-therapy") {
      return { ...item, slug: "/services/therapy/group-therapy" };
    }
    return item;
  });
}

export const servicesMenuItems: NavigationMenuItem[] = buildServicesMenuItems(services.slice(0, 4));
export const specialtiesMenuItems: NavigationLinkItem[] = [
  ...specialties.slice(0, 4),
  {
    name: "Documentation Evaluations",
    slug: "documentation-evaluations",
    desc: "Adoption, guardianship, ESA, and benefits documentation",
  },
];
export const allServicesMenuItems: NavigationMenuItem[] = buildServicesMenuItems(services);
export const allSpecialtiesMenuItems: NavigationLinkItem[] = specialtiesMenuItems;
