import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import CarSaleHistory from "@/components/sections/history/CarSaleHistory";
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
          model="LUXURY CAR SALES"
          media="none"
        />
      </div>

      <div id="history" data-webild-section="CarSaleHistory" data-webild-section-id="CarSaleHistory-1" data-section="history">
        <CarSaleHistory />
      </div>

      <div id="editions" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="editions">
        <AboutBigTypeStack
          title="SALES & ACQUISITION"
          lines={[
            "luxury",
            "car",
            "sales",
            "showroom"
          ]}
          items={[
            {
              title: "Concierge Luxury Car Sales",
              description: "Seamless sales and custom acquisition of premier executive motorcars and exotics across top automotive brands including Porsche, Mercedes-AMG, BMW, Range Rover, Bentley, and Ferrari."
            },
            {
              title: "White-Glove Delivery & Provenance",
              description: "Comprehensive 150-point inspections, documented sales history ledgers, nationwide enclosed transport, and competitive luxury auto financing."
            }
          ]}
          model={{
            rx: -27,
            ry: 396
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/medium-shot-two-women-looking-clipboard_23-2148266131.jpg"
          productImageAlt="Sales team reviewing vehicle provenance and sales history"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="metrics" data-scene>
        <MetricsMechanicalHeart
          titleMuted="SALES"
          title="EXCELLENCE"
          items={[
            {
              label: "Bespoke Car Selection",
              value: "Executive sedans, exotic supercars, and luxury SUVs sourced and sold."
            },
            {
              label: "Nationwide Delivery",
              value: "Enclosed and fully insured vehicle transport right to your door."
            }
          ]}
          counterFrom={80}
          counterTo={500}
          counterSuffix="+"
          tone="dark"
          media="3d"
          modelSrc="https://storage.googleapis.com/webild/default/models/supercar/model.a5a995cd30bf.glb"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "NART Auto handled the purchase of our Porsche GT3 RS with incredible precision. Full sale history transparency and white-glove delivery.",
              name: "Jonathan Miller",
              role: "Private Collector"
            },
            {
              quote: "Acquiring our luxury SUV through NART was completely seamless. The vehicle arrived in pristine condition via enclosed transport.",
              name: "Tyler Foster",
              role: "Verified Client"
            },
            {
              quote: "The 150-point inspection and transparent sale pricing make NART the premier dealership for luxury vehicle procurement.",
              name: "Grace Shaw",
              role: "Private Collector"
            },
            {
              quote: "Phenomenal concierge service. Their team located a rare GT spec with full documented provenance.",
              name: "Jacob Fletcher",
              role: "Enthusiast & Collector"
            }
          ]}
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="SALES FAQ"
          items={[
            {
              question: "How can I view your car sale history and sold records?",
              answer: "Our Car Sale History section showcases recently sold vehicles with verified provenance, specifications, and delivery locations. Contact our concierge to inquire about similar upcoming models."
            },
            {
              question: "What car brands do you specialize in selling?",
              answer: "We curate and sell premier motorcars from leading brands including Porsche, Mercedes-AMG, BMW M, Land Rover, Ferrari, Audi RS, Bentley, and Aston Martin."
            },
            {
              question: "Do you offer vehicle financing and trade-ins?",
              answer: "Yes, we partner with top financial institutions to provide competitive financing, tailored leasing, and trade-in valuations for your existing luxury vehicle."
            },
            {
              question: "How does nationwide delivery work?",
              answer: "We arrange enclosed, fully insured door-to-door transport for every vehicle sold, delivering directly to your home or office anywhere across the United States."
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
              label: "Address",
              value: "14545 Friar St, suite 215, Van Nuys CA 91411"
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
          messageLabel="Car Sale & History Inquiry"
          submitText="Send Inquiry"
          successText="Thank you. Our luxury auto advisor will contact you shortly."
          sendingText="Sending..."
          errorText="Unable to send. Please try again."
        />
      </div>
    </>
  );
}
