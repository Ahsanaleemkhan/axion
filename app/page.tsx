import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ComplianceSection from "@/components/ComplianceSection";
import { getHeroData } from "@/lib/queries/hero";
import { getAboutData } from "@/lib/queries/about";
import { getComplianceData } from "@/lib/queries/compliance";

export default async function HomePage() {
  const [heroData, aboutData, complianceData] = await Promise.all([
    getHeroData(),
    getAboutData(),
    getComplianceData(),
  ]);

  return (
    <main>
      {heroData ? (
        <HeroSection data={heroData} />
      ) : (
        <section
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(135deg, #0a0a2e 0%, #0d1b3e 50%, #0a1628 100%)",
            color: "#fff",
            flexDirection: "column",
            gap: "1rem",
            textAlign: "center",
            padding: "2rem",
          }}
        >
          <h1 style={{ fontSize: "2.5rem", fontWeight: 700 }}>
            Axion Critical Power Solutions
          </h1>
          <p style={{ color: "#aaa", maxWidth: "600px", lineHeight: 1.7 }}>
            Hero section data not available. Please fill in the Hero Section
            fields in your WordPress Admin panel, then refresh this page.
          </p>
        </section>
      )}
      <AboutSection data={aboutData} />
      <ComplianceSection data={complianceData} />
    </main>
  );
}
