/**
 * SEISCON 2027: single source of truth for conference facts used across pages.
 */
export const conference = {
  acronym: "SEISCON",
  year: "2027",
  title: "SEISCON 2027",
  edition: "2nd",
  name: "2nd International Conference on Sustainable Electronics and Intelligent Sensing",
  dates: { range: "10–12 December 2027", startIso: "2027-12-10", endIso: "2027-12-12" },
  venue: "Indian Institute of Technology Guwahati",
  venueShort: "IIT Guwahati, Assam, India",
  address: ["Indian Institute of Technology Guwahati", "Surjyamukhi Road, Amingaon, North Guwahati", "Guwahati, Assam 781039, India"],
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://event.iitg.ac.in/seiscon",
  email: "seiscon@iitg.ac.in",
  phone: "+91 92465 51868",
  // shortcut: dummy registration form link, replace with the real one before going live
  registrationUrl: "https://forms.gle/SEISCON2027Registration",
  description:
    "SEISCON 2027 is the 2nd International Conference on Sustainable Electronics and Intelligent Sensing, jointly organized by IIT Guwahati, NIT Warangal and NIT Kurukshetra, held from 10–12 December 2027 at IIT Guwahati, Assam, India.",
};

export const mailto = (subject) =>
  `mailto:${conference.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const institutes = [
  { logo: "/logo.png", name: "Indian Institute of Technology Guwahati", place: "Guwahati, Assam", url: "https://www.iitg.ac.in" },
  { logo: "/nitw-logo.png", name: "National Institute of Technology Warangal", place: "Warangal, Telangana", url: "https://www.nitw.ac.in" },
  { logo: "/nit-logo.png", name: "National Institute of Technology Kurukshetra", place: "Kurukshetra, Haryana", url: "https://nitkkr.ac.in" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Committee",
    children: [
      { label: "Organizing Committee", href: "/committee" },
      { label: "Technical Program Committee", href: "/committee/technical-program" },
    ],
  },
  { label: "Speakers", href: "/speakers" },
  { label: "Schedule", href: "/schedule" },
  { label: "Workshops", href: "/workshops" },
  { label: "Workshops & Tutorials", href: "/workshops-and-tutorials" },
  { label: "Registration", href: "/registration" },
  { label: "Accommodation", href: "/accommodation" },
  { label: "Contact", href: "/contact" },
];

export const tracks = [
  "Sustainable Materials and Fabrication for Sensors and Electronics",
  "Energy-Efficient and Low-Power Sensing Systems",
  "Sensors for Environmental, Climate, and Industrial Monitoring",
  "AI & ML and Computing for Sustainable Sensing and Smart Systems",
  "Lifecycle, Reliability, and Green Electronics Management",
  "6G Technologies",
];

// Registration fees (inclusive of 18% GST). Deadlines for 2027 are not announced yet.
export const feeColumns = ["Onsite Early Bird", "Onsite Late Registration", "Online Early Bird", "Online Late Registration"];
export const fees = {
  "Indian authors": [
    ["Student", "₹8,000", "₹9,000", "₹8,000", "₹9,000"],
    ["Academic", "₹10,000", "₹12,000", "₹10,000", "₹12,000"],
    ["Industry Person", "₹12,000", "₹14,000", "₹12,000", "₹14,000"],
    ["Non-author/Attendee", "₹3,000", "₹5,000", "₹3,000", "₹5,000"],
  ],
  "International authors": [
    ["Student", "$300", "$400", "$300", "$400"],
    ["Academic", "$400", "$500", "$400", "$500"],
    ["Industry Person", "$500", "$600", "$500", "$600"],
    ["Non-author/Attendee", "$200", "$300", "$200", "$300"],
  ],
};

export const bank = [
  ["Account Name", "DIRECTOR NIT WARANGAL"],
  ["Account No", "44178975295"],
  ["Bank and Branch", "State Bank of India, NIT Warangal Branch"],
  ["Branch Code", "20149"],
  ["IFSC Code", "SBIN0020149"],
  ["MICR Code", "506002030"],
  ["SWIFT", "SBININBBH14"],
];

export const workshopFees = [
  { name: "Industry Expert", price: "₹1,000", who: "For professionals and practitioners from industry.", perks: ["Access to any 2 workshop / tutorial sessions", "Conference kit & materials", "Networking with researchers & peers", "Certificate of participation"] },
  { name: "Faculty", price: "₹800", who: "For faculty members and academic researchers.", perks: ["Access to any 2 workshop / tutorial sessions", "Conference kit & materials", "Interact with leading researchers", "Certificate of participation"] },
  { name: "Student", price: "₹500", who: "For undergraduate and postgraduate students.", perks: ["Access to any 2 workshop / tutorial sessions", "Conference kit & materials", "Hands-on learning opportunities", "Certificate of participation"] },
];

// The site is served under a sub-path (next.config.js basePath). Links get it automatically; image src strings do not.
export const asset = (p) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;
