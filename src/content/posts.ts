import propertyResale from "@/assets/property-resale.webp";
import propertyRental from "@/assets/property-rental.webp";
import carResale from "@/assets/car-resale.webp";
import carRental from "@/assets/car-rental.webp";
import featuredVilla from "@/assets/featured-villa.webp";
import featuredLand from "@/assets/featured-land.webp";
import { morePosts } from "./posts-more";

export interface Post {
  slug: string;
  title: string;
  /** Shorter <title> tag (kept under ~60 chars with the brand). */
  seoTitle: string;
  description: string;
  category: "Property Resale" | "Property Rental" | "Car Resale" | "Car Rental";
  date: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  /**
   * Body in a tiny markdown subset: blank-line separated blocks.
   * "## " h2, "### " h3, "- " bullet lines, "1. " numbered lines, otherwise paragraph.
   * Inline: **bold** and [text](href).
   */
  body: string;
}

export const POSTS_DATE = "2026-11-27";

const basePosts: Post[] = [
  {
    slug: "how-to-sell-your-property-fast-in-kerala",
    title: "How to Sell Your Property Fast in Kerala (Without Underpricing It)",
    seoTitle: "How to Sell Your Property Fast in Kerala | Asseto",
    description:
      "Practical steps to sell a house, villa, flat or plot in Kerala quickly at a fair price: pricing, paperwork, presentation and finding serious buyers.",
    category: "Property Resale",
    date: POSTS_DATE,
    readMinutes: 6,
    image: propertyResale,
    imageAlt: "A Kerala home ready to be listed for resale",
    body: `Selling a property in Kerala can take a few weeks or drag on for more than a year. The difference is rarely luck. Properties that sell quickly usually have three things in common: a realistic price, clean paperwork that is ready on day one, and a seller who makes it easy for serious buyers to say yes.

This guide walks you through each of those, whether you are selling a family house in Kozhikode, a villa in Kochi, a flat in Thiruvananthapuram or a plot of land in Wayanad.

## 1. Start with a realistic price, not a hopeful one

The single biggest reason a property sits unsold is the asking price. Many owners anchor on what a neighbour said they got, or on what they need from the sale, rather than on what buyers in that locality are actually paying today.

To set a price that attracts serious enquiries:

- Look at recent sales of similar properties in the same locality, not just listings. Listed prices are often well above what finally closes.
- Compare like with like: plot size, road width and access, distance to the main road, water availability, age of the building and parking all move the price.
- Know the government fair value of your land. It affects stamp duty for the buyer and is a useful reference point in negotiation.
- Leave a small, deliberate margin for negotiation. Buyers in Kerala almost always negotiate, and a price that leaves no room can stall a deal.

An overpriced property attracts curious visitors, not buyers. After a few months without offers, it starts to look "stale" and you may end up accepting less than a fair price would have fetched at the start.

## 2. Get your documents ready before you list

Nothing slows a sale like a buyer's lawyer finding a gap in the paperwork. Before you advertise, gather the title deed, prior deeds, a recent encumbrance certificate, the latest land tax and building tax receipts and, for buildings, the permit and occupancy papers. We cover the full list in our guide to [documents needed to sell a property in Kerala](/blog/documents-needed-to-sell-property-in-kerala).

If there is a loan on the property, speak to your bank early about the closure process and how the original documents will be released. If the property is jointly owned or inherited, make sure every co-owner or legal heir is on board and available to sign. Sorting this out after a buyer appears is where many deals fall apart.

## 3. Make the property easy to like

Buyers decide emotionally first and justify with numbers later. A few low-cost steps make a big difference:

- **Clean and declutter.** Clear out old furniture, clean the compound and cut overgrown plants. For a plot, clear the boundary so buyers can see the shape and size.
- **Fix the small things.** Leaking taps, broken switches, damp patches and peeling paint make buyers wonder what else is wrong.
- **Take good photos in daylight.** Most buyers first see your property on a phone. Wide, bright photos of the frontage, main rooms, kitchen and surroundings get far more enquiries than a few dark pictures.
- **Mark the boundaries.** For land, clear boundary stones or a fence and a recent survey sketch answer a buyer's first question.

## 4. Be ready to answer the questions every buyer asks

Serious buyers in Kerala tend to ask the same things. Have clear answers ready for each:

- Is the title clear and is there any loan or encumbrance?
- What is the road access, and is it a public road or a private pathway?
- Is there a reliable water source, and how is drainage during the monsoon?
- For land, what is its classification in the revenue records, and can a house be built on it?
- What is the earliest date for registration and handover?

Quick, honest answers build trust. Vague answers make buyers cautious and slow everything down.

## 5. Reach the right buyers, not just more buyers

Putting a board on the gate and telling relatives still works for some properties, but it limits you to people who happen to pass by. To sell fast you need the property in front of people who are actively looking and have the budget for it, including NRI buyers who are searching from the Gulf, Europe or elsewhere.

This is where a local partner helps. At Asseto, our [property resale service](/property-resale-kerala) covers houses, plots, land and villas across Kerala. We verify the documents up front, help you price the property against the local market, present it properly, and connect you with verified buyers. We then support you through negotiation, paperwork, registration and handover.

## 6. Negotiate with the end in mind

When an offer comes in, look beyond the headline number. A slightly lower offer from a buyer with funds ready and a short registration timeline can be worth more than a higher offer that depends on a loan that is not yet sanctioned.

Once you agree on a price, put the key terms in writing: the sale price, advance amount, the date by which registration will happen, who pays which costs, and what happens if either side backs out. In Kerala it is common to sign a sale agreement with an advance before the final sale deed is registered at the Sub Registrar office.

## 7. Plan for tax and closing costs

Selling property can have income-tax consequences, such as capital gains, and in many sales the buyer is required to deduct tax at source from the payment. The rules depend on how long you have owned the property, whether you are a resident or an NRI, and the sale value. Speak to a chartered accountant before you sign, so there are no surprises at registration.

## A quick checklist

1. Research recent sale prices in your locality and set a realistic asking price.
2. Collect all title, tax and building documents and fix any gaps.
3. Clean, repair and photograph the property in good light.
4. Prepare honest answers to the common buyer questions.
5. Market to active, verified buyers, including NRIs.
6. Agree terms in writing and plan the registration date.
7. Get tax advice before closing.

## Want to sell without the stress?

If you would like help pricing, presenting and selling your property in Kerala, talk to our team. You can [message us on WhatsApp](https://wa.me/919744417999), call **+91 97444 17999**, or use the [quick enquiry form](/#contact) and we will get back to you.`,
  },
  {
    slug: "documents-needed-to-sell-property-in-kerala",
    title: "Documents Needed to Sell a Property in Kerala: A Seller's Checklist",
    seoTitle: "Documents Needed to Sell Property in Kerala | Asseto",
    description:
      "A plain-English checklist of the documents you need to sell a house, flat or land in Kerala: title deed, encumbrance certificate, tax receipts and more.",
    category: "Property Resale",
    date: POSTS_DATE,
    readMinutes: 6,
    image: featuredLand,
    imageAlt: "Green land in Kerala, the kind of property that needs clear title documents to sell",
    body: `When you sell a property in Kerala, the buyer, the buyer's bank and the Sub Registrar office will all want to see that you own it, that it is free of loans or disputes, and that taxes are paid up. Having these documents ready before you list is the easiest way to avoid delays and last-minute surprises.

Below is a practical checklist for owners selling a house, villa, flat or plot. Requirements can vary with the type of property, how you acquired it and the local body it falls under, so always confirm the final list with your lawyer or document writer and the Sub Registrar office.

## Ownership documents

### Title deed (aadharam)

This is the registered document that shows how you became the owner, whether through purchase, gift, partition or settlement. Keep the original ready. The buyer's lawyer will read it carefully to check the property description, survey number, extent and boundaries.

### Prior deeds (mun aadharam)

Buyers and banks usually want to trace the chain of ownership back over several years, typically through prior deeds that show how the property passed from one owner to the next. If you do not have copies, certified copies can be obtained from the Sub Registrar office where they were registered.

### Encumbrance certificate (EC)

The encumbrance certificate shows registered transactions on the property over a period, such as sales, mortgages or other charges. Buyers generally ask for a recent EC covering a long period. You can apply at the Sub Registrar office, and the Kerala Registration Department also offers an online service.

## Revenue and tax documents

### Land tax receipt

The latest land tax (basic tax) receipt from the Village Office shows that land tax is paid and that the property is recorded in your name. Land tax in Kerala can also be paid online. Check that the survey number and extent on the receipt match your deed.

### Possession certificate

Issued by the Village Office, this confirms that you are in possession of the property. Banks in particular often ask for a recent one when the buyer is taking a loan.

### Thandaper details

The thandaper is the account number under which your land is recorded in the village revenue records. Make sure your name has been updated there after you acquired the property. If the mutation was never done, sort it out before you sell.

### Building tax receipt and ownership certificate

For a house, villa or flat, the latest property (building) tax receipt from the panchayat, municipality or corporation shows the building is assessed and taxes are paid. Many buyers also ask for an ownership certificate from the local body.

## Building documents

- **Building permit and approved plan** from the local body.
- **Occupancy certificate or building number** showing that the construction was completed and numbered.
- **For flats:** the original sale agreement or deed from the builder, the possession letter, and a no-dues or no-objection letter from the apartment owners' association. If the project is registered with K-RERA, keep its details handy.

If the building was extended or altered without approval, discuss this with your lawyer early. Unapproved construction can make the buyer's bank hesitant to lend.

## Land-specific checks

Kerala has specific rules on paddy land and wetland. If a plot is recorded as paddy land or wetland, or is included in the local data bank, construction may be restricted. Serious buyers will check this, so it is better to know the classification of your land in the revenue records before you advertise it as a building plot.

A recent survey sketch or location sketch also helps buyers understand the exact shape, boundaries and road access.

## Seller identity and other documents

- PAN card and Aadhaar card of every seller.
- Passport-size photographs, as required at registration.
- If the property is jointly owned, every co-owner must sign, or a properly executed power of attorney is needed.
- If the property is inherited, the documents that establish the heirs, such as a death certificate and legal heirship certificate or other documents your lawyer advises.
- If you are an NRI and cannot be present, a power of attorney executed and attested as per the rules, so that a trusted person can sign for you.

## If there is a loan on the property

If your property is mortgaged to a bank, the bank holds the original title deed. You will need to close the loan, or arrange for the buyer's payment to close it, and obtain a no-objection letter and the original documents from the bank. Speak to your bank early about how this is done, because it is one of the most common causes of delay.

## At registration

The sale deed is registered at the Sub Registrar office with jurisdiction over the property. Stamp duty and registration fee are calculated on the higher of the sale value and the government fair value of the land. At the time of writing, Kerala's rates are commonly quoted as 8% stamp duty and 2% registration fee, usually paid by the buyer, but rates and fair values are revised from time to time, so check the current figures with the Sub Registrar office or the Registration Department before you budget.

Income-tax rules may require the buyer to deduct tax at source from your sale price, and capital gains tax may apply to you. A chartered accountant can tell you exactly what applies to your sale.

## A one-page summary

1. Original title deed and prior deeds.
2. Recent encumbrance certificate.
3. Latest land tax receipt, possession certificate and thandaper details.
4. Building tax receipt, building permit, approved plan and occupancy or building number.
5. For flats: builder agreement, possession letter, association NOC.
6. Land classification check and survey sketch.
7. PAN, Aadhaar and photos of all sellers; power of attorney if needed.
8. Bank NOC and loan closure documents, if mortgaged.

## Let us check your papers first

Asseto verifies documentation before a property is presented to buyers, and supports sellers through paperwork, registration and handover. If you are planning to sell, read our guide on [how to sell your property fast in Kerala](/blog/how-to-sell-your-property-fast-in-kerala), then [send us a message on WhatsApp](https://wa.me/919744417999) or call **+91 97444 17999** and we will help you get everything in order.`,
  },
  {
    slug: "renting-out-your-house-in-kerala-nri-guide",
    title: "Renting Out Your House in Kerala While You Live Abroad: A Safe Guide for NRI Owners",
    seoTitle: "Renting Out Your House in Kerala as an NRI | Asseto",
    description:
      "How NRI owners can rent out a house or flat in Kerala safely: choosing tenants, verification, rental agreements, deposits, maintenance and tax basics.",
    category: "Property Rental",
    date: POSTS_DATE,
    readMinutes: 6,
    image: propertyRental,
    imageAlt: "A furnished home in Kerala ready for tenants",
    body: `Thousands of Malayali families working in the Gulf, Europe and elsewhere own a house or flat back home that sits empty for most of the year. An empty house in Kerala's climate deteriorates fast: damp, termites, blocked drains and overgrown compounds can do real damage in a single monsoon. Renting it out keeps the property lived in and earns an income, but only if it is done carefully.

This guide covers the essentials for NRI owners who want to rent out a home in Kerala without losing sleep over it.

## Decide what kind of tenant you want

Before you list the house, be clear about who you are renting to. A family on a long-term rental, working professionals, or a business looking for commercial space each come with different expectations about furnishing, rent, deposits and how long they stay.

For most NRI owners, a family or working professional on a longer stay is the lowest-risk option. They tend to look after the home and you avoid frequent changeovers that you cannot supervise from abroad.

## Get the house rent-ready

- Repair leaks, check wiring and plumbing, and treat for termites if needed.
- Make sure the water supply, electricity and any gas connection are working and in the right name.
- Repaint if the walls are damp-stained. A fresh, clean house attracts better tenants and a better rent.
- Take dated photographs and a short video of every room. These become your record of the condition at handover.
- Make an inventory of furniture, appliances and fittings, and attach it to the agreement.

## Screen and verify tenants properly

This is the step that protects you most, and the one that is hardest to do from abroad.

- Meet the tenant, in person or at least on a video call, before agreeing.
- Collect copies of government ID, current address proof and work details.
- Ask for a reference from a previous landlord or employer and actually call them.
- Inform or verify the tenant with the local police station as required. Tenant verification is a basic safety step for the owner as well as the neighbourhood.

## Put everything in a written rental agreement

Never rent out a house on a handshake, even to someone you know. A written agreement should cover at least:

- Names and ID details of owner and tenant, and the property address.
- Monthly rent, due date and how it will be paid.
- Security deposit and the conditions for refunding it.
- Duration of the tenancy, notice period and the terms for renewal and rent increase.
- Who pays electricity, water, maintenance charges and minor repairs.
- Rules on subletting, pets, structural changes and the number of occupants.
- The inventory and the condition of the house at handover.

Many owners in Kerala use 11-month agreements. Leases for longer periods generally need to be registered at the Sub Registrar office, so if you want a longer lease, take advice on stamp duty and registration.

If you cannot sign in person, you can authorise a trusted relative or agent through a properly executed power of attorney, or sign the agreement with digital copies exchanged and originals couriered, depending on what your lawyer advises.

## Collect rent the right way

Ask tenants to pay rent by bank transfer, not cash, so there is always a record. NRIs generally receive Indian rental income into an NRO account. Rental income from a property in India is usually taxable in India, and tenants paying rent to an NRI may be required to deduct tax at source. The rules change from time to time, so speak to a chartered accountant who works with NRI clients before your first tenant moves in.

## Plan for maintenance and emergencies

Things will break, and usually at the worst possible time. Decide in advance:

- Who the tenant calls for a plumbing, electrical or roofing problem.
- Which repairs the tenant handles and which you pay for.
- Who will check the house before and after the monsoon.
- Who will handle the inspection and deposit settlement when the tenant leaves.

If you do not have a reliable relative nearby, this is where a local partner earns their keep.

## Common mistakes to avoid

- Renting without a written agreement or tenant verification.
- Accepting rent in cash with no receipts.
- Not documenting the condition of the house at handover.
- Leaving utility bills in an old name and losing track of dues.
- Letting a relative "look after" the house informally with no clear responsibilities.

## Thinking of selling instead?

Some owners decide that managing a rental from abroad is not worth it and choose to sell. If that is you, start with our guides on the [documents needed to sell a property in Kerala](/blog/documents-needed-to-sell-property-in-kerala) and [how to sell your property fast](/blog/how-to-sell-your-property-fast-in-kerala).

## How Asseto can help

Asseto's [property rental service](/property-rental-kerala) covers homes, apartments, commercial spaces and PG accommodation across Kerala. We help owners find and verify suitable tenants, and we work with you through the agreement and handover, with a dedicated point of contact so you are not chasing people across time zones.

[Message us on WhatsApp](https://wa.me/919744417999) from wherever you are, call **+91 97444 17999**, or use our [enquiry form](/#contact).`,
  },
  {
    slug: "selling-used-car-in-kerala-price-rc-transfer",
    title: "Selling a Used Car in Kerala: Getting a Fair Price and Completing the RC Transfer",
    seoTitle: "Sell a Used Car in Kerala: Price & RC Transfer | Asseto",
    description:
      "How to price your used car in Kerala, prepare it for sale, and complete the paperwork: RC transfer forms, loan closure, insurance and handover.",
    category: "Car Resale",
    date: POSTS_DATE,
    readMinutes: 6,
    image: carResale,
    imageAlt: "A pre-owned car prepared for resale in Kerala",
    body: `Selling a used car sounds simple until you are fielding calls from people who want to "just see it", haggling with buyers who disappear, and wondering whether the RC has really been transferred out of your name. This guide covers how to price your car fairly, prepare it so it sells quickly, and finish the paperwork properly in Kerala.

## Know what your car is really worth

Used car prices depend on a handful of factors:

- Make, model, variant and fuel type.
- Year of manufacture and number of previous owners.
- Kilometres driven and service history.
- Overall condition, accident history and tyre condition.
- Insurance status and how many years remain on it.
- Demand for that model in your area at that time.

Check what similar cars, same model, year and variant with similar kilometres, are actually selling for. Online price estimators are a starting point, but they cannot see your car. A physical inspection gives a more reliable figure, and a car with full service records and one owner will usually command a better price than an otherwise identical car without them.

## Prepare the car before you show it

First impressions count with used cars more than almost anything else.

- Get the car professionally cleaned inside and out, including the engine bay.
- Fix small, cheap issues: bulbs, wipers, minor dents, a weak battery.
- Gather every service record, the owner's manual and the spare key.
- Check that the pollution under control (PUC) certificate and insurance are valid.
- Be upfront about any accident repairs. Buyers who discover them later walk away or demand a big discount.

## Documents you will need

- **Registration certificate (RC)** in your name.
- **Valid insurance policy.**
- **Valid PUC certificate.**
- **Service history** and invoices where available.
- **Identity and address proof** of the seller, and your PAN where required.
- **Loan closure papers**, if the car was financed (see below).

## If the car is still on a loan

If you bought the car on finance, the RC carries a hypothecation in favour of the bank. Before ownership can be transferred, the loan needs to be closed and the hypothecation removed. Ask your bank for a loan closure letter and the no-objection certificate, and apply to remove the hypothecation from the RC (commonly done using Form 35). Some buyers or dealers can arrange to pay off the loan directly as part of the sale, but this needs careful paperwork.

## Completing the RC transfer

Transfer of ownership is handled by the RTO, and in Kerala most of the process is done online through the Parivahan (Vahan) portal, with documents submitted or verified as required by the RTO.

In general:

1. The seller and buyer sign the transfer forms. Form 29 is the notice of transfer of ownership, and Form 30 is the application to transfer ownership.
2. The application is submitted with the RC, valid insurance, PUC certificate, address proof of the buyer and the applicable fee.
3. The RTO processes the transfer and the RC is issued in the buyer's name.

The Motor Vehicles Act sets time limits for reporting a transfer, and the rules differ when the buyer is in another state, where a no-objection certificate from your RTO may also be needed. Check the current requirements with your RTO or on the Parivahan portal before you start.

**Until the RC is in the buyer's name, you may be held responsible for what happens with the car,** including traffic fines and accidents. Do not hand over the car and signed forms and simply trust the buyer to finish it. Follow up until you have confirmation that the transfer is complete.

## Insurance and handover

The insurance policy should be transferred to the new owner, or the new owner should take a fresh policy. Ask your insurer about the process and any no-claim bonus you may be able to retain for your next car.

At handover:

- Write a simple delivery note with date, time, odometer reading, sale price and both signatures.
- Hand over both keys, the original RC and the documents agreed.
- Remove FASTag, saved addresses, paired phones and personal items.
- Take payment by bank transfer and confirm it has reached your account before releasing the car.

## Avoid common scams

- Do not hand over the car on the promise of a later payment.
- Be wary of buyers who send "screenshots" of payments. Check your bank account.
- Do not let unknown people take the car on a solo test drive. Go along, and check their licence first.

## Want it handled for you?

Asseto's [car resale service](/used-car-resale-kerala) covers sedans, SUVs, hatchbacks and premium cars. We inspect the vehicle, help you price it fairly, connect you with verified buyers and support the paperwork through to handover.

Looking for a car instead of selling one? See our [car rental guide for Kerala](/blog/car-rental-in-kerala-guide). To sell your car, [message us on WhatsApp](https://wa.me/919744417999), call **+91 97444 17999**, or use the [enquiry form](/#contact).`,
  },
  {
    slug: "car-rental-in-kerala-guide",
    title: "Car Rental in Kerala: A Practical Guide to Self-Drive and Long-Term Rentals",
    seoTitle: "Car Rental in Kerala: Self-Drive Guide | Asseto",
    description:
      "Everything you need to know before renting a car in Kerala: daily, weekly or monthly rentals, documents, deposits, driving tips and what to check at pickup.",
    category: "Car Rental",
    date: POSTS_DATE,
    readMinutes: 6,
    image: carRental,
    imageAlt: "A rental car on a scenic Kerala road",
    body: `Kerala is one of the best places in India to have your own wheels. From the backwaters around Alappuzha to the hills of Wayanad and Munnar, the beaches near Thiruvananthapuram and Kozhikode, and the city traffic of Kochi, a car gives you the freedom to travel on your own schedule. Whether you are visiting on holiday, home on leave from abroad, or need a car for work for a few months, renting is often simpler than buying.

This guide covers the main choices and what to check so that your rental goes smoothly.

## Daily, weekly or monthly?

- **Daily rentals** suit short trips, airport runs, weddings and weekend getaways.
- **Weekly rentals** work well for holidays and family visits, and usually cost less per day than renting day by day.
- **Monthly rentals** suit NRIs home for an extended stay, professionals on a project in Kerala, or businesses that need an extra vehicle without buying one.

Think about where you will drive, how many people and how much luggage you will carry, and whether you need an automatic. Hilly routes and family trips usually call for more space and power than city driving.

## Self-drive or with a driver?

Self-drive gives you privacy and flexibility, and it is the most popular choice for families and returning NRIs. If you are not used to Kerala's roads, ghat sections or monsoon driving, a car with a driver can be a less stressful option for long trips.

In India, cars that are legally registered for self-drive rental normally carry a black number plate with yellow letters. A private (white plate) car being rented out commercially may not be properly permitted or insured for that use, which can leave you exposed if something goes wrong. Ask the rental provider about permits and insurance before you book.

## Documents you will usually need

- A valid driving licence for the type of vehicle. Foreign nationals generally need their passport and an International Driving Permit along with their home licence.
- Government photo ID and address proof.
- A security deposit, the amount and refund terms of which should be stated clearly in writing.

Rental providers may also have their own minimum age or driving experience requirements, so check when you book.

## What to check at pickup

A few minutes at pickup can save a dispute at return.

- Walk around the car with the provider and photograph or video every scratch and dent, including the date and time.
- Check tyres, including the spare, the jack and the tools.
- Check that AC, lights, wipers, horn and indicators work.
- Note the fuel level and odometer reading.
- Make sure the RC, insurance and PUC certificate are in the car and valid.
- Understand the insurance cover: what is covered, what the excess or your liability is, and what to do in an accident.

## Understand the costs

Ask for a clear breakdown before you sign:

- Rental charge and whether there is a kilometre limit.
- Charges for extra kilometres or late return.
- Fuel policy, for example full-to-full.
- Security deposit and how quickly it is refunded.
- Tolls, parking and traffic fines, which are usually the renter's responsibility.
- Cleaning charges, if any.

## Driving in Kerala: a few tips

- **Monsoon:** roads get slippery and visibility drops. Slow down, keep a bigger gap and avoid driving through flooded stretches.
- **Ghat roads:** on routes to Wayanad, Munnar and other hill areas, use lower gears on descents and avoid overtaking on blind curves.
- **Traffic:** city traffic in Kochi, Thiruvananthapuram and Kozhikode can be heavy at peak hours. Plan airport and station runs with time to spare.
- **Rules:** seat belts for everyone, no phone in hand, and respect speed limits. AI traffic cameras are widely used on Kerala's roads, so fines arrive whether or not anyone stops you.

## At return

Return the car with the agreed fuel level, inspect it together with the provider, and get written confirmation of any deductions from your deposit. Keep your pickup photos until the deposit is back in your account.

## Rent with Asseto

Asseto's [car rental service](/car-rental-kerala) offers flexible daily, weekly and monthly rentals, including self-drive, for personal and business use across Kerala. Tell us your dates, where you will be travelling and the kind of car you need, and we will suggest suitable options.

Planning to sell your own car while you are home? Read our guide to [selling a used car in Kerala](/blog/selling-used-car-in-kerala-price-rc-transfer). To book or ask a question, [message us on WhatsApp](https://wa.me/919744417999), call **+91 97444 17999**, or use the [enquiry form](/#contact).`,
  },
  {
    slug: "buying-resale-flat-or-villa-in-kochi-checklist",
    title: "Buying a Resale Flat or Villa in Kochi: A Buyer's Checklist",
    seoTitle: "Buying a Resale Flat or Villa in Kochi: Checklist | Asseto",
    description:
      "A practical checklist for buying a resale apartment or villa in Kochi: location, legal checks, building documents, association dues, loans and registration.",
    category: "Property Resale",
    date: POSTS_DATE,
    readMinutes: 6,
    image: featuredVilla,
    imageAlt: "A resale villa in Kochi, Kerala",
    body: `A resale flat or villa in Kochi has clear advantages over a new booking. You can see exactly what you are buying, you know how the building has aged, you can talk to the neighbours, and you can often move in straight away. But a resale purchase also means you inherit the property's history, including any gaps in its paperwork. This checklist helps you buy with confidence.

## 1. Location and the property itself

Kochi is a city of very different neighbourhoods. Before you fall for a flat or villa, think about daily life there:

- Commute times to work, schools and hospitals at peak hours, not on a quiet Sunday.
- Access to the Metro, main roads and the airport if you travel often.
- Waterlogging during heavy rain. Ask neighbours how the area and the access road coped in recent monsoons.
- Water supply: municipal connection, borewell, or tanker dependence.
- Noise and future development nearby.

Then inspect the property in daylight. Look for damp patches, cracks, seepage around windows and bathrooms, the condition of wiring and plumbing, and the state of common areas, lifts, generator backup and parking. For an older building, consider asking a civil engineer to take a look.

## 2. Confirm the seller's title

The most important legal question is simple: does the seller have clear, marketable title to sell this property to you?

Ask for and have your lawyer review:

- The seller's title deed and the chain of prior deeds.
- For a flat, the original agreement or sale deed from the builder, and the undivided share of land conveyed with the flat.
- A recent encumbrance certificate covering a long period, to check for mortgages or other registered charges.
- Latest land tax and building tax receipts.
- PAN and identity documents of all sellers. If the property is jointly owned or inherited, every owner or heir must sign.

If the seller still has a home loan on the property, the bank holds the original deed. Agree in writing how the loan will be closed and the documents released before registration.

## 3. Building approvals

- Building permit and approved plan from the Kochi Corporation or the relevant local body.
- Occupancy certificate and building number.
- Check that what was built matches what was approved. Extra floors or enclosed balconies built without approval can cause problems with loans and resale.
- For newer projects, check whether the project is registered with K-RERA and look up its details.

## 4. For flats: the association and the paperwork around it

- A no-dues certificate from the apartment owners' association covering maintenance, water and other charges.
- The current monthly maintenance charge and any planned special levies, such as lift replacement or repainting.
- Parking: is a specific slot allotted to this flat, and is it documented?
- Rules on pets, renting out and interior work.

## 5. For villas and independent houses

- Survey sketch and boundary check against the deed, ideally on site.
- Road access: is it a public road, or a private pathway with recorded rights?
- Land classification in the revenue records. Make sure the land is not recorded as paddy land or wetland that restricts construction.
- Compound wall, drainage and septic or sewage arrangements.

## 6. Price and negotiation

Compare the asking price with recent sales of similar flats or villas in the same area, considering age, floor, view, parking and furnishing. Factor in the cost of any repairs or renovation you will need. A professional valuation, which your bank will arrange anyway if you take a loan, is a useful reality check.

## 7. Home loan

If you are taking a loan, get in-principle approval before you pay a large advance. The bank's legal and technical verification is another layer of checking, and a bank's reluctance to lend against a property is a warning sign worth taking seriously.

## 8. Costs beyond the price

Budget for:

- Stamp duty and registration fee, calculated on the higher of the agreed price and the government fair value. Kerala's rates are commonly quoted as 8% stamp duty and 2% registration fee, but confirm current rates with the Sub Registrar office.
- Lawyer and document writer fees.
- Tax deducted at source, which the buyer may be required to deduct and pay when buying above certain values or from an NRI seller. Your CA can confirm what applies.
- Transfer charges, if any, levied by the association.
- Repairs, painting and furnishing.

## 9. Agreement, registration and handover

Sign a sale agreement that records the price, advance, timeline, what is included (fittings, furniture, parking) and what happens if either side defaults. The sale deed is then registered at the Sub Registrar office. After registration, update the building tax records, electricity and water connections and the association's register in your name, and collect every original document and key.

## Buy with a local partner

Asseto's [property resale service](/property-resale-kerala) helps buyers find verified homes, villas and plots across Kerala, including Kochi. We check documentation before a property is presented, help you negotiate, and support the paperwork through registration and handover.

If you are an owner on the other side of the deal, see our guide to [documents needed to sell a property in Kerala](/blog/documents-needed-to-sell-property-in-kerala). To start your search, [message us on WhatsApp](https://wa.me/919744417999), call **+91 97444 17999**, or use the [enquiry form](/#contact).`,
  },
];

export const posts: Post[] = [...basePosts, ...morePosts];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
