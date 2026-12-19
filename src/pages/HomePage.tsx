import MirrorStage from "@/components/showcase/MirrorStage";
import VehicleInventoryShowcase from "@/components/sections/inventory/VehicleInventoryShowcase";
import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";
import MetricsMechanicalHeart from "@/components/sections/metrics/MetricsMechanicalHeart";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderRingProgress />

      <div id="hero" data-webild-section="MirrorStage" data-webild-section-id="MirrorStage-1" data-section="hero">
        <MirrorStage
          title="NART AUTO"
          modelSrc="https://storage.googleapis.com/webild/default/templates/sports-car-brand/911.glb"
          colorLabel="SELECTION"
          items={[
            {
              name: "Executive Sedans"
            },
            {
              name: "Supercars & Exotics"
            },
            {
              name: "Luxury SUVs"
            },
            {
              name: "Grand Tourers"
            }
          ]}
          modelLabel="DEALERSHIP"
          modelText="MULTI-CAR FLEET"
          glow="#ffffff"
        />
      </div>

      <div id="inventory" data-webild-section="VehicleInventoryShowcase" data-webild-section-id="VehicleInventoryShowcase-1" data-section="inventory">
        <VehicleInventoryShowcase
          label="DEALER FLEET"
          title="FLEET LINEUP & SOURCING"
          subtitle="NART Auto procures, manages, and delivers custom luxury dealer fleets on demand. We do not publish static inventory—every vehicle is acquired and tailored to your exact specification."
        />
      </div>

      <div id="editions" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="editions">
        <AboutBigTypeStack
          title="DEALERSHIP"
          lines={[
            "multi-car",
            "fleet",
            "procurement",
            "showroom"
          ]}
          items={[
            {
              title: "On-Demand Fleet Procurement",
              description: "Custom procurement of premier executive fleets and luxury vehicles across top automotive brands including BMW, Mercedes-Benz, Porsche, Range Rover, Bentley, and Aston Martin."
            },
            {
              title: "White-Glove Concierge Fleet Service",
              description: "Comprehensive multi-point inspections, nationwide enclosed transport, competitive fleet financing, and bespoke vehicle sourcing for discerning clients."
            }
          ]}
          model={{
            rx: -27,
            ry: 396
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/medium-shot-two-women-looking-clipboard_23-2148266131.jpg"
          productImageAlt="Sales team reviewing fleet procurement specs"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="metrics" data-scene>
        <MetricsMechanicalHeart
          titleMuted="FLEET"
          title="EXCELLENCE"
          items={[
            {
              label: "Bespoke Fleet Selection",
              value: "Executive sedans, exotic supercars, and luxury SUVs procured on demand."
            },
            {
              label: "Nationwide Transport",
              value: "Enclosed and fully insured vehicle transport right to your door."
            }
          ]}
          counterFrom={80}
          counterTo={500}
          counterSuffix="+"
          tone="dark"
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/headlight-lamp-car_1339-3043.jpg"
          productImageAlt="Headlight lamp car"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "NART Auto sourced our executive fleet with incredible efficiency. Their multi-brand dealer network delivered the exact specs we required.",
              name: "Jonathan Miller",
              role: "Corporate Fleet Director"
            },
            {
              quote: "Ordering our custom luxury SUV fleet was completely seamless. Delivered right to our venue in enclosed transport.",
              name: "Tyler Foster",
              role: "Verified Client"
            },
            {
              quote: "The multi-point inspection and transparent fleet pricing make NART the premier dealership for bespoke executive car procurement.",
              name: "Grace Shaw",
              role: "Private Collector"
            },
            {
              quote: "Phenomenal concierge service. Their team located two limited-production GT specs that no local dealer could find.",
              name: "Jacob Fletcher",
              role: "Enthusiast & Collector"
            }
          ]}
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="DEALERSHIP FAQ"
          items={[
            {
              question: "Do you maintain a public inventory of vehicles in stock?",
              answer: "No, we operate on an on-demand fleet procurement model. Instead of publishing static inventory, we source, inspect, and deliver custom vehicle configurations tailored specifically to your order."
            },
            {
              question: "What car brands can you procure for luxury fleets?",
              answer: "We curate and source multi-brand executive and exotic fleets from premier manufacturers including BMW, Mercedes-AMG, Porsche, Land Rover, Audi, Bentley, and Aston Martin."
            },
            {
              question: "Do you offer vehicle financing and trade-ins for fleet purchases?",
              answer: "Yes, we work with top-tier financial institutions to provide flexible commercial leasing, competitive financing options, and valuation for trade-in vehicles."
            },
            {
              question: "How does nationwide delivery work?",
              answer: "We arrange enclosed, fully insured door-to-door transport for every vehicle in your fleet anywhere across the United States."
            }
          ]}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Contact Us"
          media="image"
          details={[
            {
              label: "Showroom",
              value: "9500 Wilshire Blvd, Beverly Hills"
            },
            {
              label: "Email",
              value: "hello@example.com",
              href: "#contact"
            },
            {
              label: "Phone",
              value: "+1 (310) 492-5888",
              href: "tel:+13104925888"
            },
            {
              label: "Hours",
              value: "Mon - Sat: 9:00 AM - 7:00 PM"
            }
          ]}
          nameLabel="Full Name"
          emailLabel="Email Address"
          messageLabel="Dealer Fleet & Sourcing Inquiry"
          submitText="Send Inquiry"
          successText="Thank you. Our luxury fleet advisor will contact you shortly."
          sendingText="Sending..."
          errorText="Unable to send. Please try again."
        />
      </div>
    </>
  );
}
