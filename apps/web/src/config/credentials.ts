/**
 * Credentials block — every item has an on/off flag (brief §9).
 * D16: no partner programs at launch, so every flag stays false except the
 * company registration, which is a verifiable fact (CIN).
 * Wording must stay literal: never "certified" or "partner" unless actually enrolled.
 */
export type Credential = {
  id: string;
  label: string;
  detail: string;
  enabled: boolean;
};

export const CREDENTIALS: Credential[] = [
  {
    id: "registration",
    label: "Registered company",
    detail: "IDEANEST X PRIVATE LIMITED · CIN U62011TN2026PTC191093",
    enabled: true,
  },
  {
    id: "dpiit",
    label: "DPIIT Startup India recognition",
    detail: "Add recognition number once received.",
    enabled: false,
  },
  {
    id: "udyam",
    label: "Udyam MSME registration",
    detail: "Add Udyam number once received.",
    enabled: false,
  },
  {
    id: "ms-partner",
    label: "Microsoft AI Cloud Partner Program",
    detail: "Show the real tier only, once joined.",
    enabled: false,
  },
  { id: "clutch", label: "Clutch rating", detail: "Enable once reviews exist.", enabled: false },
  {
    id: "goodfirms",
    label: "GoodFirms rating",
    detail: "Enable once reviews exist.",
    enabled: false,
  },
];
