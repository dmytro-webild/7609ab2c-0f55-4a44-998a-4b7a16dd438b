"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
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
          name: "Home",          id: "hero"},
        {
          name: "About",          id: "about"},
        {
          name: "Features",          id: "features"},
        {
          name: "Testimonials",          id: "testimonials"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="Elite Installations"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient"}}
      title="Professional Gutter & Patio Installations"
      description="Transform your home's exterior with high-quality, durable installations built to last. We proudly serve homeowners across the greater metropolitan area, providing expert craftsmanship and peace of mind for every project."
      buttons={[
        {
          text: "Get a Free Quote",          href: "#contact"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/electrician-is-mounting-electric-sockets-white-wall-indoors_169016-17798.jpg"
      imageAlt="Professional patio and gutter installation"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-experienced-carpenter-his-younger-employee_329181-15602.jpg",          alt: "Client 1"},
        {
          src: "http://img.b2bpic.net/free-photo/team-architects-building-site_23-2147702471.jpg",          alt: "Client 2"},
        {
          src: "http://img.b2bpic.net/free-photo/worker-applies-glue-trowel-builder-laying-ceramic-floor-concrete-floor-using-tile-levelers-trowels-tile-mortar-floor-repair-selective-focus_166373-2133.jpg",          alt: "Client 3"},
        {
          src: "http://img.b2bpic.net/free-photo/top-view-man-looking-his-laptop_23-2148384547.jpg",          alt: "Client 4"},
        {
          src: "http://img.b2bpic.net/free-photo/portrait-entrepreneur-talking-smartphone-explaining-financial-strategy-remote-collegue-while-standing-front-office-budilngs-coworkers-having-disagreement-outdoor-concept_482257-28657.jpg",          alt: "Client 5"},
      ]}
      avatarText="Trusted by over 500+ local homeowners"
      marqueeItems={[
        {
          type: "text-icon",          text: "Licensed & Insured",          icon: ShieldCheck,
        },
        {
          type: "text-icon",          text: "Top-Rated Service",          icon: Star,
        },
        {
          type: "text-icon",          text: "High-Quality Materials",          icon: Wrench,
        },
        {
          type: "text-icon",          text: "Fast Turnaround",          icon: Clock,
        },
        {
          type: "text-icon",          text: "Competitive Pricing",          icon: Percent,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Quality Craftsmanship You Can Trust"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Our Specialized Services"
      description="Precision installations designed for durability and aesthetic appeal."
      accordionItems={[
        {
          id: "f1",          title: "Seamless Gutters",          content: "Prevent water damage with our custom-fit, high-performance gutter systems."},
        {
          id: "f2",          title: "Patio Installation",          content: "Create your perfect outdoor oasis with our custom patio design and build services."},
        {
          id: "f3",          title: "Maintenance Services",          content: "Professional cleaning and repair services to keep your installations working perfectly."},
      ]}
      buttons={[
        { text: "Get a Quote", href: "#contact" },
        { text: "Contact Our Support", href: "#contact" }
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/photo-wood-texture-pattern_58702-13101.jpg"
      imageAlt="Gutter installation service"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split-description"
      showRating={true}
      useInvertedBackground={false}
      title="What Our Clients Say"
      description="We take pride in our work. Here is what some of our happy homeowners have to say about their experience with Elite Installations."
      testimonials={[
        {
          id: "1",          name: "James R.",          handle: "@james_r_home",          testimonial: "Excellent work on my patio, the team was professional and finished ahead of schedule.",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C5nnvvJRYNqDPWFh6nXtk2gGXu/uploaded-1775687356430-oo629tqh.png"
        },
        {
          id: "2",          name: "Linda T.",          handle: "@linda_t_renovates",          testimonial: "The new seamless gutters look fantastic and have handled the heavy rain perfectly.",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C5nnvvJRYNqDPWFh6nXtk2gGXu/uploaded-1775687356431-v8647jd6.png"
        },
        {
          id: "3",          name: "Mark and Susan H.",          handle: "@mark_susan_h",          testimonial: "A truly seamless experience. Professional, tidy, and great attention to detail.",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C5nnvvJRYNqDPWFh6nXtk2gGXu/uploaded-1775687356431-4y0x37q5.png"
        },
        {
          id: "4",          name: "David L.",          handle: "@david_l_outdoors",          testimonial: "Quality craftsmanship. My new patio area is now our favorite part of the house.",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C5nnvvJRYNqDPWFh6nXtk2gGXu/uploaded-1775687356431-4a1dc7uk.png"
        },
        {
          id: "5",          name: "Karen W.",          handle: "@karen_w_curb",          testimonial: "Very pleased with the entire process. High-quality materials and friendly service.",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C5nnvvJRYNqDPWFh6nXtk2gGXu/uploaded-1775687356431-vw4mtrsw.png"
        }
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      text="Ready to get started? Contact us today for a free consultation and quote on your next project."
      buttons={[
        {
          text: "Request Your Free Estimate",          href: "mailto:hello@eliteinstalls.com"},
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
