import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="hairline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="NART Auto Sales"
          button={{
            text: "Inquire Now",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="hairline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmark
          title="NART AUTO SALES"
          media="image"
          fit
          columns={[
            {
              title: "Car Sales & History",
              links: [
                {
                  text: "Sale History",
                  href: "#history"
                },
                {
                  text: "Sales & Acquisition",
                  href: "#editions"
                },
                {
                  text: "Sales Excellence",
                  href: "#metrics"
                }
              ]
            },
            {
              title: "Experience",
              links: [
                {
                  text: "About NART",
                  href: "#editions"
                },
                {
                  text: "Client Reviews",
                  href: "#testimonials"
                },
                {
                  text: "Purchasing FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Concierge",
              links: [
                {
                  text: "Email us",
                  href: "#contact"
                },
                {
                  text: "Schedule Inquiry",
                  href: "#contact"
                },
                {
                  text: "Call us",
                  href: "#contact"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 NART Auto Sales",
              href: "#hero"
            },
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
