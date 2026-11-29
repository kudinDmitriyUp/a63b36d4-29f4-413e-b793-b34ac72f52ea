import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Sunrise Crumb Bakery"
          navItems={[
            {
              name: "Breads & Pastries",
              href: "#product"
            },
            {
              name: "Workshops",
              href: "#pricing-workshop-tickets"
            },
            {
              name: "Gallery",
              href: "#gallery-corner-masks"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq-slash-list"
            }
          ]}
          primaryButton={{
            text: "Hours & Location",
            href: "#contact-reserve-form"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Sunrise Crumb Bakery"
          stickerText="fresh daily"
          newsletterTitle="Morning Crust Newsletter"
          emailLabel="Email*"
          emailPlaceholder="hello@sunrisecrumb.com"
          submitText="Subscribe"
          imageSrc="https://img.b2bpic.net/free-photo/fresh-bread-beautiful-wooden-background_169016-6370.jpg"
          imageAlt="Fresh artisan sourdough loaf on wooden surface"
          caption="/Freshly baked artisan breads in Denver"
          columns={[
            {
              title: "Address",
              items: [
                {
                  label: "1428 Larimer St, Denver, CO 80202"
                },
                {
                  label: "Get directions",
                  href: "#"
                }
              ]
            },
            {
              title: "Hours",
              items: [
                {
                  label: "Tue–Sun: 7am – 3pm"
                },
                {
                  label: "Monday: Closed"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "hello@sunrisecrumb.com",
                  href: "mailto:hello@sunrisecrumb.com"
                }
              ]
            },
            {
              title: "Socials",
              items: [
                {
                  label: "Instagram",
                  href: "#"
                },
                {
                  label: "Facebook",
                  href: "#"
                }
              ]
            },
            {
              title: "Pages",
              items: [
                {
                  label: "Bake Menu",
                  href: "#product"
                },
                {
                  label: "Our Kitchen",
                  href: "#gallery-corner-masks"
                },
                {
                  label: "Reviews",
                  href: "#testimonial"
                },
                {
                  label: "Contact & Visit",
                  href: "#contact-reserve-form"
                }
              ]
            }
          ]}
          copyright="© 2026 Sunrise Crumb Bakery. All rights reserved."
          credit="Made with Webild"
          successText="You are on the list for fresh daily bakes!"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          ariaLabel="Footer"
        />
      </footer>
    </div>
  );
}
