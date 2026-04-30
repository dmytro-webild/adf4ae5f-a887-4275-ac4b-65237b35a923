"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Activity, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="circleGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Architecture",
          id: "architecture",
        },
        {
          name: "Protocols",
          id: "protocols",
        },
        {
          name: "The Pantheon",
          id: "pantheon",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="AgentFlow"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="Agent-First Production Protocols"
      description="Orchestrate your entire production via autonomous Agent Swarms, quantum reasoning, and centralized data synchronization."
      kpis={[
        {
          value: "99.9%",
          label: "Execution Integrity",
        },
        {
          value: "10x",
          label: "Production Efficiency",
        },
        {
          value: "24/7",
          label: "Agent Orchestration",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Deploy Protocols",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/businessman-working-futuristic-office_23-2151003753.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cyber-security-experts-working-with-tech-devices-neon-lights_23-2151645652.jpg",
          alt: "Cyber security experts working with tech devices and neon lights",
        },
        {
          src: "http://img.b2bpic.net/free-photo/scene-with-business-person-working-futuristic-office-job_23-2151003698.jpg",
          alt: "Scene with business person working futuristic office job",
        },
        {
          src: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169845.jpg",
          alt: "Representation of user experience and interface design",
        },
        {
          src: "http://img.b2bpic.net/free-photo/desktop-pc-wooden-desk-showcases-infographics-client-reach-data_482257-126353.jpg",
          alt: "Desktop PC on the wooden desk showcases infographics and client reach data",
        },
        {
          src: "http://img.b2bpic.net/free-photo/hand-touching-screen-rpa-concept_23-2149311915.jpg",
          alt: "Hand touching screen rpa concept",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Self-Evolving Protocols",
        },
        {
          type: "text",
          text: "Quantum Reasoning",
        },
        {
          type: "text",
          text: "Omni-Channel Sync",
        },
        {
          type: "text",
          text: "Autonomous Orchestration",
        },
        {
          type: "text",
          text: "Continuous Mirroring",
        },
      ]}
    />
  </div>

  <div id="architecture" data-section="architecture">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "The Single-Threading Engine",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/call-center-agents-track-shipments-office-using-ai-chatbot-help_482257-126758.jpg",
        },
      ]}
    />
  </div>

  <div id="protocols" data-section="protocols">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Self-Evolve Engine",
          description: "Continuous data mirroring through 'The Pantheon'.",
          tag: "EVOLUTION",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-cyclist-design_183364-118217.jpg",
        },
        {
          id: "f2",
          title: "Omni-Channel API",
          description: "Unified connectivity across all major messaging protocols.",
          tag: "CONNECTIVITY",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-dark-earth-space_23-2151051392.jpg",
        },
        {
          id: "f3",
          title: "CRM Sync",
          description: "Real-time orchestration across Notion, Drive, and Click-up.",
          tag: "OPERATIONS",
          imageSrc: "http://img.b2bpic.net/free-photo/data-center-computer-scientist-wheelchair-using-ai-node-tree-software_482257-126137.jpg",
        },
      ]}
      title="Core Protocol Framework"
      description="Standardized SOP checklists and automated debugging cycles."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          icon: Zap,
          title: "Latency",
          value: "12ms",
        },
        {
          id: "m2",
          icon: Activity,
          title: "Agent Sync",
          value: "99.8%",
        },
        {
          id: "m3",
          icon: Shield,
          title: "Integrity Score",
          value: "A+",
        },
      ]}
      title="Protocol Performance"
      description="Quantifying output quality and systemic adaptation speed."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alex V.",
          imageSrc: "http://img.b2bpic.net/free-photo/manager-coming-check-progress-done-by-programmer-creating-ai_482257-124438.jpg",
        },
        {
          id: "t2",
          name: "Maria K.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-portrait-beautiful-woman_23-2148317338.jpg",
        },
        {
          id: "t3",
          name: "James L.",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-eastern-office-employee-working-with-monthly-revenue-balance_482257-123861.jpg",
        },
        {
          id: "t4",
          name: "Sarah P.",
          imageSrc: "http://img.b2bpic.net/free-photo/user-member-system-usability-identity-password-concept_53876-134064.jpg",
        },
        {
          id: "t5",
          name: "Kevin T.",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-with-digital-tablet_1098-17595.jpg",
        },
      ]}
      cardTitle="Protocol Feedback"
      cardTag="SUCCESS STORIES"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Is the system secure?",
          content: "The system utilizes advanced integrity factor protocols.",
        },
        {
          id: "q2",
          title: "How does memory persist?",
          content: "Via the proprietary MemPalace system.",
        },
        {
          id: "q3",
          title: "Can I integrate custom APIs?",
          content: "Yes, through our Omni-Channels engine.",
        },
      ]}
      title="Protocol FAQs"
      description="Common questions regarding Agent deployment and orchestration."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Protocol Insights"
      description="Weekly deep-dives into autonomous production workflows."
      blogs={[
        {
          id: "b1",
          category: "AI",
          title: "Future of Swarms",
          excerpt: "The rise of agent-first protocols.",
          imageSrc: "http://img.b2bpic.net/free-photo/automation-production-system-operation-precess-concept_53876-138637.jpg",
          authorName: "Alex Hoang",
          authorAvatar: "http://img.b2bpic.net/free-photo/female-system-admin-doing-maintenance-ai-brain-pc-systems_482257-126154.jpg",
          date: "Oct 2023",
        },
        {
          id: "b2",
          category: "Tech",
          title: "Data Mirroring",
          excerpt: "The Pantheon approach.",
          imageSrc: "http://img.b2bpic.net/free-photo/geometric-bokeh_1017-3221.jpg",
          authorName: "Alex Hoang",
          authorAvatar: "http://img.b2bpic.net/free-photo/happy-hacker-making-victory-gesture_482257-78448.jpg",
          date: "Nov 2023",
        },
        {
          id: "b3",
          category: "Ops",
          title: "Daily QA Protocols",
          excerpt: "Ensuring integrity at scale.",
          imageSrc: "http://img.b2bpic.net/free-vector/technology-background_23-2148126580.jpg",
          authorName: "Alex Hoang",
          authorAvatar: "http://img.b2bpic.net/free-photo/smiling-redhead-man-with-laptop-looking-camera-cafe_1163-5162.jpg",
          date: "Dec 2023",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Start Your Deployment"
      description="Ready to integrate agent swarms into your production?"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/empty-office_53876-13819.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="AgentFlow Protocols"
      columns={[
        {
          title: "Platform",
          items: [
            {
              label: "Architecture",
              href: "#architecture",
            },
            {
              label: "Protocols",
              href: "#protocols",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
