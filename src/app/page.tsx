"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TextAbout from '@/components/sections/about/TextAbout';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Briefcase, Palette, Star, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="sharp"
      contentWidth="small"
      sizing="large"
      background="none"
      cardStyle="glass-depth"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Vonderful"
          navItems={[
            { name: "Work", id: "work" },
            { name: "Services", id: "services" },
            { name: "Team", id: "team" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Crafting Digital Experiences That Inspire"
          description="At Vonderful, we transform your vision into stunning visual stories. Branding, design, and digital solutions that captivate."
          tag="Design Studio"
          tagIcon={Palette}
          buttons={[
            { text: "View Our Work", href: "work" },
            { text: "Start a Project", href: "contact" }
          ]}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666798688-acnzegjl.jpg",
              imageAlt: "Design studio workspace"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666800081-bdcs451d.jpg",
              imageAlt: "Portfolio project showcase"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666801393-5oxu068n.jpg",
              imageAlt: "Creative collaboration"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666802431-3w9mid7p.jpg",
              imageAlt: "Studio environment"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666803446-1mx6dddq.jpg",
              imageAlt: "Design process"
            }
          ]}
        />
      </div>

      <div id="work" data-section="work">
        <ProductCardTwo
          title="Featured Work"
          description="Explore our latest projects and successful client collaborations"
          tag="Portfolio"
          tagIcon={Star}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "1",
              brand: "Vonderful",
              name: "TechStart Brand Identity",
              price: "Complete Rebrand",
              rating: 5,
              reviewCount: "12 months",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666804810-ch0r7bpq.jpg",
              imageAlt: "TechStart branding project"
            },
            {
              id: "2",
              brand: "Vonderful",
              name: "E-Commerce Platform Design",
              price: "Web Experience",
              rating: 5,
              reviewCount: "8 months",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666805985-9q56ms48.jpg",
              imageAlt: "E-commerce website design"
            },
            {
              id: "3",
              brand: "Vonderful",
              name: "Marketing Campaign Suite",
              price: "Visual Storytelling",
              rating: 5,
              reviewCount: "6 months",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666807101-dg09jedp.jpg",
              imageAlt: "Campaign design materials"
            }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <TextAbout
          title="We deliver creative solutions that blend strategy, design, and innovation to elevate your brand."
          buttons={[
            { text: "Learn More", href: "contact" }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardOne
          title="Meet the Team"
          description="Talented creatives passionate about bringing ideas to life"
          tag="Our Creatives"
          tagIcon={Users}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="four-items-2x2-equal-grid"
          members={[
            {
              id: "1",
              name: "Alex Chen",
              role: "Creative Director",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666808204-3x6ukzdj.jpg",
              imageAlt: "Alex Chen"
            },
            {
              id: "2",
              name: "Sarah Williams",
              role: "Brand Strategist",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666809340-8aq0r1jk.jpg",
              imageAlt: "Sarah Williams"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "UX/UI Designer",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666810443-aadi9qpn.jpg",
              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",
              name: "Marcus Johnson",
              role: "Art Director",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666811679-175tdwoi.jpg",
              imageAlt: "Marcus Johnson"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Client Success Stories"
          description="Hear from brands we've helped transform"
          tag="Testimonials"
          tagIcon={Award}
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Jessica Park",
              role: "CEO",
              testimonial: "Vonderful completely transformed our brand. Their attention to detail and creative vision exceeded every expectation. Highly recommended!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666813064-yuzcl2cc.jpg",
              imageAlt: "Jessica Park"
            },
            {
              id: "2",
              name: "David Martinez",
              role: "Founder",
              testimonial: "The team at Vonderful understood our vision immediately and delivered results that resonated with our audience. Outstanding work!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666814056-pubty06g.jpg",
              imageAlt: "David Martinez"
            },
            {
              id: "3",
              name: "Lisa Thompson",
              role: "Marketing Director",
              testimonial: "Working with Vonderful was a game-changer. Their strategic approach combined with creative excellence produced remarkable results.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666815010-g6jkk6ik.jpg",
              imageAlt: "Lisa Thompson"
            },
            {
              id: "4",
              name: "James Wilson",
              role: "Product Manager",
              testimonial: "Professional, creative, and results-driven. Vonderful is exactly what we needed to elevate our digital presence.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666816061-52vgvyrq.jpg",
              imageAlt: "James Wilson"
            },
            {
              id: "5",
              name: "Rachel Foster",
              role: "CMO",
              testimonial: "The design quality and professionalism demonstrated by the Vonderful team set a new standard for our industry.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666817079-s8y30wax.jpg",
              imageAlt: "Rachel Foster"
            },
            {
              id: "6",
              name: "Michael Chen",
              role: "Business Owner",
              testimonial: "Exceptional creativity paired with strategic thinking. Vonderful delivered a complete rebrand that truly captured our essence.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666818225-6zw0kecl.jpg",
              imageAlt: "Michael Chen"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Leading Brands"
          description="We partner with innovative companies across industries"
          tag="Our Clients"
          tagIcon={Briefcase}
          textboxLayout="default"
          showCard={true}
          speed={50}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666819196-wvmqym8i.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666820228-wweh42pz.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666821069-yu537gsv.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666822398-2cnrk85f.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666823550-s1bwzr1j.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666824681-q4siva6j.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764666825823-ivuhjndi.jpg"
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about working with Vonderful"
          textPosition="left"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What services does Vonderful offer?",
              content: "We specialize in brand identity design, web design and development, UX/UI design, marketing campaigns, and digital strategy consulting. Our team handles everything from concept to execution."
            },
            {
              id: "2",
              title: "How long does a typical project take?",
              content: "Project timelines vary based on scope and complexity. Most branding projects take 2-3 months, while web design can range from 1-4 months. We provide detailed timelines during the discovery phase."
            },
            {
              id: "3",
              title: "What is your design process?",
              content: "Our process includes discovery and strategy, concept development, design and iteration, client feedback rounds, and final delivery. We maintain transparent communication throughout every stage."
            },
            {
              id: "4",
              title: "Do you work with startups and small businesses?",
              content: "Absolutely! We work with businesses of all sizes. We understand startup challenges and offer flexible packages tailored to your budget and goals."
            },
            {
              id: "5",
              title: "Can you help with rebranding?",
              content: "Yes, rebranding is one of our specialties. We help establish new visual identities, messaging strategies, and complete brand overhauls that resonate with your target audience."
            },
            {
              id: "6",
              title: "What is your revision policy?",
              content: "Our packages include a set number of revision rounds. We work collaboratively until you're satisfied with the final result. Additional revisions are available at standard rates."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Let's Create Something Amazing"
          description="Ready to start your next project? Get in touch with our team and let's discuss how we can bring your vision to life."
          buttonText="Send Message"
          inputs={[
            {
              name: "fullName",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "your@email.com",
              required: true
            },
            {
              name: "company",
              type: "text",
              placeholder: "Your Company",
              required: false
            },
            {
              name: "projectType",
              type: "text",
              placeholder: "Type of Project",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your project vision...",
            rows: 6,
            required: true
          }}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Vonderful"
          copyrightText="© 2025 Vonderful Design Studio. All rights reserved."
          columns={[
            {
              title: "Services",
              items: [
                { label: "Branding", href: "services" },
                { label: "Web Design", href: "services" },
                { label: "UI/UX Design", href: "services" },
                { label: "Marketing", href: "services" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Team", href: "team" },
                { label: "Portfolio", href: "work" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Connect",
              items: [
                { label: "Email", href: "mailto:hello@vonderful.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Twitter", href: "https://twitter.com" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}