// Single source of truth. Empty strings are hidden in the UI until you fill them in.
export const profile = {
  name: "Daksh Pethani",
  headline: "Aspiring Cloud Engineer | Backend Developer | DevOps Enthusiast",
  label: "CLOUD / BACKEND / INFRASTRUCTURE",
  tagline: "Building reliable digital systems.",
  intro: "I am an Information Technology undergraduate with a Diploma in Computer Engineering, interested in building reliable backend applications and cloud-based infrastructure. My technical interests include AWS, infrastructure monitoring, Linux, containerization, and backend engineering. Through hands-on projects and technical leadership, I am developing the practical skills required to design, deploy, and maintain reliable software systems.",
  status: "B.Tech Information Technology (pursuing), Dharmsinh Desai University",
  caption: "Interested in AWS cloud infrastructure, backend systems, and infrastructure monitoring.",
  github: "https://github.com/dakshpethani",
  linkedin: "", // e.g. https://www.linkedin.com/in/your-handle
  email: "",    // e.g. you@example.com
  resume: "/resume.pdf",
  photo: "/profile.jpg",
};
export const nav = [["about","About"],["expertise","Expertise"],["experience","Experience"],["projects","Projects"],["education","Education"],["contact","Contact"]];
export const about = [
  "I'm Daksh Pethani, an Information Technology undergraduate at Dharmsinh Desai University (DDU), passionate about Cloud Computing, DevOps, and Backend Development.",
  "My technical skills include AWS, Docker, Linux, Spring Boot, React, and MySQL, with foundational knowledge of GCP and Azure. Through my AWS Cloud Training Internship and projects like CloudOps and AWS Three-Tier Architecture, I have gained practical experience in cloud infrastructure, application deployment, and server monitoring.",
  "I serve as the Workshop and Operations Head at the AWS Student Builders Group and am currently preparing for the AWS Certified Cloud Practitioner examination.",
];
export const expertise = [
  { title: "Cloud Engineering", text: "Understanding how cloud systems are built and run, with AWS as my main focus.", items: ["AWS cloud fundamentals","Cloud infrastructure concepts","Compute, storage, and networking concepts","Cloud deployment fundamentals","Basic understanding of Google Cloud and Microsoft Azure"], tech: ["AWS","GCP","Azure"] },
  { title: "Backend Engineering", text: "Building structured server-side applications and the APIs that front-ends depend on.", items: ["Java application development","Spring Boot applications","RESTful API development","Hibernate and JPA","Database integration","Layered application architecture"], tech: ["Java","Spring Boot","Hibernate","JPA","MySQL"] },
  { title: "DevOps and Infrastructure", text: "Running and observing applications, from the operating system up.", items: ["Linux fundamentals","Docker containerization","Git and GitHub","Infrastructure monitoring","Prometheus metrics collection","Application deployment fundamentals"], tech: ["Linux","Docker","Prometheus","Git"] },
  { title: "Full-Stack Development", text: "Connecting interfaces to data so that a whole feature works end to end.", items: ["React interfaces","JavaScript","HTML and CSS","Frontend and backend integration","Database-driven applications"], tech: ["React","JavaScript","HTML5","CSS3"] },
];
// level: "project" = used in a project, "foundation" = foundational knowledge. Edit freely.
export const skills = [
  { group: "Cloud Platforms", items: [["Amazon Web Services","project"],["Google Cloud","foundation"],["Microsoft Azure","foundation"]] },
  { group: "Backend", items: [["Java","project"],["Spring Boot","project"],["REST APIs","project"],["Hibernate","project"],["JPA","project"]] },
  { group: "Infrastructure and DevOps", items: [["Linux","foundation"],["Docker","project"],["Prometheus","project"],["Git","project"],["GitHub","project"],["Kubernetes","foundation"]] },
  { group: "Frontend", items: [["React","project"],["JavaScript","project"],["HTML5","project"],["CSS3","project"]] },
  { group: "Databases", items: [["MySQL","project"],["SQL","project"],["PostgreSQL","project"]] },
  { group: "Programming", items: [["C","project"],["C++","project"],["python","project"],["Java","project"],["JavaScript","project"]] },
  { group: "Problem Solving", items: [["Data Structures and Algorithms","project"],["Object-Oriented Programming","project"],["Computational Complexity Analysis","foundation"]]}
];
export const experience = [{
  role: "AWS Cloud Training Intern", org: "SkillDisha TechLab Solution", dates: "May 2026 - July 2026",
  points: ["Learning AWS cloud fundamentals and core services.","Exploring cloud computing architecture.","Understanding cloud infrastructure and deployment concepts.","Developing foundational knowledge of cloud-based solutions."],
}];
export const leadership = {
  org: "AWS Student Builder Group", role: "Workshop & Operations Head", dates: "October 2026 - Present",
  points: ["Planning and coordinating workshops.","Supporting technical learning initiatives.","Coordinating operational activities.","Encouraging collaborative learning among members.","Supporting student engagement with AWS technologies."],
};
export const projects = [
  { no: "01", id: "cloudops", name: "CloudOps", title: "CloudOps — Server Monitoring & Infrastructure Management", category: "Cloud, DevOps and Infrastructure Monitoring",
    summary: "A centralized infrastructure monitoring platform designed to monitor server health, collect system metrics, visualize historical performance, and manage infrastructure alerts.",
    problem: "Managing infrastructure health becomes difficult when system metrics, server availability, and alerts are distributed across different tools.",
    solution: "CloudOps provides a centralized monitoring interface that combines system metrics, server management, historical performance visualization, and alert notifications.",
    features: ["CPU monitoring","Memory monitoring","Disk utilization monitoring","Server health monitoring","Historical metrics visualization","Prometheus integration","Custom monitoring agent","Alert management","Email notifications","Centralized monitoring dashboard"],
    stack: ["React","Java","Spring Boot","MySQL","Prometheus","Docker"],
    image: "project1.png", repo: "https://github.com/dakshpethani/CloudOps", demo: "https://cloud-ops-two.vercel.app/",
    arch: { flow: ["Monitoring Agent","Prometheus","Spring Boot API","React Dashboard"], support: ["MySQL","Email notifications"], supportFrom: 2 },
    details: "Edit this text to describe how the agent exposes metrics, how Prometheus scrapes them, and how the API stores and serves history and alert rules." },
  { no: "02", id: "three-tier", name: "Three-Tier Architecture", title: "Three-Tier Architecture", category: "Application Architecture and Infrastructure",
    summary: "A project demonstrating a structured application architecture with separate presentation, business logic, and database layers.",
    problem: "Overcoming the scalability, security, and availability limitations of traditional monolithic infrastructure through a secure, modular, and scalable AWS Three-Tier Architecture.",
    solution: "Designed and implemented an AWS Three-Tier Architecture that separates the presentation, application, and database layers into independent tiers. The solution leverages network isolation, load balancing, controlled access, and independent scaling to improve application security, availability, performance, and maintainability while ensuring efficient cloud resource utilization.",
    features: ["Network Isolation","High Availability","Secure Database Access","Infrastructure Security","Fault Tolerance","Cost Optimization"],
    stack: ["EC2 ","VPC","RDS","IAM","CloudWatch","Linux","Security Groups"], // add confirmed technologies
    image: "/project3.png", repo: "", demo: "",
    arch: { flow: ["Presentation Layer","Application Layer","Database Layer"], support: [] },
    details: "Add implementation and deployment details here once confirmed." },
  { no: "03", id: "linkedin-clone", name: "LinkedIn Clone", title: "LinkedIn Clone", category: "Full-Stack Application Development",
    summary: "A professional networking application project exploring the structure and user experience of a social networking platform. An independent learning project with no affiliation to LinkedIn.",
    problem: "This project was undertaken for learning purposes to bridge the gap between theoretical knowledge and practical implementation of Advanced Java technologies, focusing on server-side architecture, HTTP communication, session management, cookies, caching, and database connectivity.",
    solution: "Developed a LinkedIn-inspired web application as a hands-on learning project to explore Advanced Java technologies, server-side programming, HTTP request-response handling, session and cookie management, caching, and database operations through practical implementation.",
    features: [], stack: ["Advanced Java","Java Servlets","JDBC","Apache Tomcat","MVC"," DAO Design Pattern","Maven"], // add confirmed features and technologies
    image: "project2.png", repo: "", demo: "", arch: null,
    details: "Add implemented features and technologies here once confirmed." },
];
export const education = [
  { degree: "B.Tech in Information Technology", school: "Dharmsinh Desai University (DDU)", status: "Pursuing" },
  { degree: "Diploma in Computer Engineering", school: "Tapi Diploma Engineering College", status: "Completed" },
];
// Add `link` and `image` to show verification buttons.
export const certifications = {
  completed: [{ name: "AWS Cloud Foundations", link: "", image: "" },{ name: "CCNA Introduction", link: "", image: "" }],
  preparing: [{ name: "AWS Certified Cloud Practitioner examination" }],
};
export const learning = [
  ["AWS Cloud Practitioner preparation","Working through the exam domains and practice questions."],
  ["AWS core services","Going deeper on compute, storage, networking, and identity services."],
  ["Cloud architecture","Studying how reliable, scalable systems are designed."],
  ["Linux administration","Practising the command line, services, and permissions."],
  ["Containerization","Building and running applications with Docker."],
  ["DevOps practices","Learning delivery, monitoring, and operational habits."],
  ["Infrastructure automation","Exploring how to make environments repeatable."],
];
