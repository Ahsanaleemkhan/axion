import { fetchGraphQL } from "@/lib/graphql";

// ── GraphQL Query ──
const COMPLIANCE_QUERY = `
  query GetComplianceSection {
    compliances(first: 1) {
      nodes {
        complianceSection {
          sectionBgColor
          columns {
            heading
            headingColor
            headingFontSize
            image {
              node {
                sourceUrl
                altText
              }
            }
            description
            descriptionColor
            descriptionFontSize
            buttonLabel
            buttonUrl
            buttonBgColor
            buttonTextColor
            buttonFontSize
            buttonRadius
            buttonHoverBgColor
            highlightsTitle
            highlightsTitleColor
            highlightsTitleFontSize
            highlights {
              text
            }
            highlightsTextColor
            highlightsTextFontSize
            highlightsIconColor
          }
          cardBgColor
          cardBorderColor
          cardBorderRadius
        }
      }
    }
  }
`;

// ── TypeScript Interfaces ──
export interface ComplianceHighlight {
    text: string;
}

export interface ComplianceColumn {
    heading: string;
    headingColor: string;
    headingFontSize: number;
    image: { node: { sourceUrl: string; altText: string } } | null;
    description: string;
    descriptionColor: string;
    descriptionFontSize: number;
    buttonLabel: string;
    buttonUrl: string;
    buttonBgColor: string;
    buttonTextColor: string;
    buttonFontSize: number;
    buttonRadius: number;
    buttonHoverBgColor: string;
    highlightsTitle: string;
    highlightsTitleColor: string;
    highlightsTitleFontSize: number;
    highlights: ComplianceHighlight[];
    highlightsTextColor: string;
    highlightsTextFontSize: number;
    highlightsIconColor: string;
}

export interface ComplianceData {
    sectionBgColor: string;
    columns: ComplianceColumn[];
    cardBgColor: string;
    cardBorderColor: string;
    cardBorderRadius: number;
}

// ── Default values ──
const DEFAULT_COLUMN_1: ComplianceColumn = {
    heading: "Sustainability & Compliance",
    headingColor: "#ffffff",
    headingFontSize: 30,
    image: null,
    description:
        "Axion Critical Power Solutions prioritizes environmental responsibility and regulatory compliance across the full lifecycle of every battery system. From recycling programs to safe handling and operational guidance, our solutions support sustainable, reliable, and responsible power system operations.",
    descriptionColor: "#cbd5e1",
    descriptionFontSize: 13,
    buttonLabel: "LEARN MORE",
    buttonUrl: "/sustainability",
    buttonBgColor: "#0EA5E9",
    buttonTextColor: "#ffffff",
    buttonFontSize: 11,
    buttonRadius: 50,
    buttonHoverBgColor: "#38BDF8",
    highlightsTitle: "Key Highlights:",
    highlightsTitleColor: "#ffffff",
    highlightsTitleFontSize: 15,
    highlights: [
        { text: "Environmentally responsible recycling programs" },
        { text: "Compliance with applicable environmental regulations" },
        { text: "Responsible sourcing of battery products" },
        { text: "Safe handling and installation guidance" },
    ],
    highlightsTextColor: "#cbd5e1",
    highlightsTextFontSize: 13,
    highlightsIconColor: "#0EA5E9",
};

const DEFAULT_COLUMN_2: ComplianceColumn = {
    heading: "Quality, Safety & Compliance",
    headingColor: "#ffffff",
    headingFontSize: 30,
    image: null,
    description:
        "Axion Critical Power Solutions prioritizes quality, safety, and compliance across all battery solutions. We partner with trusted manufacturers and follow recognized industry standards to ensure reliable, safe, and long-lasting mission-critical power systems.",
    descriptionColor: "#cbd5e1",
    descriptionFontSize: 13,
    buttonLabel: "LEARN MORE",
    buttonUrl: "/quality",
    buttonBgColor: "#0EA5E9",
    buttonTextColor: "#ffffff",
    buttonFontSize: 11,
    buttonRadius: 50,
    buttonHoverBgColor: "#38BDF8",
    highlightsTitle: "Key Highlights:",
    highlightsTitleColor: "#ffffff",
    highlightsTitleFontSize: 15,
    highlights: [
        { text: "Adherence to industry standards and best practices" },
        { text: "Manufacturer quality assurance and verification" },
        { text: "Safe handling, installation, and maintenance guidance" },
        { text: "Environmental responsibility throughout the battery lifecycle" },
    ],
    highlightsTextColor: "#cbd5e1",
    highlightsTextFontSize: 13,
    highlightsIconColor: "#0EA5E9",
};

export const COMPLIANCE_DEFAULTS: ComplianceData = {
    sectionBgColor: "#0a0a14",
    columns: [DEFAULT_COLUMN_1, DEFAULT_COLUMN_2],
    cardBgColor: "#111827",
    cardBorderColor: "rgba(255, 255, 255, 0.06)",
    cardBorderRadius: 14,
};

// ── Merge helper ──
function mergeColumn(
    col: Partial<ComplianceColumn>,
    def: ComplianceColumn
): ComplianceColumn {
    return {
        ...def,
        ...col,
        highlights: col.highlights?.length ? col.highlights : def.highlights,
        image: col.image || def.image,
    };
}

function mergeWithDefaults(data: Partial<ComplianceData>): ComplianceData {
    const merged = { ...COMPLIANCE_DEFAULTS, ...data };
    if (data.columns?.length) {
        merged.columns = data.columns.map((col, i) =>
            mergeColumn(col, i === 0 ? DEFAULT_COLUMN_1 : DEFAULT_COLUMN_2)
        );
    }
    return merged;
}

// ── Data Fetcher ──
export async function getComplianceData(): Promise<ComplianceData> {
    try {
        const data = await fetchGraphQL<{
            compliances: {
                nodes: { complianceSection: Partial<ComplianceData> }[];
            };
        }>(COMPLIANCE_QUERY);

        const node = data.compliances?.nodes?.[0];
        if (!node?.complianceSection) return COMPLIANCE_DEFAULTS;

        return mergeWithDefaults(node.complianceSection);
    } catch (error) {
        console.error("Failed to fetch compliance data:", error);
        return COMPLIANCE_DEFAULTS;
    }
}
