// Contact Information
export const PHONE_NUMBER = "+18596875843";
export const PHONE_NUMBER_FORMATTED = "(859) 687-5843";

export const FAX_NUMBER = "+15023243210";
export const FAX_NUMBER_FORMATTED = "(502) 324-3210";

export const EMAIL_ADDRESS = "office@twilightpsychology.com";

export const MAIN_OFFICE_STREET_ADDRESS = "503 Darby Creek Rd., Suite B";
export const MAIN_OFFICE_STREET_ADDRESS_SCHEMA = "503 Darby Creek Rd, Suite B";
export const MAIN_OFFICE_CITY_STATE_ZIP = "Lexington, KY 40509";
export const MAIN_OFFICE_ADDRESS_SINGLE_LINE = `${MAIN_OFFICE_STREET_ADDRESS}, ${MAIN_OFFICE_CITY_STATE_ZIP}`;
export const MAIN_OFFICE_MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Twilight+Psychology,+PLLC,+503+Darby+Creek+Rd+Suite+B,+Lexington,+KY+40509&query_place_id=ChIJ53_RNl9FQogRJnkI960-tnA";

export const SIGN_IN_LINK = "https://twilightpsychology.clientsecure.me/sign-in";

export const WIDGET_LINK = "https://twilightpsychology.clientsecure.me/contact-widget";
export const REFERRAL_LINK = "/documents/Referral_Twilight.pdf";

// Resume upload — Google Apps Script Web App URL for careers page
export const RESUME_UPLOAD_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyUBsQ8iNHEmGyIJy06g8xgNe71BLBaQbmHHFVKiemu0uSv4UVJW5u1_0DdTYRANXah/exec";

// Self-pay scheduling benchmarks — update here when wait times change; consume
// these constants wherever copy references turnaround or waitlist duration.
export const SELF_PAY_REPORT_TURNAROUND_DAYS = 7;
export const SELF_PAY_WAITLIST_WEEKS = 3;

// Self-pay payment tracks
// — Pay-in-full track: full payment due at least SELF_PAY_PAY_IN_FULL_ADVANCE_HOURS before the
//   appointment. Reports are targeted within SELF_PAY_REPORT_TURNAROUND_DAYS with no expedite fees.
// — Payment plan track: 2–SELF_PAY_PAYMENT_PLAN_MAX_PAYMENTS payments spaced
//   SELF_PAY_PAYMENT_PLAN_INTERVAL_WEEKS weeks apart. Each payment is paired with a session
//   (intake, testing, feedback). The report is delivered at the final appointment — the
//   SELF_PAY_REPORT_TURNAROUND_DAYS target does NOT apply to this track.
export const SELF_PAY_PAY_IN_FULL_ADVANCE_HOURS = 24;
export const SELF_PAY_PAYMENT_PLAN_MAX_PAYMENTS = 3;
export const SELF_PAY_PAYMENT_PLAN_INTERVAL_WEEKS = 2;

// Documentation requests outside the evaluation report
// — Testing clients: documentation related to their evaluation (e.g. accommodation letters) is
//   typically included at no additional charge.
// — All other services (therapy, medication management): up to DOCUMENTATION_MAX_TURNAROUND_DAYS
//   to complete; may incur a fee.
// — Medicaid does NOT cover documentation outside the psychological evaluation itself, so this
//   fee applies to all payers for non-evaluation documentation.
export const DOCUMENTATION_MAX_TURNAROUND_DAYS = 15;

// Specialty-specific waitlists — track independently from SELF_PAY_WAITLIST_WEEKS
// because specialty evaluations have different demand and staffing pipelines.
export const PDA_WAITLIST_MONTHS = 2;
