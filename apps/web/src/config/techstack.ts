/**
 * "Technologies and Platforms We Deliver" (brief section 5). Tool icons with names, never partner badges (D13).
 * `icon` is a file in public/assets/icons/tech (real marks, fetched by the taste skill's icons.mjs).
 * ServiceNow, Dynamics 365 and Infor marks come from Wikimedia Commons; .NET MAUI and Kotlin Multiplatform
 * ship under the .NET and Kotlin marks. Never a drawn look-alike.
 * Game and 3D tools belong to the games site only.
 */
export type TechItem = { name: string; icon?: string };
export type TechGroup = { category: string; items: TechItem[] };

export const TECH_STACK: TechGroup[] = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Angular", icon: "angular" },
      { name: "Vue", icon: "vue" },
      { name: "TypeScript", icon: "typescript" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: ".NET", icon: "dotnet" },
      { name: "PHP", icon: "php" },
    ],
  },
  {
    category: "Mobile",
    items: [
      { name: "Android", icon: "android-icon" },
      { name: "Kotlin", icon: "kotlin" },
      { name: "Jetpack Compose", icon: "jetpackcompose" },
      { name: "iOS", icon: "apple" },
      { name: "Swift", icon: "swift" },
      { name: "React Native", icon: "react" },
      { name: "Flutter", icon: "flutter" },
      { name: "Ionic", icon: "ionic-icon" },
      { name: ".NET MAUI", icon: "dotnet" },
      { name: "Kotlin Multiplatform", icon: "kotlin" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: "postgres" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    category: "AI and data",
    items: [
      { name: "OpenAI", icon: "openai" },
      { name: "Anthropic Claude", icon: "anthropic" },
      { name: "LangChain", icon: "langchain" },
      { name: "Vector databases", icon: "ui-database" },
      { name: "Power BI", icon: "power-bi" },
    ],
  },
  {
    category: "Cloud and hosting",
    items: [
      { name: "AWS", icon: "aws" },
      { name: "Azure", icon: "azure" },
      { name: "Google Cloud", icon: "google-cloud" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
  {
    category: "Enterprise platforms",
    items: [
      { name: "SAP", icon: "sap" },
      { name: "Salesforce", icon: "salesforce" },
      { name: "ServiceNow", icon: "servicenow" },
      { name: "Microsoft Dynamics 365", icon: "dynamics365" },
      { name: "Infor MP2", icon: "infor" },
      { name: "Zoho", icon: "zoho" },
      { name: "Odoo", icon: "odoo" },
      { name: "HubSpot", icon: "hubspot" },
    ],
  },
  {
    category: "Commerce and payments",
    items: [
      { name: "Shopify", icon: "shopify" },
      { name: "WooCommerce", icon: "woocommerce" },
      { name: "Stripe", icon: "stripe" },
      { name: "Razorpay", icon: "razorpay" },
    ],
  },
];
