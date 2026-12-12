import type { Education, Experience, Project, SkillGroup } from "../types";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
];

// EmailJS public identifiers (safe to ship to the browser by design).
export const EMAILJS = {
  serviceId: "service_nggjn6l",
  templateId: "template_4wcup6p",
  publicKey: "QYyW67Kc2sn-aN8n4",
};

export const Bio = {
  name: "Anup Maharjan",
  title: "Full Stack Engineer",
  tagline: "Full Stack Engineer — TypeScript, Node.js, AWS",
  location: "Kathmandu, Nepal",
  email: "anupmhrzn16@gmail.com",
  phone: "+977 9803874819",
  description:
    "Software engineer specializing in TypeScript, Node.js, React and AWS. Sole developer of a multi-tenant SaaS platform and its e-signature product, built from architecture through deployment: tenant-isolated data, subscriptions, billing, audit trails and security audit findings. I also own cloud infrastructure and CI/CD alongside application code.",
  github: "https://github.com/anup-mhr",
  resume: "/assets/resume/CV-Anup-Maharjan.pdf",
  linkedin: "https://www.linkedin.com/in/anup-mhr/",
  insta: "https://www.instagram.com/_anup_mhrzn/",
  facebook: "https://www.facebook.com/anup.mhr.004",
};

export const stats = [
  { value: 3, suffix: "", label: "Companies worked with" },
  { value: 15, suffix: "", label: "Security findings resolved" },
  { value: 6, suffix: "+", label: "APIs integrated at Palmmind" },
  { value: 35, suffix: "%", label: "API response improvement at Palmmind" },
];

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      {
        name: "TypeScript",
        image:
          "/assets/icons/typescript-original.svg",
      },
      {
        name: "JavaScript",
        image:
          "/assets/icons/javascript-original.svg",
      },
      {
        name: "SQL",
        image:
          "/assets/icons/azuresqldatabase-original.svg",
      },
      {
        name: "Python",
        image:
          "/assets/icons/python-original.svg",
      },
      {
        name: "Java",
        image:
          "/assets/icons/java-original.svg",
      },
    ],
  },
  {
    title: "Frontend",
    skills: [
      {
        name: "React",
        image:
          "/assets/icons/react-original.svg",
      },
      {
        name: "Next.js",
        image:
          "/assets/icons/nextjs-original.svg",
      },
      {
        name: "Vite",
        image:
          "/assets/icons/vitejs-original.svg",
      },
      {
        name: "Tailwind CSS",
        image:
          "/assets/icons/tailwindcss-original.svg",
      },
      {
        name: "Apollo Client",
        image:
          "/assets/icons/apollographql-original.svg",
      },
      {
        name: "Zustand",
        image:
          "/assets/icons/react-original.svg",
      },
      {
        name: "React Native",
        image:
          "/assets/icons/react-original.svg",
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      {
        name: "Node.js",
        image:
          "/assets/icons/nodejs-original.svg",
      },
      {
        name: "GraphQL",
        image:
          "/assets/icons/graphql-plain.svg",
      },
      {
        name: "Apollo Server",
        image:
          "/assets/icons/apollographql-original.svg",
      },
      {
        name: "Express.js",
        image:
          "/assets/icons/express-original.svg",
      },
      {
        name: "NestJS",
        image:
          "/assets/icons/nestjs-original.svg",
      },
      {
        name: "REST APIs",
        image:
          "/assets/icons/fastapi-original.svg",
      },
      {
        name: "Socket.io",
        image:
          "/assets/icons/socketio-original.svg",
      },
    ],
  },
  {
    title: "Databases",
    skills: [
      {
        name: "MySQL",
        image:
          "/assets/icons/mysql-original.svg",
      },
      {
        name: "Postgres",
        image:
          "/assets/icons/postgresql-original.svg",
      },
      {
        name: "MongoDB",
        image:
          "/assets/icons/mongodb-original.svg",
      },
      {
        name: "Redis",
        image:
          "/assets/icons/redis-original.svg",
      },
      {
        name: "DynamoDB",
        image:
          "/assets/icons/dynamodb-original.svg",
      },
      {
        name: "OpenSearch",
        image:
          "/assets/icons/opensearch-original.svg",
      },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      {
        name: "AWS Lambda",
        image:
          "/assets/icons/amazonwebservices.svg",
      },
      {
        name: "API Gateway",
        image:
          "/assets/icons/amazonwebservices.svg",
      },
      {
        name: "RDS / S3 / SES / SQS",
        image:
          "/assets/icons/amazonwebservices.svg",
      },
      {
        name: "EventBridge",
        image:
          "/assets/icons/amazonwebservices.svg",
      },
      {
        name: "Bedrock",
        image:
          "/assets/icons/amazonwebservices.svg",
      },
      {
        name: "EC2 / Firehose / Athena",
        image:
          "/assets/icons/amazonwebservices.svg",
      },
      {
        name: "AWS CDK",
        image:
          "/assets/icons/amazonwebservices.svg",
      },
      {
        name: "Serverless Framework",
        image:
          "/assets/icons/amazonwebservices.svg",
      },
      {
        name: "GitHub Actions",
        image:
          "/assets/icons/githubactions-original.svg",
      },
      {
        name: "Docker",
        image:
          "/assets/icons/docker-original.svg",
      },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: 0,
    role: "Mid Full Stack Developer",
    company: "Ghum Nepal Innovation",
    location: "Kathmandu, Nepal",
    date: "Feb 2026 - Sep 2026",
    desc: "Building production SaaS and marketplace systems using TypeScript, Node.js, GraphQL, React and AWS.",
    highlights: [
      "Architected a multi-tenant SaaS platform with tenant-isolated data, subscription and entitlement management, billing, automated tenant provisioning and database migrations.",
      "Architected and shipped ghumSign, an e-signature platform with OTP-verified signing, PDF stamping, tamper-evident audit trails, document verification and Nepal NPKI/DSC certificate sealing.",
      "Resolved 15 security audit findings, including a cross-tenant authorization vulnerability, and implemented centralized entitlement and product-access controls.",
      "Built core capabilities for the Ghum Nepal marketplace: an Amazon Bedrock AI trip planner, OpenSearch-powered property search, eSewa, Khalti, GetPay and Fonepay payment workflows, loyalty and coupon systems, and multi-channel notifications.",
      "Owned AWS infrastructure and CI/CD using AWS CDK and GitHub Actions, while developing Next.js and React applications across products.",
    ],
    skills: [
      "TypeScript",
      "Node.js",
      "GraphQL",
      "React",
      "Next.js",
      "AWS CDK",
      "Bedrock",
      "OpenSearch",
      "eSewa",
      "Khalti",
      "GetPay",
      "Fonepay",
      "GitHub Actions",
    ],
  },
  {
    id: 1,
    img: "https://palmmind.com/images/palmmind-logo.webp",
    role: "Full Stack Developer",
    company: "Palmmind Technology",
    location: "Lalitpur, Nepal",
    date: "Nov 2024 - Feb 2026",
    desc: "Worked on agent.keepme.ai, a gym-operations SaaS product for a US company, across dashboards, backend services and frontend performance.",
    highlights: [
      "Built tenant admin dashboards for email/SMS/WhatsApp templates, branch management, leads, follow-up scheduling and analytics.",
      "Improved API response times by 35% by removing N+1 queries, adding Redis caching and database indexes, selecting required columns, parallelizing independent calls and bulk-fetching related records.",
      "Reduced Docker image size by 57% by introducing multi-stage builds and Alpine base images.",
      "Integrated 6+ third-party APIs, including Stripe, Twilio and Vapi.",
      "Rebuilt akuzeling.com and palmmind.com for performance and SEO, adding content-update dashboards; reduced page load times by 25%."
    ],
    skills: ["Node.js", "NestJS", "React", "Redis", "Docker", "MongoDB", "AWS", "Stripe", "Twilio", "Vapi"],
  },
  {
    id: 2,
    img: "https://www.amniltech.com/assets/img/logo.png",
    role: "Node Intern",
    company: "Amnil Technology",
    location: "Lalitpur, Nepal",
    date: "Jan 2024 - Apr 2024",
    desc: "Backend services and chatbot automation.",
    highlights: [
      "Developed backend services with Node.js, Express.js and Botpress for chatbot workflows and automation, integrating 3+ external APIs for dynamic responses.",
      "Optimized database queries, reducing API latency by 15%.",
    ],
    skills: [
      "Node.js",
      "Express.js",
      "Botpress",
      "Postgres",
      "MongoDB",
      "Jest",
    ],
  },
];

export const education: Education[] = [
  {
    id: 0,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjBYt3mOD3WetX0pCeXndLLLa7MdrkTSOSEg&s",
    school: "Virinchi College, AeU",
    date: "May 2021 - May 2025",
    grade: "3.32 CGPA",
    desc: "I graduated from Virinchi College with a Bachelor in Information & Communication Technology.",
    degree: "Bachelor in Information and Communication Technology",
  },
  {
    id: 1,
    img: "https://th.bing.com/th/id/OIP.fhRkXCrpGSOq8oPX6kw38QHaHa?w=160&h=180&c=7&r=0&o=5&pid=1.7",
    school: "Laboratory Secondary School",
    date: "2018-2020",
    grade: "3.24 CGPA",
    desc: "I completed my class 12 high school education at Laboratory Secondary School Kirtipur, where I studied Science.",
    degree: "12th, Science",
  },
];

export const projects: Project[] = [
  {
    id: 100,
    title: "GhumNepal",
    company: "Ghum Nepal Innovation",
    date: "Feb 2026 - Sep 2026",
    description:
      "Online booking marketplace for homestays, hotels, resorts and guesthouses across Nepal. Built an Amazon Bedrock AI trip planner, OpenSearch-powered property search, eSewa, Khalti, GetPay and Fonepay payment workflows, loyalty and coupon systems, and multi-channel notifications.",
    image: "/assets/projects/ghumnepal.webp",
    tags: ["Next.js", "TypeScript", "GraphQL", "AWS", "Bedrock", "OpenSearch", "eSewa", "Khalti", "GetPay", "Fonepay"],
    categories: ["Fullstack", "AI Integration"],
    webapp: "https://ghumnepal.com",
  },
  {
    id: 101,
    title: "ghumSign",
    company: "Ghum Nepal Innovation",
    date: "Feb 2026 - Sep 2026",
    description:
      "E-signature product built on ghumCloud with OTP-verified signing, PDF stamping, tamper-evident audit trails, document verification and Nepal NPKI/DSC certificate sealing.",
    image: "/assets/projects/ghumsign.webp",
    tags: ["React", "Node.js", "TypeScript", "GraphQL", "AWS Lambda", "S3"],
    categories: ["Fullstack", "Backend"],
    webapp: "https://ghumsign.com",
  },
  {
    id: 102,
    title: "ghumCloud",
    company: "Ghum Nepal Innovation",
    date: "Feb 2026 - Sep 2026",
    description:
      "Multi-tenant SaaS platform hosting Ghum Nepal Innovation products such as ghumSign. It provides tenant-isolated data, subscription and entitlement management, billing, automated tenant provisioning and database migrations.",
    image: "/assets/projects/ghumcloud.webp",
    tags: ["TypeScript", "Node.js", "GraphQL", "AWS CDK", "Postgres", "GitHub Actions"],
    categories: ["Fullstack", "Backend"],
    webapp: "https://ghumcloud.com",
  },
  {
    id: 103,
    title: "KeepMe AI Agent",
    company: "Palmmind Technology",
    date: "Nov 2024 - Feb 2026",
    description:
      "SaaS control centre for Keepme's AI-powered sales agents, helping fitness clubs engage prospects and convert them into members with automated conversations.",
    image: "/assets/projects/keepme.webp",
    tags: ["React", "Node.js", "NestJS", "OpenAI", "MongoDB", "Docker"],
    categories: ["Fullstack", "AI Integration"],
    webapp: "https://agent.keepme.ai",
  },
  {
    id: 104,
    title: "Palmmind Website",
    company: "Palmmind Technology",
    date: "Nov 2024 - Feb 2026",
    description:
      "SEO-friendly Next.js company website for Palmmind Technology, powered by a Strapi headless CMS dashboard so the team can update content without code changes.",
    image: "/assets/projects/palmmind.webp",
    tags: ["Next.js", "React", "Strapi", "Tailwind CSS", "SEO"],
    categories: ["Frontend"],
    webapp: "https://palmmind.com",
  },
  {
    id: 105,
    title: "Palmmind Dashboard",
    company: "Palmmind Technology",
    date: "Nov 2024 - Feb 2026",
    description:
      "SaaS dashboard for Palmmind's AI products where clients manage their chatbots, conversations, integrations and analytics.",
    image: "/assets/projects/palmmind-dashboard.webp",
    tags: ["React", "Node.js", "NestJS", "MongoDB", "Docker"],
    categories: ["Fullstack"],
  },
  {
    id: 106,
    title: "Akuzeling",
    company: "Palmmind Technology",
    date: "Nov 2024 - Feb 2026",
    description:
      "Portfolio website for designer Aku Zeliang showcasing furniture and object collections such as Tekirak, Bauhaus and Angkha, plus interior and design studio projects.",
    image: "/assets/projects/akuzeliang.webp",
    tags: ["Next.js", "React", "Tailwind CSS"],
    categories: ["Fullstack"],
    webapp: "https://akuzeliang.com",
  },
  {
    id: 0,
    title: "talk-to-ai-agent-openai-webRTC",
    date: "Dec 2024 - Jan 2025",
    description:
      "Demonstrates how to connect your business with AI Agent (Openai WebRTC) with RAG functionalities",
    image: "/assets/projects/ai-agent-webrtc.webp",
    tags: ["React Js", "Node Js", "Express Js", "Typescript", "Open AI"],
    categories: ["Fullstack", "Frontend", "Backend", "AI Integration"],
    github: "https://github.com/anup-mhr/talk-to-ai-agent-openai-webRTC-.git",
  },
  {
    id: 1,
    title: "twilio-openai-RTC",
    date: "Dec 2025 - Dec 2025",
    description:
      "Using OpenAI Realtime API to build a Twilio Voice AI assistant with Node.js",
    image: "/assets/projects/twilio-openai-rtc.webp",
    tags: ["Open AI", "Twilio", "Node Js", "Express Js", "ws", "Socket.io"],
    categories: ["AI Integration", "Backend"],
    github: "https://github.com/anup-mhr/twilio-openai-RTC.git",
  },

  {
    id: 2,
    title: "Lets-Meet",
    date: "Feb 2024 - Mar 2024",
    description:
      "Google Meet like appication where one can create room and share room id and chat as well as video call",
    image: "/assets/projects/lets-meet.webp",
    tags: [
      "React Js",
      "Postgres",
      "Node Js",
      "Express Js",
      "Typescript",
      "TypeORM",
      "Socket.io",
    ],
    categories: ["Fullstack", "Frontend", "Backend"],
    github: "https://github.com/anup-mhr/Lets-meet.git",
    webapp: "https://letss-meet.netlify.app/",
  },
  {
    id: 3,
    title: "ArtCanvas",
    date: "May 2024 - May 2024",
    description:
      "All time solution for instantly drawing your ideas and downloading",
    image: "/assets/projects/artcanvas.webp",
    tags: ["HTML", "CSS", "javascript", "React", "Shadcn"],
    categories: ["Frontend"],
    github: "https://github.com/anup-mhr/ArtCanvas.git",
    webapp: "https://art-canvass.netlify.app/",
  },

  {
    id: 6,
    title: "Movie Ticket Booking System",
    date: "Fev 2023- Apr 2023",
    description:
      "A portal for efficiently booking desired seats and tickets for your upcoming movies",
    image: "/assets/projects/am-movies.webp",
    tags: ["Html", "CSS", "Javascript", "Java", "MySQL"],
    categories: ["Fullstack", "Frontend", "Backend"],
    github: "https://github.com/anup-mhr/movie-ticket-booking.github.io.git",
  },
  {
    id: 7,
    title: "Viper Vision",
    date: "Nov 2023 - Jan 2024",
    description:
      "IoT project where locomotion of Snake is implemented along with camera and mobile control.",
    image: "/assets/projects/viper-vision.webp",
    tags: ["IoI", "C++"],
    categories: ["IoT"],
    github: "https://github.com/anup-mhr/Viper-Vision.git",
    member: [
      {
        name: "Anish",
        img: "/assets/anish.jpg",
        linkedin: "https://www.linkedin.com/in/anish-shrestha-131218264",
      },
      { name: "Reema", img: "/assets/Reema.jpg" },
      {
        name: "Abiral",
        img: "/assets/abiral.jpeg",
        linkedin: "https://www.linkedin.com/in/abiral-shrestha-762603267/",
      },
      {
        name: "Bijen",
        img: "/assets/bijen.jpeg",
        linkedin: "https://www.linkedin.com/in/bijen-risal-33468228b/",
      },
    ],
  },

];
