var resumeDownloadCount = 0;
var portfolioOwnerName = "Alexander Derfler";

var navItems = [
    { text: "Summary", target: "#summary" },
    { text: "Experience", target: "#experience" },
    { text: "Education", target: "#education" },
    { text: "Skills", target: "#skills" },
    { text: "Projects", target: "#projects" },
];

var skills = [
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "Discord.JS",
    "Vue.JS",
    "VuePress",
    "Nuxt",
    "NuxtUI",
    "Bootstrap",
    "VS Code",
    "JetBrains",
    "Microsoft 365",
    "Google Workspace",
    "ServiceNow",
    "Salesforce",
];

var projects = [
    {
        title: "Vue Website",
        description:
            "Developed websites using the vue framework for high school clubs to display contact information, board, agendas, minutes, and host local files.",
        imageSrc: "images/vue.png",
        imageAlt: "Vue logo",
        deadline: "2023-05-01",
    },
    {
        title: "Accelerated Reader RL/Points Generator",
        description:
            "Created an app that scanned a book’s ISBN and looked up Accelerated Reader information, then generated and printed a label for the book.",
        imageSrc: "images/accelerated_reader.png",
        imageAlt: "Accelerated Reader logo",
        deadline: "2022-09-15",
    },
    {
        title: "Discord Bot Integrations",
        description:
            "Built Discord bots that integrated with different services to add simple automation to community servers.",
        imageSrc: "images/discord.png",
        imageAlt: "Discord logo",
        deadline: "2024-04-01",
    },
    {
        title: "CS212 Final Project",
        description:
            "Worked with a group to plan, implement, and test a website as a final project for CS212.",
        imageSrc: null,
        imageAlt: "CS212 Final Project",
        deadline: "2025-12-03",
    },
];

var experiences = [
    {
        title: "Administrative Assistant",
        company: "Northern Arizona University",
        location: "Flagstaff, AZ",
        dates: "August 2024 – March 2025",
        bullets: [
            "Served as the first point of contact for visitors, staff, and students in the ITS department.",
            "Handled clerical duties such as answering calls, managing calendars, and coordinating correspondence.",
            "Supported departmental events by ordering supplies, setting up, and managing cleanup.",
            "Maintained inventory to keep the office well-stocked and organized.",
            "Protected confidential materials by adhering to departmental protocols.",
            "Kept the ITS North Training Lab ready for sessions by monitoring equipment and space.",
            "Juggled multiple priorities and resolved issues to maintain smooth operations.",
        ],
    },
    {
        title: "Print Specialist",
        company: "Staples",
        location: "Lake Havasu City, AZ",
        dates: "February 2024 – July 2024",
        bullets: [
            "Produced high-quality print jobs while guiding customers through service options.",
            "Used discovery questions to uncover marketing needs and recommend solutions.",
            "Captured detailed project requirements with intake tools.",
            "Identified leads through customer consultations.",
            "Supported shipping, cashier, sales, and merchandising responsibilities.",
            "Ensured quality standards for every print product.",
            "Managed electronic files with Microsoft Word and related software.",
            "Adapted quickly to address customer requests in a fast-paced environment.",
        ],
    },
    {
        title: "Sales Associate",
        company: "Staples",
        location: "Lake Havasu City, AZ",
        dates: "March 2023 – August 2023",
        bullets: [
            "Delivered attentive customer service with personalized recommendations.",
            "Guided customers to products and solutions that met their needs.",
            "Balanced cashier, sales, and merchandising duties.",
            "Resolved customer concerns promptly and professionally.",
            "Applied selling skills to present compelling options.",
            "Assisted the print center with production quality and customer satisfaction.",
            "Supported shipping counter logistics, packaging, and customer interactions.",
        ],
    },
];

var educationEntries = [
    {
        institution: "Northern Arizona University",
        program: "BBA, Information Systems",
        years: "2023 – 2027",
    },
    {
        institution: "Telesis Preparatory Academy",
        program: "High School Diploma",
        years: "2023",
    },
];
