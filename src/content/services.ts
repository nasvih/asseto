import propertyResale from "@/assets/property-resale.webp";
import propertyRental from "@/assets/property-rental.webp";
import carResale from "@/assets/car-resale.webp";
import carRental from "@/assets/car-rental.webp";
import type { Post } from "./posts";

export interface ServicePage {
  slug: string;
  name: string;
  category: Post["category"];
  h1: string;
  seoTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  intro: string;
  /** Same markdown subset as blog posts. */
  body: string;
  faqs: { q: string; a: string }[];
}

export const services: ServicePage[] = [
  {
    slug: "property-resale-kerala",
    name: "Property Resale",
    category: "Property Resale",
    h1: "Property Resale in Kerala",
    seoTitle: "Property Resale in Kerala | Houses, Villas, Plots | Asseto",
    description:
      "Buy or sell resale houses, villas, plots and land across Kerala with Asseto. Verified documents, fair market pricing and support through registration.",
    image: propertyResale,
    imageAlt: "A resale home in Kerala surrounded by greenery",
    tags: ["Houses", "Plots", "Land", "Villas"],
    intro:
      "Whether you are selling the family home or buying your first villa, Asseto helps you do it with verified documents, a fair price and a clear path to registration.",
    body: `## Selling a property in Kerala

Selling property in Kerala is rarely just about finding a buyer. Most of the time goes into pricing it right, getting the papers in order and handling the questions that come up between the first visit and the final registration. We take on that work with you.

- **Pricing against the local market.** We look at what comparable houses, villas, plots and land in your locality are actually selling for, so your asking price attracts serious buyers instead of curious visitors.
- **Document check before listing.** We review the title deed, prior deeds, encumbrance certificate and tax receipts up front, so gaps are found and fixed before a buyer's lawyer finds them.
- **Presenting the property well.** Clear photographs, accurate details and honest answers to the questions buyers always ask.
- **Verified buyers.** We connect you with buyers who are genuinely ready to purchase, and help you negotiate.
- **Paperwork to handover.** From the sale agreement to registration at the Sub Registrar office and the final handover of keys and documents.

If you are preparing to sell, our guides on [how to sell your property fast in Kerala](/blog/how-to-sell-your-property-fast-in-kerala) and the [documents you will need](/blog/documents-needed-to-sell-property-in-kerala) are a good place to start.

## Buying a resale property in Kerala

A resale property lets you see exactly what you are buying, but it also comes with a history. Every property we present has been through a documentation check, and we help you ask the right questions about title, approvals, road access, land classification and dues before you commit.

We then help you negotiate a fair price and support the paperwork through to registration and handover. Read our [checklist for buying a resale flat or villa](/blog/buying-resale-flat-or-villa-in-kochi-checklist) to see what we look at.

## What we handle

Our property resale service covers **houses, villas, plots and land** across Kerala. Tell us what you are looking for, or what you want to sell, and where, and we will tell you honestly how we can help.

## How it works

1. **Tell us what you need.** Share whether you are buying or selling, the location and your budget or expected price.
2. **We verify and curate.** We check documentation and shortlist properties, or prepare your property for the market.
3. **Connect and negotiate.** We connect you directly with verified parties and help you agree a fair deal.
4. **Smooth closure.** End-to-end support with paperwork, registration and handover.

## Why work with Asseto

Asseto is led by Finos Arangadan, who has more than 15 years of experience in property resale and rentals in Kerala. Each client has a dedicated point of contact, and every transaction is handled with complete documentation and honest dealing.`,
    faqs: [
      {
        q: "What types of property can I buy or sell through Asseto?",
        a: "Our property resale service covers houses, villas, plots and land in Kerala. Message us with the details of the property and its location and we will let you know how we can help.",
      },
      {
        q: "Which documents do I need to sell my property?",
        a: "Typically the title deed and prior deeds, a recent encumbrance certificate, the latest land tax receipt, possession certificate, building tax receipt and building approvals, plus ID of all owners. Our guide on documents needed to sell a property in Kerala lists them in detail, and we check them with you before listing.",
      },
      {
        q: "How do you decide the asking price?",
        a: "We compare your property with recent sales of similar properties in the same locality, considering size, access, condition and documentation, and recommend a realistic price that leaves room for negotiation.",
      },
      {
        q: "Do you help with registration?",
        a: "Yes. We support you through the sale agreement, registration at the Sub Registrar office and handover. Stamp duty, registration fees and tax questions should be confirmed with the registration office and your chartered accountant.",
      },
      {
        q: "I live outside Kerala. Can I still sell or buy through you?",
        a: "Yes, you can start the conversation with us on WhatsApp from anywhere. Where a signature is needed and you cannot be present, your lawyer can advise on a power of attorney.",
      },
    ],
  },
  {
    slug: "property-rental-kerala",
    name: "Property Rental",
    category: "Property Rental",
    h1: "Houses, Apartments & Commercial Space for Rent in Kerala",
    seoTitle: "Houses & Apartments for Rent in Kerala | Asseto",
    description:
      "Find homes, apartments, commercial spaces and PG accommodation for rent in Kerala, or rent out your property safely with Asseto's verified rental service.",
    image: propertyRental,
    imageAlt: "A furnished rental apartment in Kerala",
    tags: ["Homes", "Apartments", "Commercial", "PG"],
    intro:
      "Handpicked rental homes, apartments, commercial spaces and PG accommodation for families, professionals and businesses, and a safer way for owners to find good tenants.",
    body: `## Looking for a place to rent?

Searching for a rental in Kerala usually means scrolling through listings that are out of date, visiting places that look nothing like the photos, and negotiating with people you know little about. We do the groundwork first.

- **Homes and apartments** for families and working professionals.
- **Commercial spaces** for shops, offices and small businesses.
- **PG accommodation** for students and young professionals.

Tell us the area, budget, size and move-in date you have in mind, and we will shortlist options that match. Before you sign, read our [tenant's checklist for renting a house in Kerala](/blog/renting-a-house-in-kerala-tenant-checklist).

## Renting out your property?

An empty house in Kerala's climate deteriorates quickly, but renting it out to the wrong tenant is worse. We help owners, including those living abroad, find suitable tenants and put the arrangement on a proper footing.

- **Tenant screening.** We help verify identity and background before you agree to anything.
- **A clear written agreement** covering rent, deposit, duration, notice, maintenance and the condition of the house.
- **Handover support,** with the condition of the property documented.
- **A dedicated point of contact,** so you are not chasing people across time zones.

Owners abroad should read our [guide for NRI owners renting out a house in Kerala](/blog/renting-out-your-house-in-kerala-nri-guide) and our explainer on [what to include in a rental agreement](/blog/rental-agreement-in-kerala-what-to-include).

## How it works

1. **Tell us what you need.** Whether you are looking for a rental or want to rent out your property.
2. **We verify and curate.** We check the property or the tenant and shortlist the right options.
3. **Connect and negotiate.** We connect you with the other party and help agree fair terms.
4. **Smooth closure.** Agreement, handover and documentation, handled properly.

## Why Asseto for rentals

We are based in Kerala and understand the local rental market. Every client has a dedicated point of contact, and we insist on clear documentation for both owner and tenant, because that is what keeps a tenancy trouble-free.`,
    faqs: [
      {
        q: "What kinds of rental property do you handle?",
        a: "Homes, apartments, commercial spaces and PG accommodation in Kerala, for families, professionals and businesses.",
      },
      {
        q: "I am an NRI. Can you help me rent out my house in Kerala?",
        a: "Yes. You can contact us on WhatsApp from abroad. We help find and verify suitable tenants and work with you through the agreement and handover.",
      },
      {
        q: "Should I sign a written rental agreement?",
        a: "Always. A written agreement protects both owner and tenant. Many agreements in Kerala are for 11 months; longer leases generally need to be registered, so take advice if you want a longer term.",
      },
      {
        q: "What should a tenant check before renting?",
        a: "The condition of the house, water supply and drainage, who the actual owner is, the deposit and its refund terms, and what the agreement says about maintenance and notice. Our tenant checklist covers this in detail.",
      },
      {
        q: "How do I start?",
        a: "Message us on WhatsApp at +91 97444 17999 or call us with the area, type of property and budget, or the details of the property you want to rent out.",
      },
    ],
  },
  {
    slug: "used-car-resale-kerala",
    name: "Car Resale",
    category: "Car Resale",
    h1: "Used Car Resale in Kerala",
    seoTitle: "Sell or Buy a Used Car in Kerala | Asseto Car Resale",
    description:
      "Sell your car for a fair price or buy an inspected pre-owned car in Kerala. Asseto handles inspection, pricing, verified buyers and RC transfer paperwork.",
    image: carResale,
    imageAlt: "Inspected pre-owned cars ready for resale in Kerala",
    tags: ["Sedans", "SUVs", "Hatchbacks", "Premium"],
    intro:
      "Thoroughly inspected pre-owned vehicles at competitive prices, and a straightforward way to sell your own car, with the paperwork handled properly.",
    body: `## Selling your car

Selling a car privately can mean weeks of calls, no-show buyers and worry about whether the RC has really been transferred out of your name. We make it simpler.

- **Inspection and honest pricing.** We look at the car's condition, history and the market for your model to recommend a fair price.
- **Verified buyers.** We connect you with buyers who are ready to purchase.
- **Paperwork done right.** We support the transfer of ownership and the related steps, including loan closure if the car is financed, so you are not left responsible for a car you no longer own.

Before you sell, read our guide to [selling a used car in Kerala and the RC transfer](/blog/selling-used-car-in-kerala-price-rc-transfer).

## Buying a pre-owned car

Every car we offer is inspected, and comes with its history and documentation, so you know what you are paying for. We cover **sedans, SUVs, hatchbacks and premium cars.** Tell us your budget and preferences and we will shortlist suitable vehicles.

Our [used car buying checklist for Kerala](/blog/buying-a-used-car-in-kerala-checklist) explains what to check, including signs of flood damage, which matters in Kerala more than most places.

## Documents to keep ready when selling

- The original registration certificate (RC).
- Valid insurance and PUC certificate.
- Service records and both keys.
- Your ID and address proof.
- Loan closure letter and bank NOC, if the car was financed.

Having these ready means the sale can close as soon as a buyer agrees on a price.

## How it works

1. **Tell us what you need.** The car you want to sell, or the kind of car you want to buy.
2. **We verify and curate.** Inspection, documentation check and a fair valuation.
3. **Connect and negotiate.** We connect you with verified buyers or sellers and help agree the price.
4. **Smooth closure.** Payment, transfer paperwork and handover, handled end to end.

## Why Asseto for car resale

Alongside real estate, Asseto's founder Finos Arangadan has long experience in car reselling and rentals in Kerala. We focus on transparency: complete history and documentation for every car, and a clear process for every transfer.`,
    faqs: [
      {
        q: "What kinds of cars do you deal in?",
        a: "Sedans, SUVs, hatchbacks and premium cars. Message us with the make, model, year and kilometres of your car, or what you are looking for.",
      },
      {
        q: "How is the price of my car decided?",
        a: "We consider the model, variant, year, kilometres, ownership, service history, condition and current demand, and recommend a fair market price after inspection.",
      },
      {
        q: "My car still has a loan. Can I sell it?",
        a: "Yes, but the loan needs to be closed and the hypothecation removed from the RC before ownership can be fully transferred. We will walk you through the steps with your bank.",
      },
      {
        q: "Who handles the RC transfer?",
        a: "Transfer of ownership is processed by the RTO, largely online through the Parivahan portal. We support you through the forms and follow-up so the transfer is completed properly.",
      },
      {
        q: "Are the cars you sell inspected?",
        a: "Yes. Pre-owned cars we offer are thoroughly inspected and come with their history and documentation.",
      },
    ],
  },
  {
    slug: "car-rental-kerala",
    name: "Car Rental",
    category: "Car Rental",
    h1: "Car Rental in Kerala: Daily, Weekly & Monthly",
    seoTitle: "Car Rental in Kerala | Self-Drive, Daily & Monthly | Asseto",
    description:
      "Flexible car rentals in Kerala for personal or business use: daily, weekly and monthly, including self-drive. Contact Asseto on WhatsApp for options.",
    image: carRental,
    imageAlt: "Rental cars available in Kerala",
    tags: ["Daily", "Weekly", "Monthly", "Self-drive"],
    intro:
      "Flexible vehicle rentals, daily, weekly or monthly, for personal or business use across Kerala, including self-drive options.",
    body: `## Rentals that fit your plans

- **Daily rentals** for airport runs, weddings, short trips and weekend getaways.
- **Weekly rentals** for family holidays and visits home.
- **Monthly rentals** for NRIs on extended leave, professionals on a project, or businesses that need an extra vehicle without buying one.
- **Self-drive** for the freedom to travel on your own schedule.

Tell us your dates, where you will be travelling, how many people and how much luggage, and we will suggest suitable cars.

## For personal and business use

Our rentals suit families visiting Kerala, NRIs home for a few weeks or months, and companies with short-term needs. Monthly rentals are often a sensible alternative to buying a car you will only use for part of the year; our article on [monthly car rental versus buying in Kerala](/blog/monthly-car-rental-vs-buying-kerala) explains when each makes sense.

## What you will need

Usually a valid driving licence, government photo ID and a security deposit. Foreign nationals generally need their passport and an International Driving Permit along with their home licence. We will confirm the exact requirements when you book.

Our [car rental guide for Kerala](/blog/car-rental-in-kerala-guide) covers what to check at pickup, how costs work and tips for driving in the monsoon and on ghat roads.

## Choosing the right car

City driving in Kochi, Thiruvananthapuram or Kozhikode favours a compact, easy-to-park car. Family trips to the hills or long drives along the coast are more comfortable in a larger car or SUV with room for luggage. If you are not used to manual gears in heavy traffic, ask about automatics. Tell us who is travelling and where, and we will suggest what fits.

## How it works

1. **Tell us what you need.** Dates, pickup location, type of car and whether you want self-drive.
2. **We curate options.** We suggest suitable vehicles for your trip and budget.
3. **Confirm the details.** Rental terms, deposit and documents, agreed clearly up front.
4. **Pick up and drive.** A smooth handover, and a point of contact if you need help on the road.

## Why rent with Asseto

We are a Kerala-based team with experience in both car resale and rentals. That means clear terms, honest advice on the right car for your trip, and a real person to talk to.`,
    faqs: [
      {
        q: "Do you offer self-drive cars?",
        a: "Yes. We offer self-drive rentals as well as daily, weekly and monthly rental periods, for personal or business use.",
      },
      {
        q: "What documents do I need to rent a car?",
        a: "Usually a valid driving licence, government photo ID and a security deposit. Foreign nationals generally need a passport and an International Driving Permit. We confirm the exact requirements when you book.",
      },
      {
        q: "Can I rent a car for a month or longer?",
        a: "Yes. Monthly rentals are available and are popular with NRIs on extended visits and with businesses that need a vehicle for a project.",
      },
      {
        q: "How much does it cost?",
        a: "The rate depends on the car, the rental period and your travel plans. Message us on WhatsApp with your dates and requirements and we will share options and a quote.",
      },
      {
        q: "Which areas of Kerala do you serve?",
        a: "We serve clients across Kerala. Tell us your pickup location and travel plans and we will confirm the arrangements.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceForCategory = (c: Post["category"]) => services.find((s) => s.category === c)!;
