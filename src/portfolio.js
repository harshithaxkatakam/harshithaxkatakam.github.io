/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation
import resumePdf from "./containers/greeting/resume.pdf";

// Splash Screen

const splashScreen = {
  enabled: false, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Harshitha Katakam",
  title: "Harshitha Katakam",
  subTitle: [
    "Senior Full Stack Engineer",
    "I build software for banking, retail and healthcare, from React and TypeScript interfaces to APIs powered by Node.js, Java and Spring Boot on AWS."
  ],

  resumeLink:
    resumePdf, // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/harshithaxkatakam",
  linkedin: "https://www.linkedin.com/in/harshitha-katakam/",
  gmail: "harshithaxkatakam@gmail.com",
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "Engineering skills",
  subTitle: "The technologies behind my production and integration work",
  skills: [
    "Frontend — React, TypeScript, Next.js and micro frontends. Built merchandising tools, interactive dashboards and accessible clinical imaging controls.",
    "Backend — Node.js, Express, Java and Spring Boot. Designed REST and GraphQL APIs, authentication and database access for web applications.",
    "Cloud and delivery — AWS Lambda, API Gateway, Docker, Kubernetes and CI/CD. Reduced backend response times by 45% at CDx Diagnostics.",
    "Quality — Jest, React Testing Library, Postman and Bruno. Maintained 90%+ coverage at Walmart and 95%+ UI coverage at CDx.",
    "Payments and modernization — ACH, wire and instant payments, OAuth 2.0, mTLS and webhooks. Used agentic workflows to model legacy applications at FIS."
],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git"
    },
    {
      skillName: "jenkins",
      fontAwesomeClassname: "fab fa-jenkins"
    },
    // {
    //   skillName: "Jira",
    //   fontAwesomeClassname: "fab fa-jira"
    // },
    // {
    //   skillName: "Confluence",
    //   fontAwesomeClassname: "fab fa-confluence"
    // },
    // {
    //   skillName: "jenkins",
    //   fontAwesomeClassname: "fab fa-jenkins"
    // },
    // {
    //   skillName: "kafka",
    //   fontAwesomeClassname: "fab fa-kafka"
    // },
    // {
    //   skillName: "kubernetes",
    //   fontAwesomeClassname: "fab fa-kubernetes"
    // },
    // {
    //   skillName: "redux",
    //   fontAwesomeClassname: "fab fa-redux"
    // },
    // {
    //   skillName: "mongodb",
    //   fontAwesomeClassname: "fab fa-mongo-db"
    // },
    // {
    //   skillName: "figma",
    //   fontAwesomeClassname: "fab fa-figma"
    // },
    // {
    //   skillName: "invision",
    //   fontAwesomeClassname: "fab fa-invision"
    // },
    // {
    //   skillName: "jira",
    //   fontAwesomeClassname: "fab fa-jira"
    // },
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "The University of Texas at Dallas - Texas, USA",
      logo: require("./assets/images/utdLogo.png"),
      subHeader: "Master of Business Administration, Digital Product Management",
      duration: "August 2022 - December 2024",
      desc: "",
      descBullets: [
        "CGPA: 3.74",
        "Dean's Excellence Scholar"
      ]
    },
    {
      schoolName: "The University of Texas at Dallas - Texas, USA",
      logo: require("./assets/images/utdLogo.png"),
      subHeader: "Master of Science, Information Technology and Management",
      duration: "August 2022 - December 2024",
      desc: "",
      descBullets: [
        "CGPA: 3.94",
        "Dean's Excellence Scholar",
        "Summa Cum Laude"
      ]
    },
    {
      schoolName: "Jawaharlal Nehru Technological University - Hyderabad, India",
      logo: require("./assets/images/jntuLogo.png"),
      subHeader: "Bachelor of Technology in Computer Science Engineering",
      duration: "August 2016 - August 2020",
      // desc: "Ranked top 5% in the program. Took courses about Software Engineering, Web Security, Operating Systems, ...",
      descBullets: ["CGPA: 3.95"]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false,
  coreExpertise: [
    emoji("⚡ Languages & Core Stack: Python, TypeScript, JavaScript (ES6+), Java, and SQL for modern full-stack engineering."),
    emoji("🧠 Python & Data: Building Python data pipelines, ETL flows, Django/Flask/FastAPI services, and PyTest-driven backend systems."),
    emoji("🤖 AI / ML / CV: Delivering computer-use agents, computer vision, OpenCV, PyTorch, LLM integrations, model evaluation, and AI-assisted development."),
    emoji("🌐 Web Development: Creating React.js, Next.js, TypeScript, REST/GraphQL apps with responsive, single-page, and micro-frontend experiences."),
    emoji("⚙️ Backend & APIs: Designing Python REST APIs, Node.js services, Spring Boot microservices, and asynchronous/background processing."),
    emoji("🗄️ Databases & Cloud: Working with PostgreSQL, MySQL, MongoDB, DynamoDB, AWS, Docker, Kubernetes, CI/CD, Jenkins, and GitHub Actions."),
    emoji("✅ Testing & Quality: Building robust test suites with PyTest, Jest, JUnit, React Testing Library, and 95%+ coverage standards."),
    emoji("🤝 Environments: Thriving in research-lab, Agile/Scrum, Unix/Linux, and cross-functional collaboration settings with researchers and data scientists.")
  ],
  whatILoveDoing: [
    emoji("🧠  Solving complex engineering challenges with innovative and scalable solutions."),
    emoji("🚀  Building end-to-end products—from concept and architecture to deployment and optimization."),
    emoji("⚙️  Optimizing system performance by reducing latency, enhancing efficiency, and implementing automation."),
    emoji("🤝  Collaborating with cross-functional teams to drive seamless product development."),
    emoji("👨‍🏫  Mentoring and leading engineers to foster innovation and technical excellence.")
  ],
  industries: [
    emoji("💳  Fintech & Banking: Core banking systems, transaction processing, security compliance."),
    emoji("🏥  Healthcare & AI: AI-driven healthcare automation and data processing."),
    emoji("🛒  E-commerce & SaaS: Scalable SaaS platforms, cloud-based microservices.")
  ],
  passion: [
    emoji("🔥  Pushing the boundaries of web development, AI, and cloud computing."),
    emoji("🎯  Creating impactful, intuitive, and high-performance software."),
    emoji("💡  Innovating with cutting-edge technologies and frameworks.")
  ],
  displayCodersrank: true // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};


// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Sr. Software Engineer",
      company: "FIS",
      companylogo: require("./assets/images/fis-mark.png"),
      date: "September 2026 – Present",
      desc: "",
      descBullets: [
        "Led technical coordination for Sardine fraud monitoring across two banking platforms covering ACH, wire and instant payments.",
        "Co-designed the risk scoring workflow across React, Node.js and AWS Lambda, including Kong API routing and webhook updates after review.",
        "Resolved OAuth 2.0 and mTLS issues and used Bruno to trace all four sandbox risk levels to the rules that triggered them.",
        "Served as acting technical lead across US and India teams and as the primary contact for Sardine.",
        "Partnered with Orion AI Factory to model legacy business logic and technology dependencies for modernization."
      ]
    },
    {
      role: "Software Engineer III (Full Stack)",
      company: "Sam’s Club (Walmart)",
      companylogo: require("./assets/images/samsclubLogo.png"),
      date: "May 2025 – August 2026",
      desc: "",
      descBullets: [
        "Owned the Digital Buy Plan React micro frontend and API integration. Built Node.js and Express services with request validation, pagination and error handling.",
        "Co-designed APIs with data scientists for the Buy Quantity Tool, supporting purchasing decisions across millions of products.",
        "Shipped the Club Alignment Tool from prototype to production with Redux state management.",
        "Maintained 90%+ coverage across 1,000+ tests with Jest and React Testing Library."
      ]
    },
    {
      role: "Senior Full Stack Engineer",
      company: "CDx Diagnostics",
      companylogo: require("./assets/images/cdx.jpeg"),
      date: "September 2024 – May 2025",
      desc: "",
      descBullets: [
        "Rebuilt the imaging interface with React, Next.js and TypeScript, cutting load time by 40%.",
        "Built Node.js and Express APIs with MongoDB and JWT authentication. Reduced redundant requests with GraphQL and React Query.",
        "Delivered WCAG-compliant image controls and led UI testing with 95%+ coverage, cutting frontend bug reports by 50%."
      ]
    },
    {
      role: "Full Stack Engineer",
      company: "UT Dallas · AIMDB SOC",
      companylogo: require("./assets/images/utdLogo.png"),
      date: "August 2023 – August 2024",
      desc: "",
      descBullets: [
        "Delivered AI research applications with Java, React and Node.js. Built REST and GraphQL APIs and optimized PostgreSQL and MongoDB queries.",
        "Built interactive D3.js and ECharts dashboards and mentored 200+ students in software engineering."
      ]
    },
    {
      role: "Full Stack Engineer",
      company: "CDx Diagnostics",
      companylogo: require("./assets/images/cdx.jpeg"),
      date: "August 2021 – August 2022",
      desc: "",
      descBullets: [
        "Led five engineers delivering a React and Node.js platform for 200+ monthly active users.",
        "Secured REST APIs with JWT and integrated Postman tests into CI, cutting regression detection time by 25%.",
        "Cut backend response times by 45% using AWS Lambda and API Gateway and reduced monthly AWS costs by 20%."
      ]
    },
    {
      role: "Software Development Engineer",
      company: "Temenos",
      companylogo: require("./assets/images/temenosLogo1.png"),
      date: "May 2019 – August 2021",
      desc: "",
      descBullets: [
        "Built React components for banking applications serving 100,000+ customers.",
        "Developed multithreaded Java and Spring Boot microservices and integrated REST and WebSocket APIs for live financial dashboards."
      ]
    }
  ]
};


/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const featuredWork = [
  {
    "id": "payments",
    "company": "FIS",
    "title": "Connecting payment risk evaluation across services",
    "stack": "React · Node.js · AWS Lambda · Kong · Sardine",
    "result": "Secure, responsive fraud monitoring integrated across business and commercial banking systems",
    "problem": "Business and commercial banking platforms needed a defined fraud monitoring flow for ACH, wire and instant payments.",
    "contribution": "Co-designed the integration across React, Node.js, TypeScript and AWS Lambda. Served as the primary Sardine liaison and provided acting technical lead coverage across US and India teams.",
    "engineering": "Reviewed API contracts, payment payloads and webhook-driven status updates. Resolved OAuth 2.0 and mTLS access issues and used Bruno to trace sandbox responses to matched rules.",
    "outcome": "Verified four amount-based risk levels and documented repeatable tests. Clarified open questions around failure handling and final payment disposition during integration planning."
  },
  {
    "id": "retail",
    "company": "Sam’s Club (Walmart)",
    "title": "From purchase recommendations to planning tools",
    "stack": "React · TypeScript · Node.js · Redux · Chart.js",
    "result": "Club Alignment Tool shipped from prototype to production",
    "problem": "Merchants needed to compare purchase quantities and seasonal demand before committing to a buying plan.",
    "contribution": "Owned frontend development and API integration for Digital Buy Plan. Partnered with data scientists on recommendation APIs and took the Club Alignment Tool from its initial architecture through the first release.",
    "engineering": "Connected optimization APIs to the Buy Quantity Tool. Used React Context and localStorage to retain scenario inputs and Chart.js to compare forecasts and recommended quantities.",
    "outcome": "Delivered tools supporting inventory decisions for millions of products. Maintained 90%+ coverage across 1,000+ tests and supported production releases."
  },
  {
    "id": "clinical",
    "company": "CDx Diagnostics",
    "title": "A faster clinical imaging workflow",
    "stack": "React · Next.js · Node.js · GraphQL · OpenSeadragon",
    "result": "40% reduction in interface load time",
    "problem": "Pathologists needed responsive access to large imaging datasets and controls for examining diagnostic images.",
    "contribution": "Worked with clinicians to rebuild the interface in React, Next.js and TypeScript. Developed clinical data APIs and keyboard-accessible filtering and image controls.",
    "engineering": "Combined lazy loading and server-side rendering with GraphQL and React Query caching. Used OpenSeadragon and CSS filters for brightness, gamma and contrast adjustments.",
    "outcome": "Reduced load time by 40%. Led automated UI testing to 95%+ coverage and reduced frontend bug reports by 50%."
  }
];

const bigProjects = {
  title: "Projects",
  // subtitle: "SOME PROJECTS IN STARTUPS, COMPANIES THAT I HELPED TO CREATE THEIR TECH",
  projects: [
    {
      image: require("./assets/images/maple.jpg"),
      projectName: "Municipality Records Maintenance System",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/17JNhOlShlLRq1JFPMkOxjWbLWO7onOJn/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/atsLogo.png"),
      projectName: "RapidHire",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: ""//to do
        }
      ]
    },
    {
      image: require("./assets/images/cdx.jpeg"),
      projectName: "Diagnosis Portal",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/1a6dRmqDeRyUaFd5u0MF2RdG04GUOkF0w/view?usp=drive_link"
        }
      ]
    },
    {
      image: require("./assets/images/airbnbLogo.png"),
      projectName: "Austin Airbnb Listings Visualization",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/1nnOYsLVqbvwkQYglhqYLEKJKzx2mUNrC/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/sap.png"),
      projectName: "Unveiling COVID Vaccination Insights in Pennsylvania",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/1z1ymkqlUaMgHBD7RFzIsIyVN4Uk2wLEV/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/sap.png"),
      projectName: "Consumer Lending Application",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/1SDMvjZOxZEk8z8QzMJ4yAcbea9-J9NEQ/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/esp.jpg"),
      projectName: "Employee Sharing Platform",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/1WJRTHgLZMFHh0caFCDdfr1gy0qePtO_V/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/fika.png"),
      projectName: "Fika",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/1Upzs-iTtEak9YBL0wZ89RWTU2OrCpKoy/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/cvr.jpeg"),
      projectName: "CVR CSE Website",
      projectDesc: "",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://cvr.ac.in/cse/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/tripShare.png"),
      projectName: "Trip Itinerary Sharing Platform",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/1Dpmf24nLklxI9yflqJ-3aR_sIxipMxAQ/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/toDoList.jpg"),
      projectName: "MERN Stack To-Do List Implementation",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://github.com/harshithaxkatakam/to-do-list-mern"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/moneyflix.png"),
      projectName: "Moneyflix",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/1OFZ_x5J6bOPkaTKoEhlT87WawVXsfIvq/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/expedia.jpg"),
      projectName: "Expedia Enhancements",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/12JTfrohUPHaHz3uiXHLiADD5Y2Mop5ux/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/polly.png"),
      projectName: "Text-to-Speech Converter",
      projectDesc: "",
      footerLink: [
        {
          name: "Github",
          url: "https://github.com/harshithaxkatakam/polly-app"
        },
        {
          name: "Artifacts",
          url: "https://polly-app-harshithaxkatakams-projects.vercel.app/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/parkup.png"),
      projectName: "Park Up",
      projectDesc: "",
      footerLink: [
        {
          name: "Artifacts",
          url: "https://drive.google.com/file/d/1kV8ioMlEnFGPu51lP3LxXvUh4N0u_Oyt/view?usp=sharing"
        }
        //  you can add extra buttons here.
      ]
    },
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "IBM Full Stack Developer Professional · AWS Solutions Architect Associate · Kony Frontend Developer Expert",

  achievementsCards: [
    {
      title: "AWS Certified Solutions Architect",
      subtitle: "Amazon Web Services Certified (Valid until Nov 2028)",
      image: require("./assets/images/aws.jpeg"),
      imageAlt: "AWS Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.credly.com/badges/fc7b8c8e-9a33-4778-aabd-fa25b59cf856"
        }
      ]
    },
    {
      title: "Developing Back-End Apps with Node.js and Express",
      subtitle: "IBM Certified",
      image: require("./assets/images/ibmLogo.png"),
      imageAlt: "IBM Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.coursera.org/account/accomplishments/verify/RSSYJGZWOCDB"
        }
      ]
    },
    {
      title: "Developing Front-End Apps with React",
      subtitle: "IBM Certified",
      image: require("./assets/images/ibmLogo.png"),
      imageAlt: "IBM Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.coursera.org/account/accomplishments/verify/5W3IRE0J4KUT"
        }
      ]
    },
    {
      title: "Getting Started with Git and GitHub",
      subtitle: "IBM Certified",
      image: require("./assets/images/ibmLogo.png"),
      imageAlt: "IBM Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.coursera.org/account/accomplishments/verify/LB67U5QA8FGB"
        }
      ]
    },
    {
      title: "Introduction to HTML, CSS, & JavaScript",
      subtitle: "IBM Certified",
      image: require("./assets/images/ibmLogo.png"),
      imageAlt: "IBM Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.coursera.org/account/accomplishments/verify/4FIHDZ8GDVFG"
        }
      ]
    },
    {
      title: "Introduction to Cloud Computing",
      subtitle: "IBM Certified",
      image: require("./assets/images/ibmLogo.png"),
      imageAlt: "IBM Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.coursera.org/account/accomplishments/verify/FRVXZ9ZT6D2B"
        }
      ]
    },
    {
      title: "Introduction to Software Engineering",
      subtitle: "IBM Certified",
      image: require("./assets/images/ibmLogo.png"),
      imageAlt: "IBM Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.coursera.org/account/accomplishments/verify/49NML8A4MHEG"
        }
      ]
    },
    {
      title: "Project Initiation: Starting a Successful Project",
      subtitle: "Google Certified",
      image: require("./assets/images/googleLogo.png"),
      imageAlt: "Google Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.coursera.org/account/accomplishments/verify/UGKRJYK9W79A"
        }
      ]
    },
    {
      title: "Foundations of Project Management",
      subtitle: "Google Certified",
      image: require("./assets/images/googleLogo.png"),
      imageAlt: "Google Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.coursera.org/account/accomplishments/verify/D9JT7UNMRGEZ"
        }
      ]
    },
    {
      title: "Generative AI at SAP",
      subtitle: "SAP Certified",
      image: require("./assets/images/sapLogo.jpg"),
      imageAlt: "SAP Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://open.sap.com/verify/openSAP"
        }
      ]
    },
    {
      title: "Front-End Developer Expert",
      subtitle: "Kony Certified",
      image: require("./assets/images/konyLogo.webp"),
      imageAlt: "Kony Logo",
      footerLink: [
        {
          name: "Certification",
          url: ""
        }
      ]
    },
    {
      title: "KONY DBX Developer - Certified Expert",
      subtitle: "Kony Certified",
      image: require("./assets/images/konyLogo.webp"),
      imageAlt: "Kony Logo",
      footerLink: [
        {
          name: "Certification",
          url: ""
        }
      ]
    },
    {
      title: "Kony Certified Developer",
      subtitle: "Kony Certified",
      image: require("./assets/images/konyLogo.webp"),
      imageAlt: "Kony Logo",
      footerLink: [
        {
          name: "Certification",
          url: ""
        }
      ]
    },
    {
      title: "Oracle Database 11g: Program with PL/SQL",
      subtitle: "Oracle Certified",
      image: require("./assets/images/oracleLogo.jpg"),
      imageAlt: "Oracle Logo",
      footerLink: [
        {
          name: "Certification",
          url: ""
        }
      ]
    },
    {
      title: "Oracle Database 12c: SQL Fundamentals",
      subtitle: "Oracle Certified",
      image: require("./assets/images/oracleLogo.jpg"),
      imageAlt: "Oracle Logo",
      footerLink: [
        {
          name: "Certification",
          url: ""
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};


// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "", // https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "", //https://bit.ly/saadpasta-slides
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  url: greeting.resumeLink,
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Based in Harrison, NJ. Contact me about full-stack engineering, payments and product development.",
  number: "(+1) 682-373-3508",
  email_address: "harshithaxkatakam@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  featuredWork,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
