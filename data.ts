import { portfolio } from "./portfolio";
export const email = "info@bgwt.co.in",
  phone = "+91 92829 89699",
  work: string[] = [];
export const services = [
  [
    "Content & Creative",
    "content",
    "Make them stop scrolling.",
    "We plan, shoot and manage social content around the questions your customers ask before they buy.",
    "Content strategy and planning|Social media management|Photography and videography|Reels and short-form video|Graphic and carousel design|Copywriting and storytelling|Publishing and community management|Content analytics and optimization",
    "Posting every day but getting few enquiries?",
    "We review comments and search terms, turn recurring questions into a shoot list and publish a series. We track saves, replies and enquiries to decide what to film next.",
    "Can you manage publishing too?",
    "Yes. We can coordinate the calendar, publish posts and manage community replies.",
  ],
  [
    "Performance Marketing",
    "performance",
    "Make every click count.",
    "We match Meta and Google ads to the people most likely to enquire, visit or buy.",
    "Meta Ads|Google Ads|Audience research|Lead generation|Customer acquisition|Conversion-focused creative|Campaign optimization|Performance reporting",
    "Paying for clicks that go nowhere?",
    "We define a qualified lead with your sales team, check tracking and test offers against one another. We use cost per qualified enquiry to guide the next budget decision.",
    "Can we start with one platform?",
    "Yes. Search works well for existing demand. Social can introduce your offer to a new audience.",
  ],
  [
    "Technology & AI",
    "technology",
    "Work smarter. Grow faster.",
    "We connect websites, customer records and follow-ups so your team can see what happens after a click.",
    "Website design and development|SEO support|CRM solutions|Workflow automation|AI-assisted business tools|Digital integrations|Technology consulting",
    "Losing leads between your inbox and a spreadsheet?",
    "We map a real enquiry, connect the form to your CRM and test routing with your team. We look for missed handoffs and ways to shorten response time.",
    "Can we keep our current CRM?",
    "We review its integration options first and flag any limitations before planning a change.",
  ],
  [
    "Branding & Visual Styling",
    "branding",
    "Be impossible to ignore.",
    "We give your brand a recognizable look and voice across campaigns, packaging and digital channels.",
    "Brand positioning|Visual identity|Art direction|Typography and colour systems|Creative assets|Brand guidelines|Digital brand styling",
    "Does every channel look like a different company?",
    "We compare your touchpoints, agree on positioning and test a visual direction in real formats. We document the choices so your team can keep the brand consistent.",
    "Can you build around our logo?",
    "Yes. A refresh can focus on typography, colour, imagery and usage rules.",
  ],
];
export const nav = ["Home", "Services", "Approach", "About", "Contact"],
  path = (i: number) => (i ? "/" + nav[i].toLowerCase() : "/");
export const concepts = [
  [
    "In Motion",
    "in-motion",
    "How do you show speed in a still image?",
    "A cobalt jacket cuts across a warm backdrop. Keeping the face sharp while the edges blur gives this running campaign a visual rhythm that can carry through to short films.",
  ],
  [
    "Citrus Drop",
    "citrus-drop",
    "Can a single frame communicate flavour?",
    "Cold condensation, a tilted can and a sliced lemon put the taste first. The campaign test would compare this close crop with a wider serving shot using product page visits.",
  ],
  [
    "Quiet Spaces",
    "quiet-spaces",
    "How should a portfolio guide an enquiry?",
    "This digital study gives one architectural image the full width of the screen. A short project index and a direct enquiry link keep the next step in view.",
  ],
  [
    "Common Ground",
    "common-ground",
    "Can a brand feel familiar without a wordmark?",
    "A four-point motif moves from stationery to packaging. Embossing, paper grain and two ink colours give the identity a consistent feel across different formats.",
  ],
];

export const routes = [
  ...nav.map((n, i) => [
    path(i),
    n,
    [
      "Independent creative and digital marketing agency in Guwahati, Assam.",
      "Explore social media marketing in Assam, paid campaigns, branding and web development.",
      "See how we connect creative work to customer actions.",
      "Meet the independent creative agency in Guwahati behind BGWT.",
      "Start a project with BGWT Marketing in Guwahati.",
    ][i],
  ]),
  ["/privacy", "Privacy Policy", "How BGWT handles your project enquiry."],
  ...services.map((s) => ["/services/" + s[1], s[0], s[3]]),
  [
    "/projects",
    "Projects",
    "Explore BGWT client projects, campaigns and social creative.",
  ],
  ...concepts.map(([name, slug, desc]) => ["/projects/" + slug, name, desc]),
  [
    "/case-studies",
    "Case studies",
    "Five campaigns from the brief to the results.",
  ],
  ...portfolio.map((x) => ["/projects/" + x.slug, x.name, x.headline]),
];
export const journey = [
  "Get seen.|Reach the right audience with a campaign built around one clear idea.",
  "Get remembered.|Repeat a recognizable story across social posts, search and your website.",
  "Get chosen.|Give interested customers a clear reason and an easy way to act.",
  "Get better.|Trace enquiries back to the creative and improve the next campaign.",
];
export const processSteps = [
  "Discover & strategize|Agree on your audience, positioning and business goals together.",
  "Plan|Build the calendar, campaign concepts and production schedule.",
  "Create|Shoot, design and edit the work for your review.",
  "Execute|Publish content and coordinate campaign launches.",
  "Measure|Share a report on customer actions and costs.",
  "Optimize|Discuss the findings and agree on the next test.",
];
export const faq = [
  "What services does BGWT Marketing provide?|We offer content creation, social media management, performance marketing, branding, website development and AI support.",
  "Can I hire BGWT for an individual service?|Yes. Start with the part of your business that needs attention first.",
  "Do you offer ongoing marketing support?|Yes, we work on focused projects and ongoing campaigns.",
  "How do you measure marketing performance?|We agree on the business outcome first, then track relevant actions such as qualified enquiries, bookings or sales.",
  "Can you manage both Meta and Google Ads?|Yes. We plan, run and optimize campaigns on both platforms.",
  "Can you help with websites, CRM and AI automation?|Yes. We can connect your site, CRM and follow-up workflows.",
  "How much does it cost to work with BGWT?|Pricing depends on your objectives, business requirements and project scope.",
  "How do we get started?|Send a project enquiry with your goal and current challenge. We’ll discuss priorities and scope with you.",
];
export function track(name: string) {
  window.dispatchEvent(new CustomEvent("bgwt", { detail: name }));
}

export const testimonials = [
  {
    client: "RR Construction",
    quote:
      "We started by showing people how we build. Within a month, we were getting enquiries every day and had signed a new client.",
    author: "Roshan, Owner RR Construction",
  },
  {
    client: "Poptales",
    quote:
      "The follow-up calls made the difference. We could take a question on social media all the way to a custom order, and the channel brought in over ₹3 lakh a month.",
    author: "Jayanta, CEO of Poptales",
  },
];
