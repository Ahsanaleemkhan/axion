import { fetchGraphQL } from "@/lib/graphql";

// ── GraphQL Query — fetches first hero post from "heros" CPT ──
const HERO_QUERY = `
  query GetHeroSection {
    heros(first: 1) {
      nodes {
        heroSection {
          backgroundImage {
            node {
              sourceUrl
              altText
              mediaDetails {
                width
                height
              }
            }
          }
          backgroundImageMobile {
            node {
              sourceUrl
              altText
            }
          }
          overlayColor
          overlayOpacity
          headingText
          headingColor
          headingFontSize
          headingFontSizeMobile
          subheadingText
          subheadingColor
          subheadingFontSize
          subheadingFontSizeMobile
          sectionMinHeight
          contentAlignment
          contentMaxWidth
          ctaPrimary {
            label
            url
            openInNewTab
            icon {
              node {
                sourceUrl
                altText
              }
            }
            gradientStartColor
            gradientEndColor
            gradientDirection
            textColor
            fontSize
            borderRadius
            hoverGradientStart
            hoverGradientEnd
          }
          ctaSecondary {
            label
            url
            openInNewTab
            backgroundColor
            textColor
            fontSize
            borderColor
            borderRadius
            hoverBackgroundColor
            hoverTextColor
          }
        }
      }
    }
  }
`;

// ── TypeScript Interfaces ──
export interface HeroImageNode {
  sourceUrl: string;
  altText: string;
  mediaDetails?: {
    width: number;
    height: number;
  };
}

export interface HeroCTAPrimary {
  label: string;
  url: string;
  openInNewTab: boolean;
  icon?: { node: { sourceUrl: string; altText: string } } | null;
  gradientStartColor: string;
  gradientEndColor: string;
  gradientDirection: string;
  textColor: string;
  fontSize: number;
  borderRadius: number;
  hoverGradientStart: string;
  hoverGradientEnd: string;
}

export interface HeroCTASecondary {
  label: string;
  url: string;
  openInNewTab: boolean;
  backgroundColor: string;
  textColor: string;
  fontSize: number;
  borderColor: string;
  borderRadius: number;
  hoverBackgroundColor: string;
  hoverTextColor: string;
}

export interface HeroData {
  backgroundImage: { node: HeroImageNode } | null;
  backgroundImageMobile?: { node: HeroImageNode } | null;
  overlayColor: string;
  overlayOpacity: number;
  headingText: string;
  headingColor: string;
  headingFontSize: number;
  headingFontSizeMobile: number;
  subheadingText: string;
  subheadingColor: string;
  subheadingFontSize: number;
  subheadingFontSizeMobile: number;
  sectionMinHeight: number;
  contentAlignment: string;
  contentMaxWidth: number;
  ctaPrimary: HeroCTAPrimary;
  ctaSecondary: HeroCTASecondary;
}

// Helper: extract first value from array or string
function firstValue(
  val: string[] | string | undefined,
  fallback: string
): string {
  if (Array.isArray(val)) return val[0] || fallback;
  return val || fallback;
}

// ── Data Fetcher ──
export async function getHeroData(): Promise<HeroData | null> {
  try {
    const data = await fetchGraphQL<{
      heros: { nodes: { heroSection: HeroData }[] };
    }>(HERO_QUERY);

    const firstNode = data.heros.nodes[0];
    if (!firstNode) return null;

    const hero = firstNode.heroSection;

    // Normalize array fields to strings (WPGraphQL select fields return arrays)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    hero.contentAlignment = firstValue(hero.contentAlignment as any, "center");
    if (hero.ctaPrimary) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      hero.ctaPrimary.gradientDirection = firstValue(hero.ctaPrimary.gradientDirection as any, "to right");
    }

    return hero;
  } catch (error) {
    console.error("Failed to fetch hero data:", error);
    return null;
  }
}
