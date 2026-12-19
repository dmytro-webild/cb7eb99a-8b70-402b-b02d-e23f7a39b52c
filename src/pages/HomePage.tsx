import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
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
              name: "Supercars & Exotics"
            },
            {
              name: "Executive Sedans"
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
          productImageSrc="photo://luxury car showroom filled with high end sports cars and sedans"
          productImageAlt="Modern luxury car dealership showroom with premium sports cars and sedans"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="DEALER FLEET"
          title="INVENTORY"
          items={[
            {
              title: "BMW Executive Sedan",
              type: "Executive Sedan",
              value: "In Stock • TwinPower Turbo"
            },
            {
              title: "Mercedes-AMG GT Coupe",
              type: "Performance Coupe",
              value: "In Stock • V8 Biturbo"
            },
            {
              title: "Porsche GT3 Coupe",
              type: "Track Supercar",
              value: "In Stock • Flat-6 Engine"
            },
            {
              title: "Range Rover SV",
              type: "Luxury SUV",
              value: "In Stock • V8 Supercharged"
            },
            {
              title: "Audi RS Sportback",
              type: "Sport Performance",
              value: "In Stock • Twin-Turbo V8"
            },
            {
              title: "Bentley Continental GT",
              type: "Grand Tourer",
              value: "In Stock • W12 Edition"
            },
            {
              title: "Aston Martin DB GT",
              type: "Super GT",
              value: "In Stock • Twin-Turbo V8"
            },
            {
              title: "Porsche Cayenne Turbo",
              type: "Performance SUV",
              value: "In Stock • V8 Hybrid"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="image"
          productImageSrc="photo://multiple luxury sports cars lined up inside a clean modern showroom"
          productImageAlt="Multiple luxury cars lined up inside a clean modern dealership"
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
          productImageSrc="photo://wide angle view of luxury car dealership showroom floor"
          productImageAlt="Inside a premier multi-car luxury dealership showroom"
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
          model={[
            {
              ry: 342,
              rx: -36,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            },
            {
              ry: 360,
              rx: -54,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            }
          ]}
          media="image"
          productImageSrc="photo://rows of high end luxury sports cars parked in a dealership showroom"
          productImageAlt="Rows of luxury multi-brand cars inside modern showroom"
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
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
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
          model={{
            rx: -15,
            ry: 370,
            radius: 10,
            scale: 0.8,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Contact Us"
          model={{
            rx: -15,
            ry: 380,
            radius: 6,
            scale: 0.77
          }}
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
