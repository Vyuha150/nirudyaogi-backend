import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import Scheme from "../src/models/Scheme.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../.env") });

const mockSchemes = [
  {
    title: "Rythu Bandhu Scheme",
    description:
      "Financial assistance to farmers for agricultural activities. The scheme provides investment support of ₹5,000 per acre per season to all land-owning farmers.",
    type: "State Government",
    category: "Financial Aid",
    benefits:
      "₹5,000 per acre per season\nDirect bank transfer\nNo middleman involved",
    eligibility: {
      ageMin: 18,
      income: "any",
      education: ["any"],
      employmentStatus: ["any"],
      gender: ["any"],
      category: ["general", "obc", "sc", "st"],
      location: {
        state: "Telangana",
        districts: ["All districts"],
      },
      other: "Must own agricultural land in Telangana",
    },
    applicationProcess: {
      steps: [
        "Visit nearest Tahsildar office or apply online",
        "Submit land ownership documents",
        "Provide bank account details",
        "Verification by Revenue Department",
        "Amount credited to bank account",
      ],
      documentsRequired: [
        "Aadhaar Card",
        "Land ownership documents (Pattadar Passbook)",
        "Bank account passbook",
        "Recent passport size photograph",
      ],
    },
    deadline: new Date("2025-12-31"),
    isOngoing: true,
    location: "Telangana - All districts",
    contactInfo: {
      email: "rythu.bandhu@telangana.gov.in",
      phone: "1800-425-0033",
      website: "https://rythubandhu.telangana.gov.in",
    },
    status: "active",
  },
  {
    title: "Kalyana Lakshmi / Shaadi Mubarak",
    description:
      "Financial assistance for marriage to economically weaker sections. The scheme provides ₹1,00,116 to eligible families for the marriage of their daughters.",
    type: "State Government",
    category: "Financial Aid",
    benefits:
      "₹1,00,116 direct financial assistance\nOne-time payment\nNo repayment required",
    eligibility: {
      ageMin: 18,
      income: "below-1l",
      education: ["any"],
      employmentStatus: ["any"],
      gender: ["female"],
      category: ["general", "obc", "sc", "st"],
      location: {
        state: "Telangana",
        districts: ["All districts"],
      },
      other: "Bride must be 18 years or above at the time of marriage",
    },
    applicationProcess: {
      steps: [
        "Apply online through official portal",
        "Fill application form with family details",
        "Upload required documents",
        "Submit marriage certificate",
        "Verification by local authorities",
        "Amount credited to beneficiary account",
      ],
      documentsRequired: [
        "Aadhaar Card of bride and parents",
        "Income Certificate (not exceeding ₹2 lakhs per annum)",
        "Caste Certificate (if applicable)",
        "Marriage Certificate",
        "Bank account details",
        "Ration Card",
        "Residence proof",
      ],
    },
    deadline: new Date("2026-03-31"),
    isOngoing: true,
    location: "Telangana - All districts",
    contactInfo: {
      email: "kalyanalakshmi@telangana.gov.in",
      phone: "1800-425-2527",
      website: "https://kalyanalakshmi.telangana.gov.in",
    },
    status: "active",
  },
  {
    title: "Aasara Pension Scheme",
    description:
      "Monthly pension for old age, widows, disabled, and people with HIV/AIDS. The scheme provides ₹2,016 per month to eligible beneficiaries.",
    type: "State Government",
    category: "Financial Aid",
    benefits:
      "₹2,016 per month\nDirect bank transfer\nLifelong support for eligible categories",
    eligibility: {
      ageMin: 57,
      income: "any",
      education: ["any"],
      employmentStatus: ["unemployed"],
      gender: ["any"],
      category: ["general", "obc", "sc", "st"],
      location: {
        state: "Telangana",
        districts: ["All districts"],
      },
      other:
        "For old age: 57+ years. For widows: Any age. For disabled: 18+ years with disability certificate",
    },
    applicationProcess: {
      steps: [
        "Apply through Gram/Ward Sachivalayam",
        "Submit required documents",
        "Physical verification by officials",
        "Approval from District Collector",
        "Pension credited monthly to bank account",
      ],
      documentsRequired: [
        "Aadhaar Card",
        "Age proof (Birth certificate/SSC certificate)",
        "Widow certificate (for widows)",
        "Disability certificate (for disabled)",
        "HIV+ certificate (for AIDS patients)",
        "Bank account passbook",
        "Recent passport size photograph",
        "Ration Card",
      ],
    },
    isOngoing: true,
    location: "Telangana - All districts",
    contactInfo: {
      email: "aasara.pension@telangana.gov.in",
      phone: "1800-425-1980",
      website: "https://aasara.telangana.gov.in",
    },
    status: "active",
  },
  {
    title: "KCR Kit (Amrutha Hastham)",
    description:
      "Nutritional kit for pregnant women and newborn babies. The scheme provides a kit worth ₹12,000 containing essential items for mother and child.",
    type: "State Government",
    category: "Health",
    benefits:
      "Nutritional kit worth ₹12,000\nIncludes baby clothes, mother's clothing, nutritious food items\nFree distribution to all pregnant women",
    eligibility: {
      ageMin: 18,
      ageMax: 45,
      income: "any",
      education: ["any"],
      employmentStatus: ["any"],
      gender: ["female"],
      category: ["general", "obc", "sc", "st"],
      location: {
        state: "Telangana",
        districts: ["All districts"],
      },
      other: "Must be pregnant and registered in government hospital",
    },
    applicationProcess: {
      steps: [
        "Register pregnancy at government hospital/PHC",
        "Attend regular checkups",
        "Complete all trimester checkups",
        "Kit distributed at the time of delivery",
        "No separate application needed",
      ],
      documentsRequired: [
        "Aadhaar Card",
        "Pregnancy registration card",
        "Hospital checkup records",
      ],
    },
    isOngoing: true,
    location: "Telangana - All districts",
    contactInfo: {
      email: "kcrkit@telangana.gov.in",
      phone: "104",
      website: "https://health.telangana.gov.in",
    },
    status: "active",
  },
  {
    title: "Fee Reimbursement Scheme",
    description:
      "Complete fee reimbursement for students from economically weaker sections pursuing professional courses. Covers tuition fee, examination fee, and special fee.",
    type: "State Government",
    category: "Education",
    benefits:
      "100% tuition fee reimbursement\nExamination fee coverage\nSpecial fee reimbursement\nCovers Engineering, Medicine, MBA, and other professional courses",
    eligibility: {
      ageMin: 17,
      ageMax: 25,
      income: "2.5l-5l",
      education: ["12th", "graduate"],
      employmentStatus: ["student"],
      gender: ["any"],
      category: ["sc", "st", "obc"],
      location: {
        state: "Telangana",
        districts: ["All districts"],
      },
      other: "Must have secured admission in recognized professional college",
    },
    applicationProcess: {
      steps: [
        "Apply online through TS ePass portal",
        "Fill student and family details",
        "Upload required documents",
        "College verification",
        "Department approval",
        "Fee reimbursement to college account",
      ],
      documentsRequired: [
        "Aadhaar Card",
        "Income Certificate (below ₹5 lakhs per annum)",
        "Caste Certificate",
        "SSC and Intermediate marks memos",
        "College admission letter",
        "Fee receipt from college",
        "Bank account details",
        "Bonafide certificate",
      ],
    },
    deadline: new Date("2025-10-31"),
    isOngoing: true,
    location: "Telangana - All districts",
    contactInfo: {
      email: "feereimbursement@telangana.gov.in",
      phone: "1800-425-2068",
      website: "https://telanganaepass.cgg.gov.in",
    },
    status: "active",
  },
  {
    title: "Mission Bhagiratha",
    description:
      "Providing safe drinking water to every household through piped water supply. The mission ensures 24x7 safe and quality drinking water to all households.",
    type: "State Government",
    category: "Other",
    benefits:
      "Free piped water connection\n24x7 water supply\nQuality drinking water\nNo installation charges for BPL families",
    eligibility: {
      income: "any",
      education: ["any"],
      employmentStatus: ["any"],
      gender: ["any"],
      category: ["general", "obc", "sc", "st"],
      location: {
        state: "Telangana",
        districts: ["All districts"],
      },
      other: "All households in Telangana are eligible",
    },
    applicationProcess: {
      steps: [
        "Apply through Gram/Ward Sachivalayam",
        "Submit application form",
        "Survey by officials",
        "Connection approval",
        "Pipe laying and meter installation",
        "Start receiving water supply",
      ],
      documentsRequired: [
        "Aadhaar Card",
        "House ownership proof",
        "Ration Card",
        "Recent passport size photograph",
      ],
    },
    isOngoing: true,
    location: "Telangana - All districts",
    contactInfo: {
      email: "missionbhagiratha@telangana.gov.in",
      phone: "1800-425-7474",
      website: "https://missionbhagiratha.telangana.gov.in",
    },
    status: "active",
  },
  {
    title: "Dalit Bandhu Scheme",
    description:
      "Financial assistance of ₹10 lakhs to Dalit families for self-employment and entrepreneurship. One family member per household receives this one-time assistance.",
    type: "State Government",
    category: "Entrepreneurship",
    benefits:
      "₹10 lakhs one-time financial assistance\nNo loan, direct grant\nSupport for business/self-employment\nTraining and mentorship provided",
    eligibility: {
      ageMin: 18,
      ageMax: 60,
      income: "any",
      education: ["any"],
      employmentStatus: ["unemployed", "underemployed"],
      gender: ["any"],
      category: ["sc"],
      location: {
        state: "Telangana",
        districts: ["Selected districts"],
      },
      other: "One member per SC family. Must submit viable business plan",
    },
    applicationProcess: {
      steps: [
        "Apply through designated centers",
        "Submit business/self-employment plan",
        "Upload required documents",
        "Verification of caste and family details",
        "Business plan evaluation",
        "Approval and fund release",
        "Mandatory training program",
        "Fund utilization monitoring",
      ],
      documentsRequired: [
        "Aadhaar Card",
        "Caste Certificate (SC)",
        "Age proof",
        "Family card/Ration card",
        "Business plan/proposal",
        "Bank account details",
        "Recent passport size photographs",
        "Residence proof",
      ],
    },
    deadline: new Date("2026-06-30"),
    isOngoing: true,
    location: "Telangana - Selected districts (phased implementation)",
    contactInfo: {
      email: "dalitbandhu@telangana.gov.in",
      phone: "1800-425-9999",
      website: "https://dalitbandhu.telangana.gov.in",
    },
    status: "active",
  },
  {
    title: "Pradhan Mantri Awas Yojana (PMAY)",
    description:
      "Housing for all by providing financial assistance for construction/enhancement of houses. Beneficiaries receive ₹1.20 to ₹2.50 lakhs based on location.",
    type: "Central Government",
    category: "Financial Aid",
    benefits:
      "₹1.20 lakh (plains area)\n₹1.30 lakh (hilly areas)\n₹2.50 lakh (urban areas)\nInterest subsidy on home loans\nToilet construction grant",
    eligibility: {
      ageMin: 21,
      income: "1l-2.5l",
      education: ["any"],
      employmentStatus: ["employed", "unemployed"],
      gender: ["any"],
      category: ["general", "obc", "sc", "st", "ews"],
      location: {
        state: "All India",
        districts: ["All districts"],
      },
      other:
        "Must not own pucca house anywhere in India. Annual income: ₹3-18 lakhs (varies by category)",
    },
    applicationProcess: {
      steps: [
        "Register on PMAY official portal",
        "Fill application form with Aadhaar",
        "Select scheme component (BLC/AHP/ISSR)",
        "Upload required documents",
        "Verification by concerned authority",
        "Approval and sanction letter",
        "Fund release in installments",
        "House construction monitoring",
      ],
      documentsRequired: [
        "Aadhaar Card",
        "Income Certificate",
        "Caste Certificate (if applicable)",
        "Bank account details",
        "Land ownership documents",
        "Affidavit for not owning house",
        "Recent passport size photograph",
        "Job card (MGNREGA) if applicable",
      ],
    },
    deadline: new Date("2026-12-31"),
    isOngoing: true,
    location: "All India - All districts",
    contactInfo: {
      email: "pmay@gov.in",
      phone: "1800-11-6163",
      website: "https://pmaymis.gov.in",
    },
    status: "active",
  },
];

async function seedSchemes() {
  try {
    // Connect to MongoDB
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB successfully");

    // Clear existing schemes (optional - comment out if you want to keep existing data)
    console.log("Clearing existing schemes...");
    await Scheme.deleteMany({});
    console.log("Existing schemes cleared");

    // Insert mock schemes
    console.log("Inserting mock schemes...");
    const result = await Scheme.insertMany(mockSchemes);
    console.log(`${result.length} schemes inserted successfully`);

    // Display inserted schemes
    console.log("\nInserted Schemes:");
    result.forEach((scheme, index) => {
      console.log(
        `${index + 1}. ${scheme.title} (${scheme.type} - ${scheme.category})`
      );
    });

    console.log("\n✅ Seed process completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding schemes:", error);
    process.exit(1);
  }
}

// Run the seed function
seedSchemes();
