import CareersSection from "../components/home/CareersSection";
// import ConsultationSection from "../components/home/ConsultationSection";
import DashboardPreviewSection from "../components/home/DashboardPreviewSection";
import FaqSection from "../components/home/FaqSection";
import FooterSection from "../components/home/FooterSection";
import HeroSection from "../components/home/HeroSection";
// import HighlightsSection from "../components/home/HighlightsSection";
import KeyFeaturesSection from "../components/home/KeyFeaturesSection";
import PricingSection from "../components/home/PricingSection";
import ServicesSection from "../components/home/ServicesSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";
// import WorkflowSection from "../components/home/WorkflowSection";
import useAuth from "../hooks/useAuth";

export default function Home() {
  const { isAuthenticated, user } = useAuth();
  const workspacePath = isAuthenticated
    ? user?.role === "admin"
      ? "/admin"
      : "/dashboard"
    : "/register";

  return (
    <main>
      <HeroSection workspacePath={workspacePath} />
      {/* <HighlightsSection /> */}
      <ServicesSection workspacePath={workspacePath} />
      <DashboardPreviewSection workspacePath={workspacePath} />
      <CareersSection />
      <KeyFeaturesSection />
      <PricingSection user={user} />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FaqSection />
      {/* <WorkflowSection /> */}
      {/* <ConsultationSection workspacePath={workspacePath} /> */}
      <FooterSection />
    </main>
  );
}
