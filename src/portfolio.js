/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "TranDev",
  title: "Hi, I'm Tran",
  subTitle: emoji(
    "Senior Software Engineer based in Amsterdam, NL with 11+ years building backend systems, distributed infrastructure, and platform engineering across collaboration tools, insurance fraud detection, and geolocation security. Strong track record of making critical architecture decisions, leading platform initiatives, and delivering production systems independently."
  ),
  resumeLink: "", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/phantran",
  // linkedin: "https://www.linkedin.com/in/yourusername",
  gmail: "aftrans.dev@gmail.com",
  website: "https://tpdev.netlify.app",
  // facebook: "https://www.facebook.com/yourusername",
  // medium: "https://medium.com/@yourusername",
  // stackoverflow: "https://stackoverflow.com/users/youruserid/yourusername",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Services Section

const skillsSection = {
  title: "Technical Skills",
  subTitle: "BACKEND AND DISTRIBUTED SYSTEMS ENGINEERING",
  skills: [
    emoji(
      "🚀 Languages: Python, Kotlin, Java, Go, JavaScript, Dart, C/C++"
    ),
    emoji(
      "🧩 Backend: Spring Boot, FastAPI, Django, Node.js, microservices, REST, gRPC, OData"
    ),
    emoji(
      "☁️ Cloud: AWS, GCP, Azure, Kubernetes, Docker, Terraform, ArgoCD, CI/CD"
    ),
    emoji(
      "💾 Data: Kafka, Elasticsearch, PostgreSQL, DynamoDB, Redis, MongoDB"
    ),
    emoji(
      "📱 Mobile/Frontend: Flutter, Vue.js, React, React Native"
    ),
    emoji(
      "🤖 AI Tools: Claude Code, Cursor"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "Kotlin",
      fontAwesomeClassname: "fab fa-android"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "Go",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Dart / Flutter",
      fontAwesomeClassname: "fab fa-android"
    },
    {
      skillName: "C/C++",
      fontAwesomeClassname: "fas fa-microchip"
    },
    {
      skillName: "Spring Boot",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "FastAPI",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "Django",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "GCP",
      fontAwesomeClassname: "fab fa-google"
    },
    {
      skillName: "Azure",
      fontAwesomeClassname: "fab fa-microsoft"
    },
    {
      skillName: "Kubernetes",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Terraform",
      fontAwesomeClassname: "fas fa-layer-group"
    },
    {
      skillName: "ArgoCD",
      fontAwesomeClassname: "fas fa-sync-alt"
    },
    {
      skillName: "Kafka",
      fontAwesomeClassname: "fas fa-stream"
    },
    {
      skillName: "Elasticsearch",
      fontAwesomeClassname: "fas fa-search"
    },
    {
      skillName: "PostgreSQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "DynamoDB",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "Redis",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "MongoDB",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "React",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Vue.js",
      fontAwesomeClassname: "fab fa-vuejs"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "University of Passau",
      logo: require("./assets/images/skill.svg"),
      subHeader: "Master of Science in Computer Science",
      duration: "2020 - 2021",
      desc: "Programming and Software Systems",
      descBullets: [
        "MSc Computer Science"
      ]
    },
    {
      schoolName: "University of Zürich",
      logo: require("./assets/images/skill.svg"),
      subHeader: "Master of Science in Computer Science",
      duration: "2017 - 2019",
      desc: "Software Systems and Data Science",
      descBullets: [
        "MSc Computer Science"
      ]
    },
    {
      schoolName: "HCMC University of Technology",
      logo: require("./assets/images/skill.svg"),
      subHeader: "Bachelor of Engineering in Electrical and Electronics Engineering",
      duration: "2010 - 2015",
      desc: "Electrical and Electronics Engineering",
      descBullets: ["BEng degree"]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Backend Development",
      progressPercentage: "95%"
    },
    {
      Stack: "Frontend Development", //Insert stack or technology you have experience in
      progressPercentage: "82%" //Insert relative proficiency in percentage
    },
    {
      Stack: "DevOps & Cloud",
      progressPercentage: "75%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Miro · Amsterdam, NL",
      date: "Oct 2023 – Present",
      desc: "Built and led a platform at Miro that handles the full settings lifecycle out of the box: CRUD, storage, and serving, improving consistency, speed, and quality of settings management across domains.",
      descBullets: [
        "Led an AI model governance platform controlling permitted AI models/providers across all AI features, adopted by 5+ product AI teams",
        "Built a data migration service for enterprise customers to handle inter-organisation asset transfers, replacing a manual and error-prone process"
      ]
    },
    {
      role: "Senior Software Engineer",
      company: "Friss · Utrecht, Netherlands",
      date: "June 2021 – September 2023",
      desc: "Built and maintained a data visualization web app and backend service for insurance fraud detection and overhauled data processing pipelines.",
      descBullets: [
        "Redesigned processing to be around 40% faster, more accurate, and reliable under peak load",
        "Helped four engineering teams align on common service build/operate patterns and reduced duplicated work",
        "Owned an internal web app improving data visibility, debugging, and admin operations"
      ]
    },
    {
      role: "Lead Full-Stack Engineer",
      company: "GeoComply",
      date: "November 2019 – March 2021",
      desc: "Led a team of 4 to 5 engineers building real-time geolocation fraud detection software for a global customer base.",
      descBullets: [
        "Built for millisecond-level detection accuracy while keeping false positives low for legitimate users",
        "Introduced automated testing and deployment practices later adopted by the wider department",
        "Worked closely with product owners on roadmap prioritisation and UX designers on customer-facing features"
      ]
    },
    {
      role: "Research Assistant",
      company: "ETH Zurich, Social Network Research Lab · Zurich, Switzerland",
      date: "November 2018 – September 2019",
      desc: "Built software tools and data pipelines for academic researchers to analyze large social networks and detect unusual patterns.",
      descBullets: [
        "Collaborated regularly with researchers to translate analytical needs into working software"
      ]
    },
    {
      role: "Software Developer",
      company: "Vay Sports AG · Zurich, Switzerland",
      date: "June 2018 – December 2018",
      desc: "Owned backend development of a real-time AI fitness coaching app and integrated the computer vision model at the core of the product.",
      descBullets: [
        "Built the API layer and contributed to the mobile frontend; the service launched and reached real users"
      ]
    },
    {
      role: "Software Engineer",
      company: "Robert Bosch Engineering Solutions · Vietnam",
      date: "July 2015 – July 2017",
      desc: "Developed software for safety-critical automotive systems (Cruise Control and Forward Collision Warning) under AUTOSAR and ISO 26262.",
      descBullets: [
        "Owned a module end-to-end and collaborated closely with hardware engineers on real-world validation",
        "Awarded for outstanding engineering contributions"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Featured Projects",
  subtitle: "SELECTED PLATFORM AND SYSTEMS WORK",
  projects: [],
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Open to discussing backend and distributed systems opportunities.",
  email_address: "aftrans.dev@gmail.com"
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
  contactInfo,
  isHireable
};
