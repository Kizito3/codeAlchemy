import type { Faq } from "#/content/about";
import { NORTH_CENTRAL } from "#/content/locations-data/north-central";
import { NORTH_EAST } from "#/content/locations-data/north-east";
import { NORTH_WEST } from "#/content/locations-data/north-west";
import { SOUTH_EAST } from "#/content/locations-data/south-east";
import { SOUTH_SOUTH } from "#/content/locations-data/south-south";
import { SOUTH_WEST } from "#/content/locations-data/south-west";

export type Region =
  | "South East"
  | "South South"
  | "South West"
  | "North Central"
  | "North West"
  | "North East";

export type Location = {
  slug: string; // URL segment: /web-designer-in/<slug>
  city: string;
  state: string; // used in copy and structured data
  region: Region;
  title: string; // keep under ~60 characters
  description: string; // keep under ~155 characters
  h1: string;
  lede: string; // the direct answer to "who builds websites here and for whom?"
  intro: string[]; // two short paragraphs, unique to the city
  industriesHeading: string;
  industries: { title: string; text: string }[];
  searchNote: string; // how people in this city find businesses online
  related: string[]; // slugs of other location pages to link to
  faqs: Faq[];
  howWeWork?: string; // overrides WORKING_MODEL for this city
  updated: string; // update when you edit the page
};

const UPDATED = "2026-11-30";

// Shown in the "How we work" fact on every location page unless a city overrides it.
// TODO: edit this so it matches how you really work with clients outside Owerri.
export const WORKING_MODEL =
  "Remote-friendly: calls, WhatsApp and shared previews";

export const REGION_ORDER: Region[] = [
  "South East",
  "South South",
  "South West",
  "North Central",
  "North West",
  "North East",
];

const CORE_LOCATIONS: Location[] = [
  // ───────────────────────── Owerri ─────────────────────────
  {
    slug: "owerri",
    city: "Owerri",
    state: "Imo State",
    region: "South East",
    title: "Web Designer in Owerri, Imo State | codeAlchemy",
    description:
      "codeAlchemy is a web design and development studio based in Owerri. Fast, well-built websites for Owerri businesses, from first idea to launch and ongoing care.",
    h1: "Web design for Owerri businesses, from a studio in Owerri.",
    lede: "codeAlchemy is a web design and development studio based in Owerri, Imo State. We build fast, distinctive websites for Owerri businesses and look after them once they’re live, so the people you talk to at the start are the people who build and support your site.",
    intro: [
      "Owerri is a city of shops, hotels, schools, property developers and event spaces, and most of them are competing for the same local customers online. Someone looking for a service in Owerri usually checks Google, then Instagram, then decides who looks trustworthy enough to call.",
      "Because our studio is in Owerri, we know how local customers search, what they expect on a phone and which details build trust: a visible address, a working WhatsApp button and real photos. We turn that into a website that gets found and gets enquiries.",
    ],
    industriesHeading: "Who we build for in Owerri.",
    industries: [
      {
        title: "Real estate and property",
        text: "Listings, location pages and viewing requests for agents and developers working across Owerri and the wider Imo State.",
      },
      {
        title: "Hotels, lounges and events",
        text: "Rooms, menus, galleries and enquiry flows that work well on a phone, because most guests find you there first.",
      },
      {
        title: "Shops, fashion and beauty",
        text: "Online catalogues that connect to WhatsApp and payments, so customers can browse at night and order in the morning.",
      },
      {
        title: "Schools and professional services",
        text: "Clear information, trust signals and contact options for schools, clinics, consultancies and training centres.",
      },
    ],
    searchNote:
      "Searches like “web designer in Owerri” or “hotel website in Owerri” are decided by local signals as much as by page content. We set up your pages, your Google Business Profile and your contact details so they all say the same thing about who you are and where you work.",
    related: ["umuahia", "aba", "awka", "port-harcourt"],
    howWeWork: "In person in Owerri, or remote by call and WhatsApp",
    faqs: [
      {
        question: "Is codeAlchemy really based in Owerri?",
        answer:
          "Yes. codeAlchemy is a studio based in Owerri, Imo State. For Owerri businesses we can talk through your project in person or remotely, whichever suits you better.",
      },
      {
        question: "How much does a website cost in Owerri?",
        answer:
          "It depends on the number of pages, features such as bookings or listings, and the content you already have. After a first conversation we share a clear range before any work begins.",
      },
      {
        question: "Will my business show up on Google Maps in Owerri?",
        answer:
          "A good website helps, but Maps visibility comes mainly from a well-set-up Google Business Profile. We can set that up and keep it consistent with your website. Nobody can honestly guarantee a position.",
      },
      {
        question: "Can you redesign my existing Owerri business website?",
        answer:
          "Yes. We review what is working, keep the content and search visibility worth keeping, and rebuild the rest around your goals.",
      },
    ],
    updated: UPDATED,
  },

  // ───────────────────────── Aba ─────────────────────────
  {
    slug: "aba",
    city: "Aba",
    state: "Abia State",
    region: "South East",
    title: "Web Designer in Aba, Abia State | codeAlchemy",
    description:
      "Website design and development for businesses in Aba: product catalogues, online shops and enquiry flows for makers, traders and manufacturers.",
    h1: "Websites for Aba’s makers, traders and manufacturers.",
    lede: "codeAlchemy designs and builds websites for businesses in Aba, Abia State, from garment and footwear makers to wholesalers and growing online shops. We focus on showing your products clearly and making it easy for buyers to order or reach you.",
    intro: [
      "Aba is widely known for its manufacturing, especially garments, footwear and leather goods. Much of that quality never reaches buyers outside the market because the business has no clear online presence beyond a social media page.",
      "A proper website gives a maker or trader a catalogue that works around the clock, a way to take bulk and retail orders, and a credible page to send to a customer in Lagos, Abuja or abroad.",
    ],
    industriesHeading: "Who we build for in Aba.",
    industries: [
      {
        title: "Garment and fashion makers",
        text: "Lookbooks and product catalogues that show your range, with order and enquiry options for both retail and bulk buyers.",
      },
      {
        title: "Footwear and leather goods",
        text: "Clean product pages with sizes, finishes and fast-loading photos, so buyers can compare before they message you.",
      },
      {
        title: "Wholesalers and distributors",
        text: "Catalogues and enquiry flows that make trade ordering simple for repeat buyers.",
      },
      {
        title: "Online sellers",
        text: "Online stores with WhatsApp and payment options for customers outside Abia State.",
      },
    ],
    searchNote:
      "Buyers looking for products made in Aba, or for a supplier in Abia, often compare several sellers within minutes. Product pages with clear photos, details and a fast way to enquire give you a real advantage over a business that only posts on social media.",
    related: ["umuahia", "owerri", "uyo", "port-harcourt"],
    faqs: [
      {
        question: "Can you build an online shop for a garment or footwear business in Aba?",
        answer:
          "Yes. We build product catalogues and online stores with clear photography, size and variant options, and ordering that works through checkout, WhatsApp or both.",
      },
      {
        question: "Can customers order in bulk through the website?",
        answer:
          "Yes. We can add a wholesale enquiry flow or minimum-quantity ordering alongside normal retail checkout.",
      },
      {
        question: "Do we need a website if we already sell on Instagram and WhatsApp?",
        answer:
          "Social media is excellent for reaching people. A website gives you a permanent catalogue, shows up on Google and builds trust with buyers who don’t know you yet. Most of our clients use both together.",
      },
    ],
    updated: UPDATED,
  },

  // ───────────────────────── Umuahia ─────────────────────────
  {
    slug: "umuahia",
    city: "Umuahia",
    state: "Abia State",
    region: "South East",
    title: "Web Designer in Umuahia, Abia State | codeAlchemy",
    description:
      "codeAlchemy builds clear, credible websites for businesses, schools and professionals in Umuahia, Abia State, so local customers can find and trust you.",
    h1: "Clear, credible websites for Umuahia businesses.",
    lede: "codeAlchemy builds websites for businesses, institutions and professionals in Umuahia, Abia State. We make sure people searching for what you offer can find you, trust you and get in touch.",
    intro: [
      "Umuahia is the capital of Abia State, and its economy reaches across public services, education, agriculture and a growing mix of local shops and professional practices. Many of these still depend on word of mouth, so a clear online presence can set a business apart quickly.",
      "In a smaller city there is usually less competition for local search terms. A well-built website with accurate local information has a better chance of showing up here than it would in a crowded market like Lagos.",
    ],
    industriesHeading: "Who we build for in Umuahia.",
    industries: [
      {
        title: "Professional practices",
        text: "Law firms, accountants, consultants and clinics that need a site that explains what they do and makes contact easy.",
      },
      {
        title: "Schools and training centres",
        text: "Admissions information, programmes and contact details that parents and students can find in seconds.",
      },
      {
        title: "Agribusiness and processing",
        text: "Product and supplier pages that help farms and processors reach buyers beyond Abia State.",
      },
      {
        title: "Local shops and services",
        text: "Simple, fast sites with your location, hours and a WhatsApp button, so nearby customers can reach you.",
      },
    ],
    searchNote:
      "In a smaller city, “near me” searches matter a lot. We make sure your address, phone number, opening hours and services are the same on your website and your Google Business Profile, so Google knows exactly where you are and what you do.",
    related: ["aba", "owerri", "enugu", "awka"],
    faqs: [
      {
        question: "Do you work with small local businesses in Umuahia?",
        answer:
          "Yes. Many of the businesses we talk to are small and owner-led. We scope the project to what you need now and build it so it can grow later.",
      },
      {
        question: "What do I need to get started?",
        answer:
          "A short description of what you do, your logo if you have one, a few photos and the questions customers usually ask you. We guide you through the rest.",
      },
      {
        question: "Is a website worth it if my customers come by referral?",
        answer:
          "Often, yes. Referred customers still look you up before they call. A clear website confirms they’re in the right place and helps people who weren’t referred to find you too.",
      },
    ],
    updated: UPDATED,
  },

  // ───────────────────────── Uyo ─────────────────────────
  {
    slug: "uyo",
    city: "Uyo",
    state: "Akwa Ibom State",
    region: "South South",
    title: "Web Designer in Uyo, Akwa Ibom State | codeAlchemy",
    description:
      "Website design and development for businesses in Uyo, Akwa Ibom: hotels, event venues, corporate service companies, property firms and growing brands.",
    h1: "Websites for Uyo’s growing business community.",
    lede: "codeAlchemy designs and builds websites for businesses in Uyo, Akwa Ibom State: hotels and event venues, oil and gas service companies, property firms and growing local brands.",
    intro: [
      "Uyo, the capital of Akwa Ibom State, is a fast-growing city with a lively hospitality and events scene and a business community closely tied to the state’s oil and gas sector.",
      "Companies serving that community need websites that look credible to corporate clients and are just as easy to use on a phone for everyday customers. We build for both.",
    ],
    industriesHeading: "Who we build for in Uyo.",
    industries: [
      {
        title: "Corporate and oil and gas services",
        text: "Company profiles, service pages and capability information that give procurement teams and partners confidence.",
      },
      {
        title: "Hotels and event venues",
        text: "Rooms, halls, galleries and enquiry or booking flows that make it easy to plan an event with you.",
      },
      {
        title: "Real estate and construction",
        text: "Project pages, listings and clear contact routes for developers, agents and contractors.",
      },
      {
        title: "Retail, fashion and beauty",
        text: "Catalogues and ordering that connect to WhatsApp, so customers can go from browsing to buying in one conversation.",
      },
    ],
    searchNote:
      "Corporate buyers in Uyo often check a company’s website before they respond to a proposal. A clear services page, company details and fast loading on mobile networks help you pass that first check.",
    related: ["port-harcourt", "aba", "owerri", "umuahia"],
    faqs: [
      {
        question: "Can you build a website for an oil and gas service company in Uyo?",
        answer:
          "Yes. We build corporate websites that present your services, certifications and contact details clearly, and load quickly for visitors on any connection.",
      },
      {
        question: "Do you build websites for hotels and event venues in Uyo?",
        answer:
          "Yes. We design hotel and venue sites around photography, rooms or halls, and a simple enquiry or booking flow.",
      },
      {
        question: "Can the website take bookings or enquiries directly?",
        answer:
          "Yes. We can add enquiry forms, WhatsApp buttons and booking requests, depending on how you prefer to receive them.",
      },
    ],
    updated: UPDATED,
  },

  // ───────────────────────── Awka ─────────────────────────
  {
    slug: "awka",
    city: "Awka",
    state: "Anambra State",
    region: "South East",
    title: "Web Designer in Awka, Anambra State | codeAlchemy",
    description:
      "codeAlchemy builds fast, well-structured websites for businesses, schools and professionals in Awka, Anambra State, so people searching locally can find you.",
    h1: "Web design for Awka businesses and institutions.",
    lede: "codeAlchemy builds fast, well-structured websites for businesses, schools and professionals in Awka, Anambra State, so people searching in Awka can find you and understand what you do.",
    intro: [
      "Awka is the capital of Anambra State and home to a large student and academic community around Nnamdi Azikiwe University, alongside government offices, professional firms and growing retail.",
      "That mix means many different customers: students looking for services, institutions looking for suppliers and families looking for professionals they can trust.",
    ],
    industriesHeading: "Who we build for in Awka.",
    industries: [
      {
        title: "Schools and training providers",
        text: "Programme details, admissions information and clear contact routes for students and parents.",
      },
      {
        title: "Professional services",
        text: "Websites for lawyers, consultants, clinics and accountants that explain what you do and make it easy to book a conversation.",
      },
      {
        title: "Creatives and agencies",
        text: "Portfolios for photographers, designers and studios that show your best work first.",
      },
      {
        title: "Property and construction",
        text: "Project galleries, listings and enquiry forms for developers, agents and builders.",
      },
    ],
    searchNote:
      "Students and newcomers search constantly for services in a new city. Showing up with a clear page, accurate map details and a quick way to message you wins their attention early.",
    related: ["owerri", "enugu", "umuahia", "aba"],
    faqs: [
      {
        question: "Can you build a website for a school or training centre in Awka?",
        answer:
          "Yes. We build school and training sites with programme pages, admissions information and easy contact options for parents and students.",
      },
      {
        question: "Can you design a portfolio website for a creative in Awka?",
        answer:
          "Yes. We design image-led portfolios that load quickly and present projects as stories, with a clear way for clients to get in touch.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "Most projects take between four and eight weeks, depending on scope, content readiness and how quickly feedback comes back. We agree a timeline with you before we begin.",
      },
    ],
    updated: UPDATED,
  },

  // ───────────────────────── Port Harcourt ─────────────────────────
  {
    slug: "port-harcourt",
    city: "Port Harcourt",
    state: "Rivers State",
    region: "South South",
    title: "Web Designer in Port Harcourt, Rivers State | codeAlchemy",
    description:
      "Website design and development for Port Harcourt businesses: corporate sites, hospitality, real estate and logistics, built for credibility and enquiries.",
    h1: "Websites for Port Harcourt businesses that compete seriously.",
    lede: "codeAlchemy builds websites for businesses in Port Harcourt, Rivers State, including hospitality, real estate, logistics and corporate service companies. We design for credibility first and enquiries second.",
    intro: [
      "Port Harcourt is the commercial centre of Rivers State, shaped by the oil and gas industry, a large professional population and a busy hospitality scene. Competition for local search terms is real here.",
      "Standing out means a website that loads fast, looks credible to corporate clients and makes it easy for everyday customers to call or message.",
    ],
    industriesHeading: "Who we build for in Port Harcourt.",
    industries: [
      {
        title: "Oil and gas and corporate services",
        text: "Company websites that present your services, standards and team clearly to clients and procurement teams.",
      },
      {
        title: "Hospitality and lounges",
        text: "Venue sites with menus, galleries and reservation or enquiry options that work on a phone.",
      },
      {
        title: "Real estate",
        text: "Listings, location pages and viewing requests for agents and developers working across the city.",
      },
      {
        title: "Logistics and supply",
        text: "Service pages, coverage information and quote request forms for freight, logistics and supply companies.",
      },
    ],
    searchNote:
      "Competition is higher here than in smaller cities, so one generic page rarely wins. We build separate pages for each service you offer, which gives you a better chance of appearing for the specific searches your customers make.",
    related: ["uyo", "aba", "owerri", "enugu"],
    howWeWork: "Remote by default: calls, WhatsApp and shared previews",
    faqs: [
      {
        question: "Do you work with Port Harcourt clients remotely?",
        answer:
          "Yes. Most projects run through calls, WhatsApp and shared previews, so you can review progress and give feedback without us being in the same room.",
      },
      {
        question: "Can you build a corporate website for a service company?",
        answer:
          "Yes. We build corporate sites with clear service pages, company details and a contact flow that makes a good impression on clients and procurement teams.",
      },
      {
        question: "How hard is it to rank on Google in Port Harcourt?",
        answer:
          "Broad searches such as “web designer in Port Harcourt” are competitive. Specific ones, such as a particular service in a particular area, are easier to win first. We focus there, and no honest agency can guarantee a position.",
      },
    ],
    updated: UPDATED,
  },

  // ───────────────────────── Enugu ─────────────────────────
  {
    slug: "enugu",
    city: "Enugu",
    state: "Enugu State",
    region: "South East",
    title: "Web Designer in Enugu, Enugu State | codeAlchemy",
    description:
      "codeAlchemy builds websites for Enugu businesses, schools, clinics and property firms: fast, clear and built to be found on Google.",
    h1: "Websites for Enugu businesses, built to be found.",
    lede: "codeAlchemy designs and builds websites for businesses in Enugu: property firms, schools, clinics, restaurants and shops. Every site is fast on a phone, clear about what you offer and structured so search engines can index it.",
    intro: [
      "Enugu, the capital of Enugu State and often called the Coal City, is a major commercial and educational centre in the South East, with a large student population, many professionals and an active property market.",
      "That mix creates steady demand for clear online information: places to study, shop, eat, rent and find services. A business that answers those questions well online gets noticed.",
    ],
    industriesHeading: "Who we build for in Enugu.",
    industries: [
      {
        title: "Real estate",
        text: "Searchable listings, location pages and enquiry forms for agents and developers working across the city.",
      },
      {
        title: "Education and training",
        text: "Schools, tutorial centres and training providers with clear programme pages and admissions information.",
      },
      {
        title: "Clinics and professional practices",
        text: "Trustworthy, easy-to-navigate sites for clinics, law firms and consultancies, with simple ways to book or enquire.",
      },
      {
        title: "Restaurants and retail",
        text: "Menus, catalogues and ordering that connect to WhatsApp for customers who prefer to message first.",
      },
    ],
    searchNote:
      "People in Enugu often search by neighbourhood as well as by service. We build location and service pages so your business can appear for the specific searches your customers actually make.",
    related: ["awka", "umuahia", "owerri", "aba"],
    faqs: [
      {
        question: "Can you build a real estate website for an Enugu agency?",
        answer:
          "Yes. We build listing sites with filters, property pages and viewing requests, plus an admin area so your team can manage listings without a developer.",
      },
      {
        question: "Do you work with clinics and other professional practices?",
        answer:
          "Yes. We design sites that explain your services clearly, show who you are and make it easy for people to book or get in touch.",
      },
      {
        question: "Will you help us get set up on Google Maps?",
        answer:
          "Yes. We can set up and manage your Google Business Profile so it matches your website, which helps local customers find you.",
      },
    ],
    updated: UPDATED,
  },

  // ───────────────────────── Lagos ─────────────────────────
  {
    slug: "lagos",
    city: "Lagos",
    state: "Lagos State",
    region: "South West",
    title: "Web Designer in Lagos, Nigeria | codeAlchemy",
    description:
      "Website design and development for Lagos businesses and startups: fast, distinctive sites with clear offers and pages built around what customers search for.",
    h1: "Websites for Lagos businesses that need to stand out.",
    lede: "codeAlchemy designs and builds websites for Lagos businesses and startups. We work remotely with Lagos clients and focus on speed, clarity and pages built around the things your customers actually search for.",
    intro: [
      "Lagos is Nigeria’s largest commercial city, with the country’s densest concentration of startups, agencies, retailers and service providers. For almost any service you can name, there are dozens of competitors a search away.",
      "In that environment a website needs more than good looks. It needs a clear offer, fast loading on mobile data and pages that speak directly to the specific customer you want.",
    ],
    industriesHeading: "Who we build for in Lagos.",
    industries: [
      {
        title: "Startups and product companies",
        text: "Marketing sites and product pages that explain what you do in seconds and give visitors one clear next step.",
      },
      {
        title: "E-commerce and retail",
        text: "Online stores built for speed on mobile, with payment and WhatsApp options Lagos customers expect.",
      },
      {
        title: "Real estate",
        text: "Listing sites and area pages for agents and developers across the Island and the Mainland.",
      },
      {
        title: "Agencies and professional services",
        text: "Sharp, credible websites for consultancies, studios and firms that win work on reputation.",
      },
    ],
    searchNote:
      "Broad searches like “web designer in Lagos” are among the most competitive in the country. For most businesses the better route is specific: a particular service, a particular part of the city, and pages that answer exactly what that customer is asking.",
    related: ["abuja", "port-harcourt", "enugu", "owerri"],
    howWeWork: "Remote by default: calls, WhatsApp and shared previews",
    faqs: [
      {
        question: "Can you work with a Lagos business if you’re not based in Lagos?",
        answer:
          "Yes. Most projects run through calls, WhatsApp and shared previews, so location rarely changes how smoothly a project goes.",
      },
      {
        question: "Do you work with startups?",
        answer:
          "Yes. We build clear marketing sites and product pages for startups, and we scope the work around what you need to launch, with room to grow.",
      },
      {
        question: "Do you handle both design and development?",
        answer:
          "Yes. The people who plan and design your site also build and look after it, so nothing gets lost between design and code.",
      },
    ],
    updated: UPDATED,
  },

  // ───────────────────────── Abuja ─────────────────────────
  {
    slug: "abuja",
    city: "Abuja",
    state: "Federal Capital Territory",
    region: "North Central",
    title: "Web Designer in Abuja, FCT | codeAlchemy",
    description:
      "Website design and development for Abuja firms, consultancies, NGOs and brands: credible, clear sites that explain what you do and who you do it for.",
    h1: "Websites for Abuja organisations, firms and brands.",
    lede: "codeAlchemy builds websites for businesses, consultancies and organisations in Abuja. We work remotely and focus on credibility, clarity and making it easy for the right people to contact you.",
    intro: [
      "Abuja is the federal capital, home to government agencies, embassies, NGOs, consultancies and a large professional workforce. Customers and partners here often judge an organisation by its website before they ever call.",
      "A website in Abuja needs to look credible, say clearly what you do and who you do it for, and work well for both corporate and personal customers.",
    ],
    industriesHeading: "Who we build for in Abuja.",
    industries: [
      {
        title: "Consultancies and professional firms",
        text: "Websites that present your expertise, your team and your services in a way decision-makers trust.",
      },
      {
        title: "NGOs and non-profits",
        text: "Clear sites that explain your mission, show your impact and make it simple to partner, donate or get involved.",
      },
      {
        title: "Real estate and construction",
        text: "Project pages, listings and enquiry forms for developers, agents and contractors.",
      },
      {
        title: "Hospitality and events",
        text: "Venue and hotel sites with galleries, details and a simple way to enquire.",
      },
    ],
    searchNote:
      "Partnership and procurement searches often start with a company name or a specific service. A clear services page, company details and a contact page that works help you pass that first check.",
    related: ["lagos", "enugu", "port-harcourt", "yola"],
    howWeWork: "Remote by default: calls, WhatsApp and shared previews",
    faqs: [
      {
        question: "Do you build websites for NGOs and non-profits in Abuja?",
        answer:
          "Yes. We design clear, accessible sites that explain your mission, share your work and give supporters and partners an easy way to reach you.",
      },
      {
        question: "Can you work with an Abuja team remotely?",
        answer:
          "Yes. We run projects through calls, WhatsApp and shared previews, and agree a timeline and feedback routine at the start.",
      },
      {
        question: "Can you redesign our existing organisation website?",
        answer:
          "Yes. We review what works, keep the content and search visibility worth keeping, and rebuild the rest so it’s clearer and faster.",
      },
    ],
    updated: UPDATED,
  },

  // ───────────────────────── Yola ─────────────────────────
  {
    slug: "yola",
    city: "Yola",
    state: "Adamawa State",
    region: "North East",
    title: "Web Designer in Yola, Adamawa State | codeAlchemy",
    description:
      "codeAlchemy builds fast, lightweight websites for businesses, schools and organisations in Yola, Adamawa State, built to load well on any connection.",
    h1: "Websites for businesses and organisations in Yola.",
    lede: "codeAlchemy builds websites for businesses, schools and organisations in Yola, Adamawa State, so you can reach customers and partners well beyond your immediate area.",
    intro: [
      "Yola is the capital of Adamawa State and a regional centre in the North East, with universities, trade, agriculture and organisations working across the region.",
      "Many businesses and organisations here still have little or no website, so a clear, fast site can give you credibility with customers and partners elsewhere in Nigeria and abroad.",
    ],
    industriesHeading: "Who we build for in Yola.",
    industries: [
      {
        title: "NGOs and development organisations",
        text: "Websites that explain your programmes and impact clearly for donors, partners and the communities you serve.",
      },
      {
        title: "Schools and training",
        text: "Programme details, admissions information and contact options that families can find easily.",
      },
      {
        title: "Agribusiness and trade",
        text: "Product and supplier pages that help you reach buyers in other states.",
      },
      {
        title: "Local retail and services",
        text: "Simple, fast sites with your location, hours and a WhatsApp button for nearby customers.",
      },
    ],
    searchNote:
      "Mobile data can be slow or costly, so lightweight pages matter more than elaborate effects. We build lean, fast sites that load well on a phone, including on slower connections.",
    related: ["abuja", "port-harcourt", "lagos", "enugu"],
    howWeWork: "Remote by default: calls, WhatsApp and shared previews",
    faqs: [
      {
        question: "Will the website work well on slow connections?",
        answer:
          "Yes. We build lean pages with optimised images and minimal unnecessary code, so they load well on phones and slower networks.",
      },
      {
        question: "Do you work with organisations in Yola remotely?",
        answer:
          "Yes. We run projects through calls, WhatsApp and shared previews, and agree a clear timeline and way of working at the start.",
      },
      {
        question: "Can we manage the content ourselves after launch?",
        answer:
          "Yes. We build a simple dashboard so your team can update pages and posts without a developer, and we walk you through it at handover.",
      },
    ],
    updated: UPDATED,
  },
];

// Every state is represented by its capital city, plus the extra cities above
// (Aba, Port Harcourt, Lagos, Abuja and so on). The regional files live in
// content/locations-data/.
export const LOCATIONS: Location[] = [
  ...CORE_LOCATIONS,
  ...SOUTH_EAST,
  ...SOUTH_SOUTH,
  ...SOUTH_WEST,
  ...NORTH_CENTRAL,
  ...NORTH_WEST,
  ...NORTH_EAST,
];

// Cities linked from the site-wide footer. The /web-designer-in hub page links to all of them.
export const FOOTER_LOCATION_SLUGS = [
  "owerri",
  "port-harcourt",
  "lagos",
  "abuja",
  "enugu",
  "aba",
  "uyo",
  "kano",
  "ibadan",
  "kaduna",
  "benin-city",
  "calabar",
];

export const FOOTER_LOCATIONS: Location[] = FOOTER_LOCATION_SLUGS.map((slug) =>
  LOCATIONS.find((l) => l.slug === slug),
).filter((l): l is Location => Boolean(l));

export const getLocation = (slug: string) =>
  LOCATIONS.find((l) => l.slug === slug);
