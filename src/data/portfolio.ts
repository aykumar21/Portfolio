export const profile = {
  name: "Ayush Kumar",
  title: "Edge AI & Autonomous Systems Engineer",
  tagline:
    "Computer Vision · Intelligent UAV & Robotic Systems · ROS 2 / PX4 · EV Powertrain",
  location: "Taiwan",
  linkedin: "https://www.linkedin.com/in/ayush-kumar-7b2a59142/",
  github: "https://github.com/aykumar21",
  about:
    "Engineer focused on production-grade autonomous systems—edge AI inference, real-time UAV pipelines, and industrial data platforms. I integrate hardware, firmware, and ML into deployable systems with measurable latency and reliability outcomes. Collaborative, adaptable, and driven to ship solutions that work in the field—not just in simulation.",
  experienceYears: "3+ years",
  education: {
    current:
      "M.S. Computer Science & Information Engineering — National Chung Cheng University, Taiwan",
    degree:
      "B.Tech Electrical & Electronics Engineering — NIT Delhi (2021–2025)",
    school: "Kendriya Vidyalaya, New Delhi",
  },
};

export const focusAreas = [
  {
    id: "uav",
    label: "Autonomous UAV Systems",
    detail: "ROS 2 · MAVROS · PX4 · Gazebo · Jetson Nano · MQTT",
    icon: "drone",
  },
  {
    id: "edge",
    label: "Edge AI & Computer Vision",
    detail: "Real-time inference · GPS waypoint injection · Flood/disaster response",
    icon: "cpu",
  },
  {
    id: "ev",
    label: "EV & Battery Systems",
    detail: "BMS · MATLAB/Simulink · Cell balancing · Powertrain modeling",
    icon: "battery",
  },
  {
    id: "data",
    label: "Industrial Analytics",
    detail: "Power BI · Grid analytics · Theft detection · Business KPIs",
    icon: "chart",
  },
];

export const experience = [
  {
    role: "Visiting Scholar",
    org: "National Chung Cheng University",
    period: "Aug 2025 – Nov 2025",
    location: "Minhsiung, Taiwan",
    type: "Industry Systems",
    highlights: [
      "Optimized end-to-end latency of edge-AI autonomous UAV stack: image acquisition, AI inference, GPS coordinate translation.",
      "Configured Jetson Nano for real-time camera inference; published target GPS over MQTT for live monitoring and dynamic PX4 waypoint injection.",
    ],
  },
  {
    role: "Research Intern",
    org: "National Chung Cheng University — AI & Sustainable Development",
    period: "Dec 2024 – Jun 2025",
    location: "Minhsiung, Taiwan",
    type: "Robotics Engineering",
    highlights: [
      "Built AI-based smart flight control for UAVs: ROS 2 Humble, Gazebo, ML integration for disaster-response scenarios.",
      "End-to-end Edge-AI UAV: ROS2, MAVROS, PX4, Gazebo Classic, real-time inference for flood detection.",
    ],
  },
  {
    role: "Summer Research Intern",
    org: "NIT Delhi",
    period: "Jun 2024 – Jul 2024",
    location: "Delhi, India",
    type: "Energy & Grid",
    highlights: [
      "Electricity theft detection using Deep Learning, CNN, and time-series forecasting for grid stability and operational efficiency.",
      "Published IEEE paper on cost-effective data-driven detection approaches.",
    ],
  },
  {
    role: "Design Team Coordinator",
    org: "IEEE Delhi Section Student Network",
    period: "Jul 2023 – Jun 2024",
    location: "Delhi, India",
    type: "Technical Leadership",
    highlights: [
      "Led design operations for IEEE Delhi Section initiatives and large-scale technical events.",
    ],
  },
  {
    role: "Student Member",
    org: "IEEE",
    period: "Jan 2022 – Jun 2024",
    location: "Global",
    type: "Events & Systems",
    highlights: [
      "Coordinated IEEE Power India International Conference 2022 (PIICON); supervised posters, banners, brochures, and conference assets.",
    ],
  },
  {
    role: "Webmaster / Head, Design",
    org: "IEEE NIT Delhi",
    period: "Jan 2022 – May 2024",
    location: "NIT Delhi",
    type: "Engineering",
    highlights: [
      "Webmaster and design lead; Best Employee of the Year (2022). Built conference web presence and brand systems.",
    ],
  },
  {
    role: "Summer Research Intern",
    org: "NIT Delhi",
    period: "Jun 2023 – Jul 2023",
    location: "Delhi, India",
    type: "EV Engineering",
    highlights: [
      "Battery management systems: charging/discharging, pack design & modeling, cell balancing, drive-cycle analysis in MATLAB/Simulink.",
    ],
  },
  {
    role: "Data Science Intern",
    org: "Exposys Data Labs",
    period: "May 2023 – Jun 2023",
    location: "Bengaluru, India",
    type: "Applied ML",
    highlights: [
      "Industry solutions across energy, defense, medical, and AI domains.",
    ],
  },
  {
    role: "Creative Team Lead",
    org: "Social Reformation Cell, NIT Delhi",
    period: "Jan 2023 – May 2024",
    location: "Delhi, India",
    type: "Program Leadership",
    highlights: [
      "Led UDAAN education program for underprivileged children; coordinated blood donation drive with Indian Red Cross.",
    ],
  },
  {
    role: "Executive Committee Member",
    org: "Social Reformation Cell",
    period: "Sep 2022 – May 2024",
    location: "Delhi, India",
    type: "Operations",
    highlights: [
      "Executive board — community programs improving quality of life and dignity in society.",
    ],
  },
  {
    role: "Web Designer",
    org: "180 Degrees Consulting NIT Delhi",
    period: "Aug 2022 – Dec 2022",
    location: "Delhi, India",
    type: "Design",
    highlights: ["Consulting nonprofit web and design deliverables."],
  },
  {
    role: "Student Volunteer",
    org: "Startup Centre for Innovation & Entrepreneurship, NIT Delhi",
    period: "Jan 2023 – May 2023",
    location: "New Delhi, India",
    type: "Innovation",
    highlights: ["Supported entrepreneurship and innovation programs on campus."],
  },
];

export const projects = [
  {
    name: "GPS Navigation for Autonomous UAV in Flood Hazards",
    period: "Apr 2025 – May 2025",
    stack: ["PX4", "GPS", "UAV", "Disaster Response"],
    description:
      "Industrial navigation pipeline for autonomous UAV operations in flood hazard environments.",
  },
  {
    name: "Fault-Tolerant UAV Flight Control (ROS 2 / Gazebo-PX4)",
    period: "Mar 2025 – Apr 2025",
    stack: ["ROS 2", "MAVLink", "Gazebo", "PX4"],
    description:
      "Robust offboard communication loss handling and MAVLink timeout strategy—validated for disaster-response flood detection.",
  },
  {
    name: "Edge-AI UAV System — Flood Detection",
    period: "2024 – 2025",
    stack: ["Jetson", "MQTT", "ROS2", "MAVROS", "PX4"],
    description:
      "Production-oriented edge stack: real-time inference, waypoint injection, and simulation-to-field integration.",
  },
  {
    name: "Electricity Theft Detection — Grid Analytics",
    period: "Jun 2024 – Jul 2024",
    stack: ["CNN", "LSTM", "Time Series", "Python"],
    description:
      "Cost-effective deep learning and forecasting for utility grid theft detection at scale.",
  },
  {
    name: "EV Powertrain Development (TATA Nexon-inspired)",
    period: "Jan 2024 – Feb 2024",
    stack: ["MATLAB", "Simulink", "BMS", "PID"],
    description:
      "Full vehicle model: motor, H-bridge converter, battery pack, regenerative braking, vehicle dynamics.",
  },
  {
    name: "Battery Management System — EV",
    period: "Jun 2023 – Jul 2023",
    stack: ["Simulink", "Cell Balancing", "BMS"],
    description:
      "Passive and active cell balancing models with lifecycle and drive-cycle optimization.",
  },
  {
    name: "Zomato Customer & Restaurant Analysis",
    period: "Sep 2024",
    stack: ["Python", "Analytics"],
    description: "Data-driven insights for customer preferences, restaurant performance, and promotions.",
  },
  {
    name: "Blinkit Sales & Performance — Power BI",
    period: "Aug 2024",
    stack: ["Power BI", "KPIs"],
    description: "Executive dashboards for sales, outlet performance, and customer ratings.",
  },
];

export const techStack = {
  robotics: ["ROS 2 Humble", "MAVROS", "PX4", "Gazebo", "MQTT", "Jetson Nano"],
  ml: ["PyTorch", "CNN", "LSTM", "Time Series", "Edge Inference", "Computer Vision"],
  ev: ["MATLAB", "Simulink", "BMS", "Cell Balancing", "EV Powertrain"],
  data: ["Python", "Power BI", "SQL", "Google Analytics"],
  web: ["Next.js", "HTML/CSS", "Full-stack APIs"],
};

export const certifications = [
  { name: "Ford EV Engineering Intermediate", issuer: "Forage", year: "2024" },
  { name: "Modeling of Electric Vehicles (MATLAB & Simulink)", issuer: "Skill-Lync", year: "2023" },
  { name: "Fundamentals of EV Chargers", issuer: "ASDC India", year: "2023" },
  { name: "Supervised Machine Learning", issuer: "Stanford / Coursera", year: "2023" },
  { name: "MATLAB", issuer: "MathWorks", year: "2023" },
  { name: "Data Analytics Consulting", issuer: "KPMG / Forage", year: "2023" },
  { name: "Google Analytics", issuer: "Google Skillshop", year: "2023" },
  { name: "Frontend Development — HTML", issuer: "Great Learning", year: "2021" },
];

export const publications = [
  {
    title:
      "Comprehensive Analysis of Cost-Effective Data-Driven Approaches for Electricity Theft Detection",
    venue: "IEEE",
    link: "https://ieeexplore.ieee.org/document/10995142",
    note: "Industrial grid analytics—precision and sensitivity vs. baseline ML methods.",
  },
];

export const awards = [
  { title: "IEEE Delhi Section Student Network — Certificate of Excellence", year: "2024" },
  { title: "Best Employee of the Year — IEEE NIT Delhi", year: "2022" },
  { title: "JEE Mains — Top 3 percentile (10L+ candidates)", year: "2021" },
  { title: "IEEE Collabratec — Diamond Badge, Puzzler Quest L5", year: "2022" },
];

export const githubRepos = [
  { name: "Drone_TEEP_Project", desc: "UAV / disaster-response systems" },
  { name: "TEEP_2025", desc: "Taiwan engineering exchange project" },
  { name: "Passive-cell-balancing", desc: "EV BMS cell balancing models" },
  { name: "solar-panel-integration-in-EV", desc: "Solar-EV integration" },
  { name: "Blinkit-Data-Analysis_Power-BI", desc: "Retail KPI dashboards" },
  { name: "Zomato-Data-Analysis", desc: "Food delivery analytics" },
];

export const languages = [
  { lang: "English", level: "Full professional" },
  { lang: "Hindi", level: "Native" },
  { lang: "Chinese", level: "Elementary" },
];
