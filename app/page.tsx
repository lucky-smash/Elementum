import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import FeaturePage from "@/app/components/FeaturePage";
import ServicePage from "@/app/components/ServicePage";
import Testimonial from "@/app/components/Testimonial";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <Hero />
      <FeaturePage />
      <ServicePage />
      <Testimonial />
      <Footer />
    </main>
  );
}
