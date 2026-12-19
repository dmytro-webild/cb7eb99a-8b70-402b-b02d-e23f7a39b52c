import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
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

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="NART AUTO"
          modelPose={{}}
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
          model="MULTI-CAR FLEET"
          introDelay={2.6}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/front-view-black-sedan-sport-car-bridge_114579-4068.jpg"
          productImageAlt="Young couple talking to a sales person in a car showroom"
        />
      </div>

      <div id="inventory" data-webild-section="VehicleInventoryShowcase" data-webild-section-id="VehicleInventoryShowcase-1" data-section="inventory">
        <VehicleInventoryShowcase
          label="DEALER FLEET"
          title="INVENTORY"
          subtitle="Explore our curated multi-brand inventory of hand-selected luxury sedans, exotic supercars, high-performance SUVs, and grand tourers. Ready for immediate delivery nationwide."
        />
      </div>

      <div id="editions" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="editions">
        <AboutBigTypeStack
          title="DEALERSHIP"
          lines={[
            "multi-car",
            "curated",
            "luxury",
            "showroom"
          ]}
          items={[
            {
              title: "Multi-Brand Luxury Fleet",
              description: "Explore an exceptional inventory of top luxury and exotic brands including BMW, Mercedes-Benz, Porsche, Range Rover, Bentley, and Aston Martin."
            },
            {
              title: "White-Glove Concierge Sales",
              description: "Comprehensive multi-point inspections, nationwide enclosed transport, competitive financing, and bespoke vehicle sourcing for discerning buyers."
            }
          ]}
          model={{
            rx: -27,
            ry: 396
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/medium-shot-two-women-looking-clipboard_23-2148266131.jpg"
          productImageAlt="Sales team reviewing vehicle inventory specs"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="metrics" data-scene>
        <MetricsMechanicalHeart
          titleMuted="FLEET"
          title="EXCELLENCE"
          items={[
            {
              label: "Multi-Brand Selection",
              value: "Premium luxury sedans, sports cars, and SUVs in stock for immediate delivery."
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
              quote: "NART Auto Sales had an incredible selection of multi-brand luxury vehicles. I found my dream Porsche GT Coupe and the purchase was effortless.",
              name: "Jonathan Miller",
              role: "Supercar Enthusiast"
            },
            {
              quote: "Buying remotely from their multi-car showroom was seamless. Delivered right to my driveway in enclosed transport.",
              name: "Tyler Foster",
              role: "Verified Buyer"
            },
            {
              quote: "The multi-point inspection and transparent pricing make NART the premier dealership for exotic and executive cars.",
              name: "Grace Shaw",
              role: "Collector"
            },
            {
              quote: "Phenomenal customer experience. Their showroom inventory has the finest specs across top luxury brands.",
              name: "Jacob Fletcher",
              role: "Luxury Car Owner"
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
              question: "What car brands do you offer in your inventory?",
              answer: "We curate a multi-brand selection of premier vehicles including BMW, Mercedes-AMG, Porsche, Land Rover, Audi, Bentley, and Aston Martin."
            },
            {
              question: "Do you offer vehicle financing and trade-ins?",
              answer: "Yes, we work with top-tier lenders to provide flexible financing options and offer competitive trade-in valuations for your vehicle."
            },
            {
              question: "Can you source a specific vehicle model or specification?",
              answer: "Our concierge team specializes in sourcing rare, limited-edition, and custom-spec luxury automobiles nationwide."
            },
            {
              question: "Do you provide nationwide delivery?",
              answer: "Yes, we arrange enclosed, fully insured door-to-door vehicle transport anywhere across the United States."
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
          messageLabel="Vehicle & Inventory Inquiry"
          submitText="Send Inquiry"
          successText="Thank you. Our luxury advisor will contact you shortly."
          sendingText="Sending..."
          errorText="Unable to send. Please try again."
        />
      </div>
    </>
  );
}
