/* ============================================================
   UVIG SITE CONTENT
   The built-in content for events, research, team and more.
   Day-to-day edits happen at /admin (see ADMIN_SETUP.md); anything
   saved there replaces the matching list below on page load.
   This file is the fallback and what "Reset to original" restores.
   ============================================================ */

// ---------- UPCOMING EVENTS (2026/27 season) ----------
// Add new events to the top or bottom — order doesn't matter,
// the site sorts by date automatically.
const UVIG_UPCOMING = [
  {
    id: "kickoff-longship",
    title: "Kickoff Event With Longship Investment Club",
    dateDisplay: "September 23",
    isoDate: "2026-09-23",
    time: "6:00 PM",
    venue: "McKinnon Building, Room 150",
    partner: "Longship Investment Club",
    speakers: "UVIG & Longship Exec(s)",
    blurb: "Season kickoff co-hosted with Longship Investment Club: mentorship and career exploration in finance. Open to all students.",
    status: "confirmed",
    cardStyle: "flyer",
    flyer: "flyer-kickoff-2026.jpg"
  },
  {
    id: "girls-that-invest-wealth-panel",
    title: "UVIG x Girls That Invest: Wealth Management Panel",
    dateDisplay: "October 28",
    isoDate: "2026-10-28",
    time: "6:00 PM",
    venue: "Hickman Building, Room 105",
    venuePhotos: ["photo-hickman-105.jpg"],
    partner: "UVic Girls That Invest",
    speakers: "4 wealth management professionals from Victoria",
    blurb: "Co-hosted with UVic Girls That Invest: four Victoria wealth management professionals on how they built their careers and how students can get started. No finance background required.",
    status: "confirmed",
    // Shown on the Events page "Past events" grid once the date has passed.
    pastTag: "Panel",
    pastBlurb: "Co-hosted with UVic Girls That Invest and Raymond James: four Victoria wealth management professionals on breaking into the industry, followed by Q&A and networking.",
    pastPhotos: ["photo-wm-poster.jpg", "photo-wm-speakers.jpg", "photo-wm-panel.jpg"],
    pastSpeakers: [
      "Amanda Dumitru: Senior Wealth Advisor, IG Wealth Management",
      "April Dorey Hartwig: Senior Wealth Manager, Raymond James",
      "Chelsey Rossner: Associate Branch Manager, RBC Dominion Securities",
      "Sybil Verch: Senior Wealth Advisor, Raymond James"
    ]
  },
  {
    id: "finance-social",
    title: "UVIG Finance Social",
    dateDisplay: "November 25",
    isoDate: "2026-11-25",
    time: "7:00 PM to 10:00 PM",
    venue: "The Rack Bistro, 1550 Cedar Hill Cross Rd",
    partner: "TBD",
    speakers: "N/A",
    blurb: "Close out the term with fellow finance students at The Rack on Wing Wednesday. All ages welcome. Bring a friend.",
    status: "confirmed",
    venuePhotos: ["photo-rack-bistro-1.jpg", "photo-rack-bistro-2.jpg"],
    flyer: "flyer-finance-social-2026.jpg",
    rsvpUrl: "https://docs.google.com/forms/d/e/1FAIpQLSf2Tp7Onl-sN5sNHSdYLKuww5WO8WOaBlps0gamAz1QGYbTOw/viewform"
  },
  {
    id: "asset-management-panel",
    title: "UVIG Asset Management Panel",
    dateDisplay: "December 2",
    isoDate: "2026-12-02",
    time: "6:00 PM to 7:30 PM",
    venue: "David Strong Building, C118",
    partner: "TBD",
    speakers: "N/A",
    blurb: "Four Victoria asset management professionals on how they got started and how to break in, then Q&A and networking. Pizza and soft drinks on us.",
    status: "confirmed",
    flyer: "flyer-asset-management-panel.jpg",
    rsvpUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdA5UH760fX1XTs5FFBaBq8x5zJ5ojy_Eb78YWlhJDnmFr4Ew/viewform",
    // Shown on the Events page "Past events" grid once the date has passed.
    pastTag: "Panel",
    pastSpeakers: [
      "Jade Prezeau: Senior Analyst, Private Debt, BCI",
      "Carter MacLean: Investment Associate, Real Estate, Westerkirk Capital",
      "Mac Costigan: Investment Associate, Westerkirk Capital",
      "Harld Seleman: Active Equities, Vancity Investment Management"
    ]
  }
];
// "status: confirmed" events get the full treatment (calendar add, top billing).
// "status: planned" events show as a lighter "not yet confirmed" preview —
// flip to "confirmed" once a date/venue is locked in.

// ---------- PAST EVENTS (selected highlights) ----------
// Pulled from the club's Instagram history. Exact years weren't
// legible on every poster, so isoDate is approximate / omitted
// where unclear — safe to correct these once you know the year.
const UVIG_PAST = [
  {
    title: "Longship Investment Club & Career Paths in Finance",
    dateDisplay: "September 15",
    venue: "McKinnon 150",
    tag: "Kickoff",
    blurb: "Season kickoff co-hosted with Longship Investment Club: mentorship, guidance and career exploration in finance.",
    photos: ["photo-longship-1.jpg", "photo-longship-2.jpg"]
  },
  {
    title: "Exploring Careers in Financial Services",
    dateDisplay: "September 24",
    venue: "DSB C125",
    tag: "Panel",
    blurb: "A panel discussion hosted with UVic Women in Finance featuring insights from UVic alumni."
  },
  {
    title: "Breaking into Asset Management",
    dateDisplay: "October 21",
    venue: "DSB C108",
    tag: "Panel",
    blurb: "UVic alumni in asset management shared career journeys and advice on portfolio management and research."
  },
  {
    title: "Annual Finance Networking Event",
    dateDisplay: "October 23",
    venue: "David Strong Building C118",
    tag: "Networking",
    blurb: "A full evening of panelist Q&A and networking with Victoria finance professionals."
  },
  {
    title: "Professional Development Workshop",
    dateDisplay: "October 26",
    venue: "David Strong Building C130",
    tag: "Workshop",
    blurb: "Skills-focused workshop session for members."
  },
  {
    title: "UVIG x CSS Finance Lunch",
    dateDisplay: "October 27 & February 24",
    venue: "Michele Pujol Room, SUB",
    tag: "Partner event",
    blurb: "A recurring networking lunch with the Commerce Students' Society and finance professionals.",
    speakers: ["Shaun Rosson, CFP: IG Wealth Management"],
    photos: ["photo-css-lunch-1.jpg", "photo-css-lunch-2.jpg"]
  },
  {
    title: "People in Finance Social",
    dateDisplay: "November 6",
    venue: "Maude Hunter's Pub",
    tag: "Social",
    blurb: "A relaxed chance to meet fellow finance students and AIMC/APMP alumni.",
    photos: ["photo-finance-social-1.jpg", "photo-finance-social-2.jpg"]
  },
  {
    title: "Asset Management Panel",
    dateDisplay: "November 24",
    venue: "David Strong Building C118",
    tag: "Panel",
    blurb: "Four asset management and investment professionals shared their stories. Open to everyone.",
    speakers: [
      "James Alder, CFA: Portfolio Manager, Westerkirk Capital",
      "Ian Johnson, CFA: Director of Investments, Victoria Foundation",
      "Mac Costigan: Analyst, Alternative Investments, Westerkirk Capital",
      "Hayden Ford, CFA: Senior Associate, Derivatives, BCI"
    ]
  },
  {
    title: "UVic Alumni in Finance Panel",
    dateDisplay: "December 5",
    venue: "Virtual",
    tag: "Panel",
    blurb: "A virtual panel connecting current students with UVic alumni now working across finance."
  },
  {
    title: "Interview Prep & Interview Essentials Series",
    dateDisplay: "January 15 – February 14",
    venue: "Zoom / DSB",
    tag: "Workshop series",
    blurb: "Behavioral prep, technical prep and a mock-interview clinic ahead of internship season."
  },
  {
    title: "Gateway to Venture Capital (adVENTURE Series)",
    dateDisplay: "February 11",
    venue: "DSB C103",
    tag: "Partner event",
    blurb: "A hands-on pitch-style fund management challenge and Q&A with industry leaders, with CVCA."
  },
  {
    title: "UVIG Stock Picking Competition",
    dateDisplay: "February 15 – February 14",
    venue: "Club-wide",
    tag: "Competition",
    blurb: "Annual portfolio challenge. 2024–25 winner Marcus Jensen posted a ~110% return, ending value $209,940.69.",
    highlight: true
  },
  {
    title: "WSO Q&A Session with Patrick Curtis",
    dateDisplay: "Friday",
    venue: "Virtual",
    tag: "Partner event",
    blurb: "Q&A with the Wall Street Oasis CEO and the launch of UVIG's member partnership: bootcamps, Bloomberg access and course discounts.",
    speakers: ["Patrick Curtis: CEO, Wall Street Oasis"]
  },
  {
    title: "Wealth Management Panel",
    dateDisplay: "April 2",
    venue: "David Strong Building C118",
    tag: "Panel",
    blurb: "Learn from and network with wealth management professionals from TD, RBC and Scotiabank."
  }
];

// ---------- EQUITY REPORTS (Latest coverage) ----------
// Placeholder until the real report titles from last year's Brightspace
// archive are dropped in here. Each needs: title, sector, and optionally
// a link once reports have a real destination.
const UVIG_REPORTS = [
  {
    title: "Sector Report: Consumer Staples",
    sector: "Consumer Staples",
    authors: "Owen Harrington, Maia Bell, Carter Guerin & Mariah Luzon",
    date: "November 2026",
    blurb: "The defensive $5.0T consumer staples sector: steady demand against rising costs, tariffs and rates. Covers General Mills, Coca-Cola, P&G and Costco.",
    pdf: "report-consumer-staples-2026.pdf",
    cover: "report-cover-consumer-staples-2026.jpg",
    pdfCover: "report-page-consumer-staples-2026.jpg",
    coverArt: "report-art-consumer-staples-2026.jpg",
    isNew: true
  },
  {
    title: "Sector Report: Healthcare",
    sector: "Healthcare",
    authors: "Kavin Bawa, Émilie Doyon, Jonathan Khoo & Peter Mikulash",
    date: "October 2025",
    blurb: "Healthcare growth drivers: AI in clinical care and an aging population. Covers J&J, Roche, UnitedHealth and Medtronic.",
    pdf: "report-healthcare-2025.pdf",
    cover: "report-cover-healthcare-2025.jpg",
    pdfCover: "report-page-healthcare-2025.jpg",
    coverArt: "report-art-healthcare-2025.jpg"
  },
  {
    title: "Sector Report: Transportation",
    sector: "Transportation",
    authors: "Kavin Bawa, Émilie Doyon, Jonathan Khoo & Peter Mikulash",
    date: "November 2025",
    blurb: "The $8.54T global transportation sector: freight, sustainability and digitization. Covers Delta, Maersk and CN Rail.",
    pdf: "report-transportation-2025.pdf",
    cover: "report-cover-transportation-2025.jpg",
    pdfCover: "report-page-transportation-2025.jpg",
    coverArt: "report-art-transportation-2025.jpg"
  },
  {
    title: "Sector Report: Consumer Discretionary",
    sector: "Consumer Discretionary",
    authors: "Kavin Bawa, Émilie Doyon, Jonathan Khoo & Peter Mikulash",
    date: "September 2025",
    blurb: "The $13.66T consumer discretionary market: digitization and sustainability. Covers Amazon, McDonald's, Nike and Tesla.",
    pdf: "report-consumer-discretionary-2025.pdf",
    cover: "report-cover-consumer-discretionary-2025.jpg",
    pdfCover: "report-page-consumer-discretionary-2025.jpg",
    coverArt: "report-art-consumer-discretionary-2025.jpg"
  }
];

// ---------- JOIN QUIZ: areas of finance/investing interest ----------
// Draft reframe per Will's request — "what areas of finance/investing
// interest you" with careers listed, rather than activity checkboxes.
// Flagged as a draft for review — swap wording freely.
const UVIG_INTERESTS = [
  { area: "Equity & Public Markets", careers: "Equity research, asset management, portfolio management" },
  { area: "Investment Banking & Corporate Finance", careers: "M&A, capital markets, corporate development" },
  { area: "Wealth & Private Client", careers: "Wealth advisory, financial planning" },
  { area: "Venture Capital & Private Equity", careers: "VC analyst, PE associate" },
  { area: "Trading & Derivatives", careers: "Sales & trading, quantitative trading" },
  { area: "Just here for the newsletter & events", careers: "Keep me in the loop" }
];

// ---------- FIRMS & PARTNERS represented at past events ----------
const UVIG_FIRMS = [
  "BCI", "TD", "RBC Dominion Securities", "Scotiabank", "CIBC Capital Markets",
  "Connor, Clark & Lunn Private Capital", "Westerkirk Capital",
  "Wall Street Oasis", "CVCA", "Victoria Foundation",
  "Raymond James", "IG Wealth Management", "Vancity Investment Management",
  "Island Savings", "FWCU", "Emend", "inBC", "Emmertech"
];

// ---------- SPEAKERS who have joined past events ----------
// Grouped by category, sorted alphabetically by first name within each —
// full list supplied by George Murray (Co-President), replacing the
// shorter earlier version.
const UVIG_SPEAKERS = [
  {
    category: "Asset Management & Institutional Investing",
    people: [
      { name: "Alicia Armstrong, CFA", role: "Associate Portfolio Manager, Global, BCI" },
      { name: "Amy McTavish", role: "ESG, BCI" },
      { name: "Hayden Ford, CFA", role: "Senior Associate, Derivatives, BCI" },
      { name: "Ian Johnson, CFA", role: "Director of Investments, Victoria Foundation" },
      { name: "Jade Prezeau", role: "Senior Analyst, Private Debt, BCI" },
      { name: "James Alder, CFA", role: "Portfolio Manager, Westerkirk Capital" },
      { name: "Mac Costigan", role: "Analyst, Alternative Investments, Westerkirk Capital" }
    ]
  },
  {
    category: "Wealth Management & Banking",
    people: [
      { name: "Amanda Dumitru", role: "Senior Wealth Advisor, IG Wealth Management" },
      { name: "April Dorey Hartwig", role: "Senior Wealth Manager, Raymond James" },
      { name: "Chelsey Rossner", role: "Associate Branch Manager, RBC Dominion Securities" },
      { name: "Cristina Fazio, BA, CFP, CIM", role: "Associate Advisor, RBC Dominion Securities" },
      { name: "Graydon McQuibban", role: "Senior Wealth Advisor, Raymond James" },
      { name: "Harld Seleman", role: "Public Equities, Vancity Investment Management" },
      { name: "James Anderton", role: "Senior Manager, Business Performance, FWCU" },
      { name: "Jermey Hendrix", role: "Branch Manager, Island Savings" },
      { name: "Larry Wheeler", role: "Retired Associate Director, Scotiabank" },
      { name: "Lauren Minogue, CFA, CFP", role: "Wealth Advisor, Connor, Clark & Lunn Private Capital" },
      { name: "Loerna Milkert", role: "Director, Retail Banking, Island Savings" },
      { name: "Shaun Rosson, CFP", role: "IG Wealth Management" },
      { name: "Sybil Verch", role: "Senior Wealth Advisor, Raymond James" },
      { name: "Valery Heckel", role: "Equity Research Associate, CIBC Capital Markets" }
    ]
  },
  {
    category: "Venture Capital & Fintech",
    people: [
      { name: "Evan Machin", role: "inBC" },
      { name: "Patrick Curtis", role: "CEO, Wall Street Oasis" },
      { name: "Rob Russell", role: "Emmertech" },
      { name: "Todd Tessier", role: "Emend" }
    ]
  }
];

// ---------- TEAM (2026-2027) ----------
const UVIG_TEAM = {
  presidents: [
    { name: "Will Hansen", role: "Co-President", major: "BA Economics", year: "'28" },
    { name: "George Murray", role: "Co-President", major: "BCom", year: "'28" }
  ],
  board: [
    { name: "Alicia Armstrong, CFA", role: "Board Chair", firm: "Associate Portfolio Manager, BCI" },
    { name: "Sheri Love", role: "Director", firm: "UVic BCom Co-op Coordinator" },
    { name: "Elaine Yuan, CFA", role: "Director", firm: "Principal, Infrastructure and Renewable Resources, BCI" },
    { name: "Steven Fan, CFA", role: "Director", firm: "Investment Analyst, UVic Treasury" },
    { name: "Sascha Jansen-Rudan", role: "Director", firm: "Former UVIG President" }
  ],
  external: [
    { name: "Jayce Tenove", role: "Director of External", major: "BCom", year: "'28", featured: true },
    { name: "Manuel Donelly", role: "VP of Marketing", major: "BCom", year: "'27" },
    { name: "Quinn Bragagnolo", role: "VP of Events", major: "BCom", year: "'28" },
    { name: "Aliyah Minter", role: "Director of Club Relations", major: "BCom", year: "'28" }
  ],
  internal: [
    { name: "Cohen Einarson", role: "Director of Internal", major: "BCom", year: "'28", featured: true },
    { name: "Kamren Shah", role: "VP of Internal", major: "BA Economics", year: "'28" },
    { name: "Maia Bell", role: "Analyst", major: "BCom", year: "'27" },
    { name: "Mariah Luzon", role: "Analyst", major: "BA Economics", year: "'27" },
    { name: "Carter Guerin", role: "Analyst", major: "BA Economics", year: "'28" },
    { name: "Owen Harrington", role: "Analyst", major: "BSc Economics", year: "'29" }
  ]
};

// Published issues of The Investors Club (newest first). Each card opens that issue on beehiiv.
// Add a `cover` image path per issue to replace the shared cover.
const UVIG_NEWSLETTERS = [
  { issue: "06", date: "December 8, 2026",  cover: "newsletter-cover-06.jpg", url: "https://uvig-newsletter.beehiiv.com/p/the-investors-club-issue-06" },
  { issue: "05", date: "November 24, 2026", cover: "newsletter-cover-05.jpg", url: "https://uvig-newsletter.beehiiv.com/p/the-investors-club-issue-05" },
  { issue: "04", date: "November 10, 2026", cover: "newsletter-cover-04.jpg", url: "https://uvig-newsletter.beehiiv.com/p/the-investors-club-issue-04" },
  { issue: "03", date: "October 27, 2026",  cover: "newsletter-cover-03.jpg", url: "https://uvig-newsletter.beehiiv.com/p/the-investors-club-issue-03" },
  { issue: "02", date: "October 13, 2026",  cover: "newsletter-cover-02.jpg", url: "https://uvig-newsletter.beehiiv.com/p/the-investors-club-issue-02" },
  { issue: "01", date: "September 29, 2026", cover: "newsletter-cover-01.jpg", url: "https://uvig-newsletter.beehiiv.com/p/the-investors-club-issue-01" }
];
