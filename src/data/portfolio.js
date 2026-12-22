export const SITE = {
  domain: 'https://julhashossain.com',
  canonicalUrl: 'https://julhashossain.com/',
  name: 'Md. Julhas Hossain',
  shortName: 'Julhas Hossain',
  title: 'Md. Julhas Hossain | IoT, Embedded Systems & Robotics',
  description:
    'Personal engineering portfolio of Md. Julhas Hossain — specializing in IoT, embedded systems, microcontroller firmware, LoRaWAN networks, and robotics in Sydney, Australia.',
  tagline: 'IoT · Embedded Systems · Robotics',
  location: 'Sydney, NSW, Australia',
  email: 'julhas78@gmail.com',
  resumePath: '/Md_Julhas_Hossain_CV.pdf',
  resumeDownloadName: 'Md_Julhas_Hossain_CV.pdf',
  portraitPath: '/julhas.jpg',
  heroImagePath: '/images/hero-hardware.jpg',
  socials: {
    linkedin: 'https://www.linkedin.com/in/julhashossain/',
    github: 'https://github.com/julhas-hossain',
    scholar: 'https://scholar.google.com/citations?user=98uZGTgAAAAJ&hl=en',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const HERO = {
  eyebrow: 'IoT · Embedded Systems · Robotics',
  headline: 'Building intelligent systems where hardware meets software',
  subhead:
    'I am Md. Julhas Hossain, an embedded systems and IoT engineer based in Sydney. My work bridges microcontroller firmware, low-power wireless networks, sensor hardware, and autonomous robotics for practical real-world deployment.',
  specHighlights: [
    { label: 'Core Focus', value: 'IoT · Embedded · Robotics' },
    { label: 'Platforms', value: 'ESP32 · STM32 · AVR · ROS' },
    { label: 'Base', value: 'Sydney, Australia' },
  ],
};

export const ABOUT = {
  heading: 'Engineering connected hardware built for real environments',
  paragraphs: [
    'My engineering work centers on designing dependable systems from bare-metal microcontroller firmware and sensor interfacing up to cloud telemetry and autonomous navigation. Across industry roles and research, I have built LoRaWAN field nodes for bushfire sensing, RFID-backed tracking architectures for 2.7 million industrial LPG cylinders, and ROS-based mobile robots.',
    'With hands-on experience in C/C++, Python, FreeRTOS, ESP32, STM32, and AVR platforms, I approach technical problems from the hardware interface outward — prioritizing signal reliability, low-latency communication, energy efficiency, and maintainable system integration across smart cities, industrial automation, robotics, and e-health.',
  ],
  specializations: [
    {
      title: 'Internet of Things & Telemetry',
      detail: 'End-to-end device-to-cloud architectures over LoRaWAN, MQTT, HTTP/HTTPS, and AWS IoT.',
    },
    {
      title: 'Embedded Firmware & Hardware',
      detail: 'Real-time FreeRTOS firmware, board bring-up, sensor interfacing, and SPI/I2C/UART peripheral drivers.',
    },
    {
      title: 'Robotics & Edge Intelligence',
      detail: 'Autonomous indoor navigation with ROS, LIDAR, and SLAM alongside embedded machine learning.',
    },
  ],
  education: [
    {
      degree: 'Master of Information Technology in Internet of Things',
      shortDegree: 'MS IT in IoT',
      institution: 'Macquarie University',
      location: 'Sydney, NSW, Australia',
      period: 'July 2023 – June 2025',
    },
    {
      degree: 'B.Sc. in Computer Science and Engineering',
      shortDegree: 'Major in Artificial Intelligence',
      institution: 'North South University',
      location: 'Dhaka, Bangladesh',
      period: 'January 2015 – September 2019',
    },
  ],
};

/**
 * Data-driven experience timeline.
 */
export const EXPERIENCE = [
  {
    id: 'indicium-dynamics',
    role: 'Event Triage Specialist',
    company: 'Indicium Dynamics',
    period: 'October 2026 – Present',
    current: true,
    location: 'Fire Foresight',
    summary:
      'Monitor and validate AI-powered bushfire alerts through Fire Foresight, analysing imagery, IoT sensor data, and geospatial information.',
    highlights: [
      'Support incident prioritisation, false-positive filtering, and alert escalation.',
      'Contribute to continuous improvement of detection accuracy through data labelling and technical feedback.',
    ],
  },
  {
    id: 'dryad-networks',
    role: 'IoT Research Intern',
    company: 'Dryad Networks',
    period: 'November 2024 – June 2025',
    current: false,
    location: 'Environmental & Wildfire Sensing',
    summary:
      'Engineered field-configurable IoT sensing hardware and LoRaWAN network deployments for early wildfire detection and environmental monitoring.',
    highlights: [
      'Developed a customizable LoRaWAN-based IoT node on TTGO ESP32 featuring dynamic sensor selection, threshold configuration, and calibration via a responsive web interface.',
      'Planned and optimized LoRaWAN networks for deploying distributed bushfire detection sensors.',
      'Deployed, tested, and maintained field IoT sensors to maintain reliable wireless network performance.',
    ],
  },
  {
    id: 'meghna-group',
    role: 'Senior IoT Engineer',
    company: 'Meghna Group of Industries (MGI)',
    period: 'March 2022 – May 2023',
    current: false,
    location: 'Industrial Automation & Smart Factory',
    summary:
      'Led IoT infrastructure engineering and embedded firmware development for large-scale industrial automation and asset-tracking initiatives.',
    highlights: [
      'Architected connected hardware and software systems solving operational visibility challenges across industrial operations.',
      'Developed production embedded firmware for connected field devices.',
      'Delivered IoT and RFID-based LPG cylinder tracking and refueling detection engineered for 2.7 million LPG cylinders, plus IoT vehicle tracking with fuel pilferage detection.',
    ],
  },
  {
    id: 'creative-it-institute',
    role: 'IoT Developer',
    company: 'Creative IT Institute',
    period: 'October 2019 – March 2022',
    current: false,
    location: 'Embedded R&D & Technical Training',
    summary:
      'Conducted embedded systems and IoT research and development while designing practical robotics and connected-device curricula.',
    highlights: [
      'Led R&D across IoT biometric attendance, classroom scheduler displays, energy-predicting digital time switches, server temperature monitoring, smart home controls, autonomous indoor delivery robots, and educational robots.',
      'Taught hands-on embedded systems and IoT courses to over 200 in-person students and over 350 learners across programs.',
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'IoT Systems',
  'Embedded Systems',
  'Robotics',
  'Embedded AI & Software',
];

export const PROJECTS = [
  {
    slug: 'iot-lpg-cylinder-tracking',
    code: 'SYS-01',
    title: 'IoT LPG Cylinder Tracking System',
    category: 'IoT Systems',
    featured: true,
    span: 'wide',
    schematic: 'lpg-rfid',
    context: 'Meghna Group of Industries (MGI)',
    shortDescription:
      'Real-time RFID and IoT monitoring architecture for cylinder tracking and refueling detection scaled across 2.7 million LPG cylinders.',
    overview:
      'Designed and built an industrial IoT monitoring and tracking platform combining ESP32 hardware, RFID identification, MQTT messaging, and cloud dashboards to track cylinder movement and detect refueling events in real time.',
    problem:
      'Managing visibility, asset accountability, and refueling verification across an industrial fleet of 2.7 million LPG cylinders requires reliable edge capture synchronized with centralized cloud telemetry.',
    solution:
      'Integrated ESP32 microcontrollers with RFID sensing and MQTT telemetry publishing into Firebase, paired with a React monitoring interface for real-time tracking and status visibility.',
    contribution:
      'Led embedded firmware development and end-to-end IoT infrastructure design as Senior IoT Engineer at Meghna Group of Industries.',
    tech: ['ESP32', 'RFID', 'MQTT', 'Firebase', 'React'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'customizable-lorawan-iot-node',
    code: 'SYS-02',
    title: 'Customizable LoRaWAN IoT Node',
    category: 'Embedded Systems',
    featured: true,
    span: 'medium',
    schematic: 'lorawan-node',
    context: 'Dryad Networks Internship',
    shortDescription:
      'TTGO ESP32 LoRaWAN sensing node with an onboard responsive web interface for dynamic sensor selection, threshold tuning, and field calibration.',
    overview:
      'Built during the IoT Research Internship at Dryad Networks to simplify field deployment and configuration of bushfire and environmental LoRaWAN sensor nodes without firmware recompilation.',
    problem:
      'Environmental monitoring deployments often require adjusting attached sensors, alert thresholds, and calibration offsets in the field across varying site conditions.',
    solution:
      'Engineered firmware on the TTGO ESP32 pairing LoRaWAN uplink connectivity with a local responsive web configuration interface supporting dynamic sensor selection, threshold setup, and live calibration.',
    contribution:
      'Designed and implemented the embedded node firmware, configuration web interface, and LoRaWAN network testing during the internship at Dryad Networks.',
    tech: ['TTGO ESP32', 'LoRaWAN', 'C/C++', 'Responsive Web UI'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'automated-food-delivery-robot',
    code: 'SYS-03',
    title: 'Delivery Robot (ROS-based)',
    category: 'Robotics',
    featured: true,
    span: 'medium',
    schematic: 'ros-delivery',
    context: 'Autonomous Indoor Robotics',
    shortDescription:
      'Autonomous indoor delivery robot built on ROS with LIDAR perception, ESP32 low-level motor interfacing, computer vision, and an Android control interface.',
    overview:
      'An autonomous indoor food and item delivery robot combining ROS navigation stacks with LIDAR obstacle avoidance, vision sensing, ESP32 hardware control, and Android Studio operator controls.',
    problem:
      'Navigating dynamic indoor corridors safely requires tight synchronization between high-level ROS path planning, LIDAR spatial sensing, and deterministic microcontroller motor actuation.',
    solution:
      'Coupled ROS and Python navigation pipelines with LIDAR obstacle avoidance and computer vision on the compute layer, bridged to an ESP32 hardware interface and Android companion application.',
    contribution:
      'Developed the robotics integration, embedded ESP32 bridge, and autonomous indoor navigation workflow.',
    tech: ['ROS', 'ESP32', 'Python', 'LIDAR', 'Computer Vision', 'Android Studio'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'health-monitoring-system',
    code: 'SYS-04',
    title: 'IoT Health Monitoring System',
    category: 'IoT Systems',
    featured: false,
    span: 'standard',
    schematic: 'ehealth',
    context: 'Published at IEEE CCWC 2022',
    shortDescription:
      'Connected e-health monitoring system combining real-time vital sign acquisition, automated alerts, and ANN/DNN machine learning analysis.',
    overview:
      'An IoT and AI-assisted e-health platform engineered for continuous vital signs monitoring and automated clinical alerting, documented in a peer-reviewed IEEE CCWC 2022 conference paper.',
    problem:
      'Remote patient monitoring requires continuous, reliable physiological sensor acquisition paired with intelligent anomaly detection to surface timely health alerts.',
    solution:
      'Combined Arduino-interfaced biomedical sensors with a Python backend applying artificial and deep neural networks (ANN/DNN) for real-time vital sign evaluation and alert generation.',
    contribution:
      'First author of the IEEE CCWC 2022 publication; designed the sensor acquisition system and e-health IoT architecture.',
    tech: ['Arduino', 'Sensors', 'Python', 'ANN/DNN', 'ML'],
    publicationUrl: 'https://ieeexplore.ieee.org/abstract/document/9720825/',
    publicationLabel: 'Read IEEE CCWC 2022 Paper',
  },
  {
    slug: 'iot-delivery-drone-peon',
    code: 'SYS-05',
    title: 'IoT Delivery Drone (Peon)',
    category: 'Robotics',
    featured: false,
    span: 'standard',
    schematic: 'drone-peon',
    context: 'Autonomous Aerial Robotics',
    shortDescription:
      'Autonomous last-mile delivery drone integrating Pixhawk/ArduPilot flight control, Raspberry Pi onboard computing, LIDAR, GPS, GSM, and MQTT.',
    overview:
      'Peon is an autonomous last-mile aerial delivery platform uniting real-time flight stabilization with cellular IoT telemetry and onboard obstacle sensing.',
    problem:
      'Last-mile autonomous aerial delivery demands reliable flight control, long-range telemetry outside local Wi-Fi coverage, and proximity awareness during approach.',
    solution:
      'Combined a Pixhawk flight controller running ArduPilot and GPS guidance with a Raspberry Pi companion computer interfacing LIDAR, GSM connectivity, and MQTT telemetry.',
    contribution:
      'Architected the IoT telemetry integration and onboard companion hardware linking ArduPilot flight control with MQTT/GSM communications.',
    tech: ['Pixhawk', 'ArduPilot', 'Raspberry Pi', 'LIDAR', 'GSM', 'MQTT', 'GPS'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'green-roof-monitoring-system',
    code: 'SYS-06',
    title: 'Green Roof Monitoring System',
    category: 'IoT Systems',
    featured: false,
    span: 'standard',
    schematic: 'green-roof',
    context: 'Environmental IoT',
    shortDescription:
      'RTOS-powered environmental telemetry system built on ESP32, FreeRTOS, MQTT, and AWS for continuous green roof data tracking.',
    overview:
      'A structured environmental monitoring node built with FreeRTOS on ESP32 to collect and transmit green roof sensor measurements reliably to AWS over MQTT.',
    problem:
      'Outdoor environmental telemetry systems must schedule multi-sensor sampling, local resilience, and cloud uplink concurrently on resource-constrained microcontrollers.',
    solution:
      'Structured firmware tasks under FreeRTOS on ESP32 to handle periodic environmental sensing and secure MQTT telemetry streaming into AWS cloud infrastructure.',
    contribution:
      'Developed the FreeRTOS ESP32 firmware and AWS MQTT cloud telemetry pipeline.',
    tech: ['ESP32', 'FreeRTOS', 'MQTT', 'AWS'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'swarm-patient-assistant-robots',
    code: 'SYS-07',
    title: 'Swarm Patient Assistant Robots',
    category: 'Robotics',
    featured: false,
    span: 'standard',
    schematic: 'swarm-robots',
    context: 'Cooperative Hospital Robotics',
    shortDescription:
      'Cooperative multi-robot system for hospital patient assistance combining ROS, SLAM mapping, RFID identification, and IoT coordination.',
    overview:
      'A fleet-oriented assistive robotics architecture designed to coordinate multiple mobile robots operating inside healthcare environments.',
    problem:
      'Supporting hospital workflows across multiple wards requires autonomous spatial mapping, reliable patient or station identification, and inter-robot coordination.',
    solution:
      'Integrated ROS-based SLAM navigation with RFID identification and IoT communication so cooperative robotic units can navigate and assist reliably.',
    contribution:
      'Engineered the ROS/SLAM navigation and IoT-RFID hardware integration for cooperative robotic units.',
    tech: ['ROS', 'SLAM', 'IoT', 'RFID'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'ai-vehicle-movement-detection',
    code: 'SYS-08',
    title: 'AI-based Vehicle Movement Detection',
    category: 'Embedded AI & Software',
    featured: false,
    span: 'standard',
    schematic: 'vehicle-ai',
    context: 'Edge AI & Computer Vision',
    shortDescription:
      'Real-time vehicle detection and movement analysis combining OpenCV, TensorFlow, and YOLO with embedded neural-network inference on Arduino Nano BLE.',
    overview:
      'An applied AI detection project spanning real-time computer vision pipelines and compact edge neural-network inference for vehicle movement analysis.',
    problem:
      'Detecting and analyzing vehicle motion in real time requires balancing model accuracy with low-latency execution across vision and embedded sensing targets.',
    solution:
      'Implemented computer vision detection with Python, OpenCV, TensorFlow, and YOLO alongside lightweight neural-network inference running directly on Arduino Nano BLE.',
    contribution:
      'Designed the detection pipeline and deployed embedded neural-network inference for vehicle movement classification.',
    tech: ['Python', 'OpenCV', 'TensorFlow', 'YOLO', 'Arduino Nano BLE'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'biometric-attendance-system',
    code: 'SYS-09',
    title: 'Biometric Attendance System',
    category: 'Embedded Systems',
    featured: false,
    span: 'standard',
    schematic: 'biometric',
    context: 'Creative IT Institute',
    shortDescription:
      'Connected fingerprint and RFID attendance hardware built with STM32, ESP8266, and GSM modules synchronized with a PHP/MySQL backend.',
    overview:
      'An embedded attendance terminal supporting biometric fingerprint verification and RFID credentials with cloud database synchronization over Wi-Fi and GSM.',
    problem:
      'Organizations need tamper-resistant attendance capture at the physical entry point that stays synchronized with central web records even across varying connectivity conditions.',
    solution:
      'Interfaced fingerprint and RFID readers with STM32 and ESP8266 microcontrollers plus GSM connectivity to push verified attendance records into a PHP and MySQL database.',
    contribution:
      'Developed the embedded hardware integration, firmware, and cloud synchronization workflow at Creative IT Institute.',
    tech: ['STM32', 'ESP8266', 'Fingerprint Sensor', 'RFID', 'GSM', 'PHP', 'MySQL'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'street-banner-controller',
    code: 'SYS-10',
    title: 'Street Banner Controller',
    category: 'IoT Systems',
    featured: false,
    span: 'standard',
    schematic: 'banner-energy',
    context: 'Smart City Energy Prediction',
    shortDescription:
      'Connected street banner energy controller pairing ESP32 telemetry with AWS cloud analytics and PCA-based machine learning prediction.',
    overview:
      'An IoT control and analytics system designed to monitor street banner power profiles and predict energy usage using Principal Component Analysis (PCA) and machine learning.',
    problem:
      'Distributed urban signage consumes significant power without automated visibility or predictive energy control.',
    solution:
      'Deployed ESP32 controller nodes connected to AWS cloud pipelines applying PCA-based machine learning models for energy prediction and automated control.',
    contribution:
      'Implemented the ESP32 controller firmware, AWS telemetry integration, and PCA machine learning prediction pipeline.',
    tech: ['ESP32', 'AWS', 'PCA', 'ML'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'smart-egg-incubator',
    code: 'SYS-11',
    title: 'Smart Egg Incubator',
    category: 'Embedded Systems',
    featured: false,
    span: 'standard',
    schematic: 'incubator-pid',
    context: 'Published at IEEE UEMCON 2021',
    shortDescription:
      'Automated egg incubator built with Arduino Uno, environmental sensors, and PID closed-loop control for precise temperature and humidity regulation.',
    overview:
      'A closed-loop embedded environmental control system engineered for reliable hatching conditions, published at IEEE UEMCON 2021.',
    problem:
      'Egg incubation requires narrow thermal and humidity tolerances where simple on/off switching causes overshoot and inconsistent hatch rates.',
    solution:
      'Implemented an Arduino Uno controller reading real-time temperature and humidity sensors through a tuned PID control loop to stabilize internal microclimate conditions.',
    contribution:
      'Co-author of the IEEE UEMCON 2021 paper; developed the embedded sensor interfacing and PID regulation system.',
    tech: ['Arduino Uno', 'Sensors', 'PID'],
    publicationUrl: 'https://ieeexplore.ieee.org/abstract/document/9666653',
    publicationLabel: 'Read IEEE UEMCON 2021 Paper',
  },
  {
    slug: 'edubot',
    code: 'SYS-12',
    title: 'EduBot',
    category: 'Robotics',
    featured: false,
    span: 'standard',
    schematic: 'edubot',
    context: 'STEM Robotics Education',
    shortDescription:
      'Compact educational robot built around an ATmega328P microcontroller and proximity sensors to teach children robotics and programming fundamentals.',
    overview:
      'A purpose-built classroom robotics kit designed to make microcontroller concepts, sensing, and logic approachable for young learners.',
    problem:
      'Introductory robotics platforms are often too fragile or overly complex for beginners learning their first hardware-programming loops.',
    solution:
      'Built an accessible robot platform powered by the ATmega328P microcontroller and proximity sensors tailored for guided hands-on programming exercises.',
    contribution:
      'Designed the hardware platform and used it to introduce students to embedded electronics and robotics fundamentals.',
    tech: ['ATmega328P', 'Proximity Sensors'],
    publicationUrl: null,
    publicationLabel: null,
  },
  {
    slug: 'lost-and-found-bd',
    code: 'SYS-13',
    title: 'Lost and Found BD',
    category: 'Embedded AI & Software',
    featured: false,
    span: 'standard',
    schematic: 'lost-found',
    context: 'Published at IEEE IEMCON 2021',
    shortDescription:
      'Web and Android missing-item query platform built with HTML, PHP, and MySQL to help people recover lost items across Bangladesh.',
    overview:
      'A multi-channel web and mobile software platform enabling structured reporting and search of lost and found items, published at IEEE IEMCON 2021.',
    problem:
      'Fragmented social media posts make it difficult for citizens to search, verify, and reclaim lost belongings systematically.',
    solution:
      'Built a centralized PHP and MySQL backend serving responsive HTML web pages and an Android mobile application for structured missing-item queries.',
    contribution:
      'First author of the IEEE IEMCON 2021 conference paper; engineered the web and mobile query platform.',
    tech: ['HTML', 'PHP', 'MySQL', 'Android'],
    publicationUrl: 'https://ieeexplore.ieee.org/abstract/document/9623081',
    publicationLabel: 'Read IEEE IEMCON 2021 Paper',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'iot-development',
    title: 'IoT Development',
    description: 'Wireless protocols, telemetry pipelines, and connected cloud infrastructure.',
    items: [
      'LoRaWAN',
      'MQTT',
      'CoAP',
      'HTTP/HTTPS',
      'WebSocket',
      'Bluetooth',
      'ZigBee',
      'AWS IoT',
      'Firebase',
      'ThingSpeak',
      'Node-RED',
      'Grafana',
    ],
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems',
    description: 'Real-time firmware, low-level buses, and hardware-software bring-up.',
    items: [
      'FreeRTOS',
      'Embedded Linux',
      'SPI',
      'I2C',
      'UART',
      'PWM',
      'Ethernet',
      'Board Bring-Up',
      'Sensor Interfacing',
      'Circuit Prototyping & Design',
      'PID Control',
    ],
  },
  {
    id: 'hardware-platforms',
    title: 'Hardware Platforms',
    description: 'Production microcontrollers, single-board computers, and custom PCB prototyping.',
    items: [
      'ESP32',
      'ESP8266',
      'TTGO ESP32',
      'STM32',
      'AVR / ATmega328P',
      'PIC',
      'Arduino',
      'Raspberry Pi',
      'PCB Design',
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics',
    description: 'Autonomous navigation, perception, flight control, and physical fabrication.',
    items: [
      'ROS',
      'SLAM',
      'LIDAR',
      'Pixhawk / ArduPilot',
      'Computer Vision (OpenCV)',
      '3D Printing (Additive Manufacturing)',
    ],
  },
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    description: 'Firmware, scripting, data analysis, and web application development.',
    items: ['C', 'C++', 'Python', 'JavaScript', 'MATLAB', 'SQL', 'PHP'],
  },
  {
    id: 'tools-frameworks',
    title: 'Development Tools & Software',
    description: 'Operating environments, source control, ML tooling, and application stacks.',
    items: ['Linux', 'Windows', 'Git', 'Docker', 'React', 'TensorFlow / YOLO', 'Android Studio'],
  },
];

export const PUBLICATIONS = [
  {
    title: 'Development of an IoT Based Health Monitoring System for e-Health',
    authors: 'Hossain, M. J., Bari, M. A., & Khan, M. M.',
    venue: 'IEEE CCWC',
    year: '2022',
    type: 'Conference Paper',
    url: 'https://ieeexplore.ieee.org/abstract/document/9720825/',
  },
  {
    title: 'Development of Smart Egg Incubator',
    authors: 'Bari, M. A., Hossain, M. J., & Khan, M. M.',
    venue: 'IEEE UEMCON',
    year: '2021',
    type: 'Conference Paper',
    url: 'https://ieeexplore.ieee.org/abstract/document/9666653',
  },
  {
    title: 'Web and Mobile Application Based Missing Query Platform (Lost and Found BD)',
    authors: 'Hossain, M. J., Bari, M. A., & Khan, M. M.',
    venue: 'IEEE IEMCON',
    year: '2021',
    type: 'Conference Paper',
    url: 'https://ieeexplore.ieee.org/abstract/document/9623081',
  },
  {
    title: 'Content-based health recommender system for ICU patients',
    authors: 'Neloy, A. A., Oshman, M. S., Islam, M., Hossain, M. J., & Zahir, Z. B.',
    venue: 'Springer',
    year: '2019',
    type: 'Book Chapter',
    url: 'https://link.springer.com/chapter/10.1007/978-3-030-33709-4_20',
  },
];

export const AWARDS = [
  { title: 'Winner — Robo Combat', detail: 'EshoRobotBanai, Channel I', year: '2019' },
  { title: 'Winner — Megabots Clash', detail: 'Technovation, NSU ACM Student Chapter', year: '2018' },
  { title: 'Winner — Robo Riot', detail: 'Mecceleration, Dept. of MCE, IUT', year: '2018' },
  { title: '1st Runner-Up — Capstone Project', detail: 'Innovation Challenge Season 6', year: '2018' },
  { title: '6th Position — Indian Rover Challenge', detail: 'Manipal Academy of Higher Education', year: '2018' },
  { title: 'MarsRover Development Grant ($3,000)', detail: 'North South University', year: '2018' },
  { title: 'Advanced Battle Robot Grant ($2,000)', detail: 'North South University', year: '2017' },
  { title: 'Runner-Up — Robo Riot & Robo Fight', detail: 'Mecceleration (IUT) & Eon: Spectral Shift (RUMC)', year: '2017' },
  { title: 'Runner-Up — Robo Wrestling & IEEE Hackathon', detail: 'BTI Arena (NSU) & IEEE Day Hackathon', year: '2017' },
];

export const TEACHING = {
  summary:
    'Beyond building connected systems, I have taught embedded systems, Arduino programming, IoT protocols, and robotics to students through university workshops, institute cohorts, and e-learning programs.',
  stats: [
    { value: '350+', label: 'Students mentored across courses' },
    { value: '5+', label: 'IoT & robotics courses delivered' },
    { value: '10+', label: 'Student hardware projects supervised' },
  ],
  activities: [
    'Prepared the NTVQF Course Curriculum on Cloud Computing at BTEB (2021).',
    'Served as Coordinator of Robotics at the NSU ACM Student Chapter (2017–2019).',
    'Aggregated $3,000 in robotics competition prize awards (2016–2019).',
  ],
};

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) ?? null;
}

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE.canonicalUrl}#website`,
        url: SITE.canonicalUrl,
        name: SITE.title,
        description: SITE.description,
        publisher: { '@id': `${SITE.canonicalUrl}#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE.canonicalUrl}#profilepage`,
        url: SITE.canonicalUrl,
        name: SITE.title,
        description: SITE.description,
        isPartOf: { '@id': `${SITE.canonicalUrl}#website` },
        mainEntity: { '@id': `${SITE.canonicalUrl}#person` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE.canonicalUrl}#person`,
        name: SITE.name,
        url: SITE.canonicalUrl,
        image: `${SITE.domain}${SITE.portraitPath}`,
        email: `mailto:${SITE.email}`,
        jobTitle: 'IoT, Embedded Systems & Robotics Engineer',
        worksFor: {
          '@type': 'Organization',
          name: 'Indicium Dynamics',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Sydney',
          addressRegion: 'NSW',
          addressCountry: 'AU',
        },
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'Macquarie University',
          },
          {
            '@type': 'CollegeOrUniversity',
            name: 'North South University',
          },
        ],
        knowsAbout: [
          'Internet of Things',
          'Embedded Systems',
          'Robotics',
          'ESP32',
          'STM32',
          'FreeRTOS',
          'LoRaWAN',
          'MQTT',
          'ROS',
          'C/C++',
          'Python',
        ],
        sameAs: [SITE.socials.linkedin, SITE.socials.github, SITE.socials.scholar],
      },
      ...PROJECTS.map((project) => ({
        '@type': 'CreativeWork',
        '@id': `${SITE.domain}/projects/${project.slug}/#project`,
        name: project.title,
        description: project.shortDescription,
        url: `${SITE.domain}/projects/${project.slug}/`,
        author: { '@id': `${SITE.canonicalUrl}#person` },
        keywords: project.tech.join(', '),
        ...(project.publicationUrl ? { sameAs: project.publicationUrl } : {}),
      })),
    ],
  };
}

export function buildProjectJsonLd(project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${SITE.domain}/projects/${project.slug}/#project`,
    name: project.title,
    description: project.shortDescription,
    url: `${SITE.domain}/projects/${project.slug}/`,
    author: {
      '@type': 'Person',
      name: SITE.name,
      url: SITE.canonicalUrl,
    },
    keywords: project.tech.join(', '),
    ...(project.publicationUrl ? { sameAs: project.publicationUrl } : {}),
  };
}
