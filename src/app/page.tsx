"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextAbout from '@/components/sections/about/TextAbout';
import { Clock, Percent, ShieldCheck, Star, Wrench } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="gradient-radial"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Elite Installations"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      title="Professional Gutter & Patio Installations"
      description="Transform your home's exterior with high-quality, durable installations built to last. Experienced craftsmanship for your peace of mind."
      buttons={[
        {
          text: "Get a Free Quote",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/electrician-is-mounting-electric-sockets-white-wall-indoors_169016-17798.jpg"
      imageAlt="Professional patio and gutter installation"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-experienced-carpenter-his-younger-employee_329181-15602.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/team-architects-building-site_23-2147702471.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/worker-applies-glue-trowel-builder-laying-ceramic-floor-concrete-floor-using-tile-levelers-trowels-tile-mortar-floor-repair-selective-focus_166373-2133.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-man-looking-his-laptop_23-2148384547.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-entrepreneur-talking-smartphone-explaining-financial-strategy-remote-collegue-while-standing-front-office-budilngs-coworkers-having-disagreement-outdoor-concept_482257-28657.jpg",
          alt: "Client 5",
        },
      ]}
      avatarText="Trusted by over 500+ local homeowners"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Licensed & Insured",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Top-Rated Service",
          icon: Star,
        },
        {
          type: "text-icon",
          text: "High-Quality Materials",
          icon: Wrench,
        },
        {
          type: "text-icon",
          text: "Fast Turnaround",
          icon: Clock,
        },
        {
          type: "text-icon",
          text: "Competitive Pricing",
          icon: Percent,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Quality Craftsmanship You Can Trust"
      description="With years of experience in the industry, we pride ourselves on delivering top-tier gutter systems and stunning patio designs that elevate your living space. Our team is dedicated to precision, durability, and complete customer satisfaction, ensuring every project meets the highest standards of professional excellence."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Our Specialized Services"
      description="Precision installations designed for durability and aesthetic appeal."
      accordionItems={[
        {
          id: "f1",
          title: "Seamless Gutters",
          content: "Prevent water damage with our custom-fit, high-performance gutter systems.",
        },
        {
          id: "f2",
          title: "Patio Installation",
          content: "Create your perfect outdoor oasis with our custom patio design and build services.",
        },
        {
          id: "f3",
          title: "Maintenance Services",
          content: "Professional cleaning and repair services to keep your installations working perfectly.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/photo-wood-texture-pattern_58702-13101.jpg"
      imageAlt="Gutter installation service"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-experienced-carpenter-his-younger-employee_329181-15602.jpg",
        },
        {
          id: "2",
          name: "Michael B.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/team-architects-building-site_23-2147702471.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/worker-applies-glue-trowel-builder-laying-ceramic-floor-concrete-floor-using-tile-levelers-trowels-tile-mortar-floor-repair-selective-focus_166373-2133.jpg",
        },
        {
          id: "4",
          name: "David K.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-man-looking-his-laptop_23-2148384547.jpg",
        },
        {
          id: "5",
          name: "Amanda P.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-entrepreneur-talking-smartphone-explaining-financial-strategy-remote-collegue-while-standing-front-office-budilngs-coworkers-having-disagreement-outdoor-concept_482257-28657.jpg",
        },
      ]}
      title="What Our Clients Say"
      description="Trusted by hundreds of homeowners for excellence."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to get started? Contact us today for a free consultation and quote on your next project."
      buttons={[
        {
          text: "Contact Us Now",
          href: "mailto:hello@eliteinstalls.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Elite Installations"
      copyrightText="© 2025 | Elite Installations"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
