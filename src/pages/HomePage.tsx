import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";
import MetricsMechanicalHeart from "@/components/sections/metrics/MetricsMechanicalHeart";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/supercar/model.a5a995cd30bf.glb"
        scale={3.7}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="GT 911"
          modelPose={{}}
          colorLabel="Finish"
          items={[
            {
              name: "Nero Daytona"
            }
          ]}
          modelLabel="Series"
          model="GT-600"
          introDelay={2.6}
          media="model"
          productImageAlt="Interior dashboard of a luxury performance sport car"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="Models"
          title="V-GT"
          items={[
            {
              title: "Engine",
              type: "Powertrain",
              value: "V8 Twin-T"
            },
            {
              title: "Horsepower",
              type: "Performance",
              value: "720 HP"
            },
            {
              title: "Top Speed",
              type: "Performance",
              value: "212 MPH"
            },
            {
              title: "0-60 MPH",
              type: "Performance",
              value: "2.8 sec"
            },
            {
              title: "Gearbox",
              type: "Drivetrain",
              value: "8-Spd Dual"
            },
            {
              title: "Interior",
              type: "Cabin",
              value: "Full Nappa"
            },
            {
              title: "Wheels",
              type: "Exterior",
              value: "21in Alloy"
            },
            {
              title: "Braking",
              type: "Chassis",
              value: "Carbon"
            },
            {
              title: "Exhaust",
              type: "Powertrain",
              value: "Titanium"
            },
            {
              title: "Suspension",
              type: "Chassis",
              value: "Adaptive"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/silver-luxury-sedan-parked-port_114579-5199.jpg"
          productImageAlt="A silver luxury sedan parked in the port."
        />
      </div>

      <div id="editions" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="editions">
        <AboutBigTypeStack
          title="LUXURY"
          lines={[
            "pure",
            "luxury",
            "driving",
            "proven"
          ]}
          items={[
            {
              title: "Concierge Sales",
              description: "Personalized vehicle finding services tailored to your exact taste, sourcing rare luxury automobiles nationwide with white-glove service."
            },
            {
              title: "Pristine Standards",
              description: "Rigorous multi-point vehicle inspection process ensuring every supercar and luxury car meets our uncompromising standards before delivery."
            }
          ]}
          model={{
            rx: -27,
            ry: 396
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/driver-pov-motion-blur-road-sunset-through-windshield_169016-68682.jpg"
          productImageAlt="Driver pov motion blur road sunset through windshield"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="metrics" data-scene>
        <MetricsMechanicalHeart
          titleMuted="Market"
          title="Excellence"
          items={[
            {
              label: "Vehicles Sold",
              value: "Over 500 luxury vehicles delivered nationwide with complete multi-point inspection."
            },
            {
              label: "5-Star Reviews",
              value: "More than 150 verified five-star reviews from satisfied car buyers."
            }
          ]}
          counterFrom={50}
          counterTo={99}
          counterSuffix="%"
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
          productImageSrc="https://img.b2bpic.net/free-photo/view-3d-car-interior_23-2151138892.jpg"
          productImageAlt="View of 3d car interior"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "The buying process at NART Auto Sales was seamless. A truly professional dealership.",
              name: "Jonathan Miller",
              role: "Automotive Enthusiast"
            },
            {
              quote: "Nationwide delivery was flawless. My luxury sedan arrived in pristine condition.",
              name: "Tyler Foster",
              role: "Verified Buyer"
            },
            {
              quote: "The multi-point inspection gave me complete peace of mind. Outstanding service.",
              name: "Grace Shaw",
              role: "Collector"
            },
            {
              quote: "Concierge car sales at its absolute finest. Transparent, smooth, and refined.",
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
          title="Sales FAQ"
          items={[
            {
              question: "Can I finance my vehicle?",
              answer: "Yes, we work with several preferred lenders to offer competitive financing."
            },
            {
              question: "Do you offer nationwide transport?",
              answer: "Yes, we ship nationwide via enclosed, insured transport services."
            },
            {
              question: "Are your vehicles inspected?",
              answer: "Every vehicle undergoes an exhaustive multi-point inspection before listing."
            },
            {
              question: "Can I schedule a test drive?",
              answer: "Absolutely. Please contact our concierge team to schedule your private viewing."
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
            ry: 380,
            rx: -15,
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
          messageLabel="Vehicle Inquiry"
          submitText="Send Inquiry"
          successText="Thank you. Our luxury advisor will contact you shortly."
          sendingText="Sending..."
          errorText="Unable to send. Please try again."
        />
      </div>
    </>
  );
}
