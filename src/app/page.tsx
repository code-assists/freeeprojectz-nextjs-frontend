import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { SearchSection } from "@/components/home/SearchSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { TrendingProjects } from "@/components/home/TrendingProjects";
import { PopularDomains } from "@/components/home/PopularDomains";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { StatsSection } from "@/components/home/StatsSection";
import { FeaturedSlider } from "@/components/home/FeaturedSlider";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";
import { getProjects } from "@/lib/api/projects";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";
import type { ProjectListItem } from "@/lib/types/project";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Download Final Year Projects with Source Code`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
};

export default async function HomePage() {
  // Fetch trending projects server-side with ISR
  let projects: ProjectListItem[] = [];
  try {
    const res = await getProjects({ limit: 6 });
    projects = res.data;
  } catch {
    // Render page without projects if API unavailable
  }

  return (
    <>
      {/* 1. Hero — Split layout with carousel */}
      <HeroSection />

      {/* 2. Search — Universal search bar */}
      <SearchSection />

      {/* 3. Categories — Technology pill buttons */}
      <CategoriesSection />

      {/* 4. Trending — 6 project cards */}
      <TrendingProjects projects={projects} />

      {/* 5. Popular Domains — Domain icon cards */}
      <PopularDomains />

      {/* 6. Why Choose Us — Trust cards */}
      <WhyChooseUs />

      {/* 7. Stats — Animated counters */}
      <StatsSection />

      {/* 8. Featured Slider — Netflix-style carousel */}
      <FeaturedSlider />

      {/* 9. Testimonials — Social proof */}
      <Testimonials />

      {/* 10. FAQ — Accordion */}
      <FAQSection />

      {/* 11. CTA — Final call-to-action */}
      <CTASection />
    </>
  );
}
