import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import ProductBestsellerTrack from "@/components/sections/product/ProductBestsellerTrack";
import PricingWorkshopTickets from "@/components/sections/pricing/PricingWorkshopTickets";
import GalleryCornerMasks from "@/components/sections/gallery/GalleryCornerMasks";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import FaqSlashList from "@/components/sections/faq/FaqSlashList";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://img.b2bpic.net/free-photo/fresh-bread-beautiful-wooden-background_169016-6370.jpg",
          "https://img.b2bpic.net/free-photo/high-angle-delicious-dessert-wooden-board_23-2148904682.jpg",
          "https://img.b2bpic.net/free-photo/aromatic-twig-bread-loaf_23-2147761351.jpg",
          "https://img.b2bpic.net/free-photo/closeup-delicious-poppy-snail-pastries-with-sugar-glaze-wooden-table_181624-22400.jpg",
          "https://img.b2bpic.net/free-photo/bakery-bread-wooden-table_1421-440.jpg"
        ]}
        label="/Firing the hearth"
        caption="/Fresh artisan bread daily"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Sunrise Crumb"
          description="Slow-fermented grains baked fresh daily for honest artisan breads in Denver."
          imageSrc="https://img.b2bpic.net/free-photo/fresh-artisan-sourdough-bread-cutting-board-closeup-vertical-frame-with-copy-space_166373-2969.jpg"
          imageAlt="freshly baked sourdough bread loaf"
          leftLabel="/Denver, Colorado"
          rightLabel="/Scroll down"
          marquee={[
            "Wild yeast sourdough",
            "100% Colorado flour",
            "Baked fresh at dawn"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/Daily selections"
          title="Fresh from the hearth"
          items={[
            {
              name: "Buttery Croissant",
              price: "$4.50",
              imageSrc: "https://img.b2bpic.net/free-photo/heap-golden-confetti_23-2147754490.jpg",
              imageAlt: "Heap of golden confetti"
            },
            {
              name: "Signature Sourdough",
              price: "$9.00",
              imageSrc: "https://img.b2bpic.net/free-photo/tasty-bread-table_23-2148544857.jpg",
              imageAlt: "Tasty bread on table"
            },
            {
              name: "Seasonal Fruit Tart",
              price: "$6.50",
              imageSrc: "https://img.b2bpic.net/free-photo/white-chocolate-mousse-served-individual-glasses-garnished-with-raspberries-mint-leaves_1268-31425.jpg",
              imageAlt: "White chocolate mousse served in individual glasses garnished with raspberries and mint leaves"
            },
            {
              name: "Cinnamon Roll",
              price: "$5.50",
              imageSrc: "https://img.b2bpic.net/free-photo/fresh-creamy-cookie-with-happy-birthday-text-white-background_23-2147957442.jpg",
              imageAlt: "Fresh creamy cookie with happy birthday text over white background"
            },
            {
              name: "Chocolate Muffin",
              price: "$4.00",
              imageSrc: "https://img.b2bpic.net/free-photo/marinated-olives-around-canned-garlic-white-plate_114579-83190.jpg",
              imageAlt: "Marinated olives around canned garlic on white plate. "
            },
            {
              name: "Classic Baguette",
              price: "$4.00",
              imageSrc: "https://img.b2bpic.net/free-photo/fresh-bread-shopping-bag-wooden-background_169016-20843.jpg",
              imageAlt: "Fresh bread in a shopping bag on a wooden background"
            },
            {
              name: "Choc Chip Cookie",
              price: "$3.50",
              imageSrc: "https://img.b2bpic.net/free-photo/stack-cookies-roasted-coffee-beans-grunge-backdrop_23-2147890274.jpg",
              imageAlt: "Stack of cookies and roasted coffee beans on grunge backdrop"
            }
          ]}
          button={{
            text: "Visit our bakery",
            href: "#contact-reserve-form"
          }}
        />
      </div>

      <div id="pricing-workshop-tickets" data-webild-section="PricingWorkshopTickets" data-webild-section-id="PricingWorkshopTickets-1" data-section="pricing-workshop-tickets">
        <PricingWorkshopTickets
          label="Baking Classes"
          title="Learn Artisan Baking"
          description="Join our Denver bakers at the bench to master wild yeast, laminated dough, and hearth baking technique."
          featuredTag="Most Popular"
          items={[
            {
              label: "Saturday Morning",
              name: "Sourdough Masterclass",
              price: "$75",
              period: "per guest",
              features: [
                "3 hours of hands-on instruction",
                "Take home active sourdough starter",
                "Fresh warm loaf to take home"
              ],
              cta: {
                text: "Reserve Seat",
                href: "#contact-reserve-form"
              }
            },
            {
              label: "Sunday Intensive",
              name: "Laminated Dough Craft",
              price: "$95",
              period: "per guest",
              features: [
                "Master butter lamination methods",
                "Bake a dozen fresh croissants",
                "Includes espresso & tastings"
              ],
              cta: {
                text: "Reserve Seat",
                href: "#contact-reserve-form"
              },
              featured: true
            },
            {
              label: "Friday Evening",
              name: "Artisan Hearth Breads",
              price: "$85",
              period: "per guest",
              features: [
                "High-hydration dough shaping",
                "Wood-fired oven baking tricks",
                "Enjoy fresh pizza & tastings"
              ],
              cta: {
                text: "Reserve Seat",
                href: "#contact-reserve-form"
              }
            }
          ]}
        />
      </div>

      <div id="gallery-corner-masks" data-webild-section="GalleryCornerMasks" data-webild-section-id="GalleryCornerMasks-1" data-section="gallery-corner-masks">
        <GalleryCornerMasks
          label="Behind the scenes"
          title="The craft in motion"
          ariaLabel="Kitchen process and baking gallery"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-hands-holding-plate-with-bread_23-2148544729.jpg",
              imageAlt: "Close-up hands holding plate with bread",
              caption: "The Morning Bake"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/male-cook-mixing-ingredients-bowl_23-2148485372.jpg",
              imageAlt: "Male cook mixing ingredients in bowl",
              caption: "Stone-Ground Flour"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/handful-flour-with-egg-rustic-kitchen-against-background-men-s-hands-knead-dough-ingredients-cooking-flour-products-dough-bread-muffins-pie-pizza-dough-copy-space_639032-461.jpg",
              imageAlt: "baker kneading dough on table",
              caption: "Grace Walsh Shaping Dough"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-working-bakery_23-2150273137.jpg",
              imageAlt: "Medium shot woman working in bakery",
              caption: "Kevin Webb Morning Tray"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-view-delicious-cinnamon-rolls_23-2148779704.jpg",
              imageAlt: "Close-up view of delicious cinnamon rolls",
              caption: "Warm Cinnamon Rolls"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-unwrap-freshly-baked-rye-bread_114579-48948.jpg",
              imageAlt: "Woman unwrap freshly baked rye bread."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-vegan-baked-products-arrangement_23-2150166006.jpg",
              imageAlt: "Top view vegan baked products arrangement",
              caption: "Daily Hearth Display"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Community Love"
          title="What Our Neighbors Say"
          items={[
            {
              name: "Jordan Shaw",
              caption: "Denver Resident",
              quote: "The crusty sourdough loaf from Sunrise Crumb has become a weekend staple for our family in Denver.",
              imageSrc: "https://img.b2bpic.net/free-photo/springtime-portrait-woman-with-blossoming-flowers_23-2150890508.jpg",
              imageAlt: "Springtime portrait of woman with blossoming flowers"
            },
            {
              name: "Ryan Kelly",
              caption: "Local Food Blogger",
              quote: "Their warm cinnamon rolls and freshly roasted coffee make Sunrise Crumb the finest bakery on Larimer Street.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-man-eating-croissant-cafe_1170-630.jpg",
              imageAlt: "Smiling man eating a croissant at a cafe"
            },
            {
              name: "Olivia Coleman",
              caption: "Frequent Visitor",
              quote: "I stop by every Tuesday for their flaky croissants and baguettes. The staff always greets me warmly.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-adorable-blue-eyed-female-model-with-hair-knot-wears-overalls-enjoys-drinking-fruit-smoothie-looks-happily-somewhere-while-sits-cozy-restaurant-beautiful-teenage-girl-coffee-shop_273609-3038.jpg",
              imageAlt: "Portrait of adorable blue eyed female model with hair knot wears overalls, enjoys drinking fruit smoothie, looks happily somewhere while sits in cozy restaurant. Beautiful teenage girl in coffee shop"
            },
            {
              name: "Hannah Henderson",
              caption: "Regular Customer",
              quote: "The rustic atmosphere and artisanal rye bread are unbeatable. Sunrise Crumb is a true Denver treasure.",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-young-smiling-woman-with-book-reading-cafe-enjoying-morning-breakfast-coffee_1258-124841.jpg",
              imageAlt: "Vertical shot of young smiling woman with book reading in cafe enjoying morning breakfast coffee and"
            },
            {
              name: "Kevin Webb",
              caption: "Denver Local",
              quote: "Grabbing a warm loaf right at 7am before work is my favorite morning routine in downtown Denver.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-jesus-modern-world-doing-contemporary-things_23-2150836049.jpg",
              imageAlt: "Portrait of jesus in modern world doing contemporary things"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/ Good to know"
          title="Before you stop by"
          description="Clear answers about our sourdough fermentations, local Denver coffee, bulk orders, and daily baking."
          sticker="baked with care"
          items={[
            {
              title: "Are you certified gluten-free?",
              description: "We bake with natural sourdough fermentations which some find easier to digest, but our kitchen handles wheat flour daily and is not certified GF."
            },
            {
              title: "Do you serve local coffee?",
              description: "Yes, we pour espresso and drip coffee using beans roasted locally right here in Denver to pair with our fresh morning pastries."
            },
            {
              title: "Can I pre-order large quantities?",
              description: "For catering or bulk loaf orders of ten or more items, please email us at least 48 hours in advance so we can prepare the dough."
            },
            {
              title: "What are your opening hours?",
              description: "We are open Tuesday through Sunday from 7am to 3pm at 1428 Larimer St, serving fresh bread and pastries daily."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Visit Us"
          title="Say hello to our team"
          description="Stop by the counter for fresh sourdough, or send a message for catering and large event orders."
          submitText="Send message"
          successText="Thanks, we will reply by email soon!"
          sendingText="Sending..."
          errorText="Message not sent, please try again."
          details={[
            "1428 Larimer St, Denver, CO 80202",
            "Tue–Sun: 7am – 3pm",
            "hello@sunrisecrumb.com"
          ]}
          imageAlt="Freshly baked sourdough loaf resting on a rustic wooden table"
          stickerText="baked fresh daily"
          labels={{
            name: "Name",
            email: "Email",
            date: "Pickup Date",
            guests: "Order Details",
            note: "Special Notes"
          }}
        />
      </div>
    </>
  );
}
