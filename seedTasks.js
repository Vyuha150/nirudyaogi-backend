import mongoose from "mongoose";
import dotenv from "dotenv";
import Task from "./src/models/Task.js";
import connectDB from "./src/config/database.js";

dotenv.config();

const tasks = [
  {
    title: "Community Health Survey",
    description:
      "Join us in conducting a comprehensive health survey across rural communities in Warangal district. This initiative aims to gather vital health data to improve healthcare accessibility and awareness.\n\nWhat you'll do:\n- Visit assigned households and conduct health surveys\n- Record responses using our mobile app\n- Educate families about basic health practices\n- Report findings to the coordination team",
    host: {
      name: "District Health Department",
      type: "Government",
      phone: "+91 9876543210",
      email: "health@warangal.gov.in",
      verified: true,
    },
    location: "Warangal Urban & Rural",
    address: "District Health Office, Hanamkonda, Warangal - 506001",
    date: new Date("2025-03-15"),
    duration: "4 hours/day for 6 days",
    time: "9:00 AM - 1:00 PM",
    points: 150,
    spots: 50,
    spotsLeft: 50,
    category: "Healthcare",
    skills: [
      "Data Collection",
      "Communication",
      "Local Language (Telugu)",
      "Basic Smartphone Usage",
    ],
    requirements: [
      "Must be 18+ years old",
      "Own a smartphone with internet",
      "Fluent in Telugu",
      "Available for all 6 days",
      "No prior criminal record",
    ],
    benefits: [
      "Certificate of Participation",
      "150 Nirudyogi Points",
      "Travel allowance (₹200/day)",
      "Lunch provided",
      "Letter of Recommendation (on request)",
    ],
    badge: "Community Health Champion",
    status: "active",
    createdBy: new mongoose.Types.ObjectId(),
  },
  {
    title: "Village Digital Literacy Training",
    description:
      "Help bridge the digital divide by teaching basic computer and smartphone skills to villagers. Training material and devices will be provided.",
    host: {
      name: "District Administration - Guntur",
      type: "Government",
      phone: "+91 9876543211",
      email: "admin@guntur.gov.in",
      verified: true,
    },
    location: "Tenali, Guntur",
    address: "Municipal Office, Tenali, Guntur - 522201",
    date: new Date("2025-03-20"),
    duration: "4 hours",
    time: "10:00 AM - 2:00 PM",
    points: 50,
    spots: 10,
    spotsLeft: 10,
    category: "Education",
    skills: ["Computer Skills", "Teaching", "Telugu", "Patience"],
    requirements: [
      "Basic computer knowledge",
      "Good communication skills",
      "Fluent in Telugu",
      "Available for full day",
    ],
    benefits: [
      "Certificate",
      "50 Points",
      "Lunch",
      "Transportation reimbursement",
    ],
    badge: "Digital Educator",
    status: "active",
    createdBy: new mongoose.Types.ObjectId(),
  },
  {
    title: "Blood Donation Camp Support",
    description:
      "Assist with registration, donor guidance, and camp coordination at blood donation camp. Help save lives by ensuring smooth camp operations.",
    host: {
      name: "Red Cross Society - Vijayawada",
      type: "NGO",
      phone: "+91 9876543212",
      email: "redcross@vijayawada.org",
      verified: true,
    },
    location: "Vijayawada Central Hospital",
    address: "Benz Circle, Vijayawada - 520001",
    date: new Date("2025-03-10"),
    duration: "6 hours",
    time: "8:00 AM - 2:00 PM",
    points: 75,
    spots: 20,
    spotsLeft: 20,
    category: "Healthcare",
    skills: ["Healthcare", "Communication", "Organization", "Empathy"],
    requirements: [
      "Age 18+",
      "Good health",
      "Previous volunteer experience preferred",
      "Available for full duration",
    ],
    benefits: [
      "Certificate of Appreciation",
      "75 Points",
      "Refreshments provided",
      "Recognition letter",
    ],
    badge: "Community Hero",
    status: "active",
    createdBy: new mongoose.Types.ObjectId(),
  },
  {
    title: "Tree Plantation Drive",
    description:
      "Join our mass plantation drive to create greener neighborhoods. Help plant 1000 saplings across the district.",
    host: {
      name: "Green Telangana Foundation",
      type: "NGO",
      phone: "+91 9876543213",
      email: "green@telangana.org",
      verified: true,
    },
    location: "Miyapur, Hyderabad",
    address: "BHEL Circle, Miyapur, Hyderabad - 500049",
    date: new Date("2025-03-25"),
    duration: "5 hours",
    time: "6:00 AM - 11:00 AM",
    points: 60,
    spots: 50,
    spotsLeft: 50,
    category: "Environment",
    skills: ["Physical Work", "Teamwork", "Enthusiasm"],
    requirements: [
      "Able to do physical work",
      "Bring gardening gloves if available",
      "Wear comfortable clothing",
      "Stay hydrated",
    ],
    benefits: [
      "Certificate",
      "60 Points",
      "Breakfast and lunch provided",
      "Transportation from meeting point",
      "Plant adoption certificate",
    ],
    badge: "Eco Champion",
    status: "active",
    createdBy: new mongoose.Types.ObjectId(),
  },
  {
    title: "School Event Documentation",
    description:
      "Edit footage from annual day event. Software access and raw footage will be provided. Remote work opportunity for video editors.",
    host: {
      name: "Government High School - Warangal",
      type: "Government",
      phone: "+91 9876543214",
      email: "ghswarangal@edu.gov.in",
      verified: false,
    },
    location: "Remote (Video Editing)",
    address: "Remote work - Files shared online",
    date: new Date("2025-03-22"),
    duration: "10 hours over 3 days",
    time: "Flexible",
    points: 100,
    spots: 3,
    spotsLeft: 3,
    category: "Technology",
    skills: [
      "Video Editing",
      "Photography",
      "Content Creation",
      "Adobe Premiere/Final Cut",
    ],
    requirements: [
      "Own computer with video editing software",
      "Portfolio of previous work",
      "Good internet connection",
      "Available for 3 days",
    ],
    benefits: [
      "Certificate",
      "100 Points",
      "Portfolio content",
      "Professional reference",
      "Credit in final video",
    ],
    badge: "Media Creator",
    status: "active",
    createdBy: new mongoose.Types.ObjectId(),
  },
  {
    title: "Rural Farm Technology Training",
    description:
      "Teach farmers about modern agricultural techniques, weather apps, and market price information. Help improve agricultural productivity.",
    host: {
      name: "Agriculture Department - Karimnagar",
      type: "Government",
      phone: "+91 9876543215",
      email: "agri@karimnagar.gov.in",
      verified: true,
    },
    location: "Karimnagar Rural",
    address: "Collectorate Office, Karimnagar - 505001",
    date: new Date("2025-04-05"),
    duration: "6 hours",
    time: "9:00 AM - 3:00 PM",
    points: 80,
    spots: 15,
    spotsLeft: 15,
    category: "Agriculture",
    skills: ["Agricultural Knowledge", "Technology", "Telugu", "Training"],
    requirements: [
      "Knowledge of farming practices",
      "Smartphone proficiency",
      "Fluent in Telugu",
      "Teaching experience preferred",
    ],
    benefits: [
      "Certificate from Agriculture Department",
      "80 Points",
      "Travel and meal allowance",
      "Networking with agriculture officials",
    ],
    badge: "AgriTech Pioneer",
    status: "active",
    createdBy: new mongoose.Types.ObjectId(),
  },
];

const seedTasks = async () => {
  try {
    await connectDB();

    // Clear existing tasks
    await Task.deleteMany({});
    console.log("Existing tasks cleared");

    // Insert new tasks
    const createdTasks = await Task.insertMany(tasks);
    console.log(`${createdTasks.length} tasks seeded successfully`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding tasks:", error);
    process.exit(1);
  }
};

seedTasks();
