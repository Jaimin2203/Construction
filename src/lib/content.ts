import { House, Hammer, Warehouse } from "lucide-react";
import { projectTypes } from "./project-types";

export const company = {
  name: "Rahul Construction",
  shortName: "RC",
  phone: "+91 9825751758",
  whatsapp: "919825751758",
  email: "jayminchahun6667@gmail.com",
};

export const services = [
  {
    slug: "house-construction", title: "House Construction", category: "New residential builds", icon: House,
    image: "/images/courtyard.webp",
    short: "Complete new house construction for modern and traditional homes.",
    description: "Build a new home from the foundations through finishing. We discuss the layout, materials and construction scope with you before work begins.",
    scope: ["New residential house construction", "Foundations, structure and roof", "Modern and traditional house styles", "Finishing and final walkthrough"],
    enquiryTypes: [projectTypes[0]],
  },
  {
    slug: "renovation-remodeling", title: "House Renovation", category: "Existing homes", icon: Hammer,
    image: "/images/house-renovation.webp",
    short: "Interior and exterior renovation, repairs and remodeling for existing homes.",
    description: "Update the parts of your house that need repair or no longer work for you. We review the existing condition, agree on what to keep and plan how to carry out the work.",
    scope: ["Existing house renovation", "Interior and exterior improvements", "Repair and restoration work", "Home remodeling and upgrades"],
    enquiryTypes: [projectTypes[1]],
  },
  {
    slug: "shed-construction", title: "Shed Construction", category: "Small and large sheds", icon: Warehouse,
    image: "/images/large-shed.webp",
    short: "Small and large sheds built to fit your site and intended use.",
    description: "Build a compact shed or a larger custom-size structure. We review the footprint, access and intended use before agreeing on the frame, roof and enclosure.",
    scope: ["Small shed construction", "Large shed construction", "Custom sizes and access openings", "Durable frames and roofing"],
    enquiryTypes: [projectTypes[2], projectTypes[3]],
  },
];

export const projects = [
  { slug: "courtyard-residence", title: "Courtyard House", category: "House Construction", image: "/images/courtyard.webp", description: "A new family house arranged around a planted courtyard, with living rooms that open inward for daylight and privacy." },
  { slug: "house-remodel", title: "Family House Renovation", category: "House Renovation", image: "/images/house-renovation.webp", description: "A renovation example that retains the existing structure while updating the staircase, interior finishes and areas of damaged plaster." },
  { slug: "small-storage-shed", title: "Small Storage Shed", category: "Shed Construction", image: "/images/small-shed.webp", description: "A compact shed beside a boundary wall with wide doors and a footprint sized for tools and household equipment." },
  { slug: "large-custom-shed", title: "Large Custom Shed", category: "Shed Construction", image: "/images/large-shed.webp", description: "A large covered structure with open bays, a steel frame and a roof sized to the available space and intended use." },
];

export const process = [
  ["01", "Project discussion", "Tell us about the house you want to build or renovate, or the shed you need."],
  ["02", "Site visit", "Review site access and dimensions, or inspect the condition of the existing house."],
  ["03", "Scope and materials", "Agree on what will be built or repaired, and choose materials suited to the work."],
  ["04", "Estimate", "Review an estimate based on the agreed scope and discuss the order of work."],
  ["05", "Construction", "Carry out the house build, renovation or shed construction in the agreed stages."],
  ["06", "Workmanship checks", "Review the structure, repairs and finishes relevant to the job."],
  ["07", "Handover", "Walk through the work together and discuss any finishing items."],
];

export const faqs = [
  ["What services does Rahul Construction provide?", "We build new houses, renovate existing houses and construct small and large sheds."],
  ["Can I build a modern or traditional house?", "Yes. We build modern and traditional houses. Share your preferred style and any existing plans when you enquire."],
  ["Do you handle interior and exterior renovation?", "Yes. Both are part of house renovation, along with repairs, remodeling and improvements to existing homes."],
  ["Can I request a custom-size shed?", "Yes. We build small and large sheds to suit the available space and intended use. Include approximate dimensions and any access requirements in your enquiry."],
  ["How can I request an estimate?", "Choose your project type in the enquiry form and share the location, approximate size and work you need. We can then discuss the information needed for an estimate."],
  ["How can I contact Rahul Construction?", "Call +91 9825751758, email jayminchahun6667@gmail.com or use the enquiry form."],
];

const articleEntries = [
  ["residential-construction-planning", "Planning a new house build", "October 29, 2026", "House Construction", "courtyard", "What to prepare before discussing the scope and estimate for a new home.", "Start with how you live", "List the rooms, storage and outdoor spaces you need. Think through the routes you use every day, from the entrance to the kitchen and bedrooms.", "Bring site information", "Share plot dimensions, access details and any plans you already have. These help clarify the construction scope before materials and finishes are selected."],
  ["planning-a-house-renovation", "What to check before renovating a house", "October 22, 2026", "House Renovation", "house-renovation", "A practical way to prioritize repairs, room updates and exterior improvements.", "Walk through inside and out", "Note cracks, damp patches, worn finishes and exterior damage. Photograph the areas so the team can discuss what needs inspection or repair first.", "Plan around daily routines", "Identify rooms you need to keep usable and discuss access, dust and storage. This helps determine whether the work should happen in phases."],
  ["small-shed-planning", "How to size a small storage shed", "October 15, 2026", "Shed Construction", "small-shed", "Plan the footprint and door opening around what you need to store.", "Measure your largest items", "List the equipment going inside and measure its width and height. Allow room to move items through the door and reach shelves.", "Check access and the site", "Measure the space around the shed as well as the footprint. Consider the path to the door and how rainwater drains around the structure."],
  ["large-shed-planning", "What to plan for a large custom shed", "October 8, 2026", "Shed Construction", "large-shed", "Details to share when requesting an estimate for a larger shed.", "Describe how you will use it", "Share the covered area you need, the clearance for equipment and the number of openings. Note whether sides need to be enclosed or left open.", "Bring approximate site dimensions", "Show the usable width and length, entry points and nearby structures. Include any restrictions on access during construction."],
  ["construction-budget-guide", "How to plan a house construction budget", "October 1, 2026", "House Construction", "courtyard", "Break down the work so you can compare estimates for the same scope.", "Separate structure and finishes", "Ask for a breakdown of the foundations, structure, roof and finishing work. Check what materials and quantities are included in each part.", "Plan for changes", "Set aside a portion of the budget for changes that may come up during the build. Ask for an updated estimate before agreeing to extra work."],
  ["interior-exterior-home-renovation", "Coordinating interior and exterior house renovations", "September 17, 2026", "House Renovation", "house-renovation", "Consider how repairs outside affect the finishes you want inside.", "Identify shared problems", "Inspect areas where exterior damage may be affecting interior walls or ceilings. Discuss what needs repair before new finishes are installed.", "Agree on the order of work", "Review which rooms and outdoor areas are affected, then group work that shares access or surfaces. Plan a walkthrough for the repairs and finishes."],
] as const;

export const posts = articleEntries.map(([slug, title, date, category, asset, excerpt, firstTitle, firstBody, secondTitle, secondBody]) =>
  ({ slug, title, date, category, image: "/images/" + asset + ".webp", excerpt, sections: [[firstTitle, firstBody], [secondTitle, secondBody]] as const }));
