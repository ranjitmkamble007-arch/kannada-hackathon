const topicGrid = document.querySelector("#topic-grid");
const topicStatus = document.querySelector("#topic-status");
const searchInput = document.querySelector("#topic-search");
const categoryGrid = document.querySelector("#category-grid");
const savedCategoryList = document.querySelector("#saved-category-list");
const savedCategoryCount = document.querySelector("#saved-category-count");
const resourceGrid = document.querySelector("#resource-grid");
const projectGrid = document.querySelector("#project-grid");
const categoryDialog = document.querySelector("#category-dialog");
const allTopicsDialog = document.querySelector("#all-topics-dialog");
const projectDialog = document.querySelector("#project-dialog");
const categoryDialogTopics = document.querySelector("#category-dialog-topics");
const categorySaveStatus = document.querySelector("#category-save-status");
const allTopicsContent = document.querySelector("#all-topics-content");
const allTopicsSearch = document.querySelector("#all-topics-search");
const allTopicsStatus = document.querySelector("#all-topics-status");
const openAllTopicsButton = document.querySelector("#open-all-topics");

const topicLabels = ["Beginner", "Intermediate", "Advanced"];
const mainCategories = [
  { title: "Computer fundamentals", icon: "01", topics: ["Computer Fundamentals", "Computer Architecture", "Digital Electronics", "Computer Hardware Components", "Input and Output Devices", "Binary and Hexadecimal Numbers", "Number System Conversions", "Bits, Bytes, and Data Units", "Boolean Logic", "Logic Gates and Circuits", "CPU and Instruction Cycle", "Memory Hierarchy and Cache", "Primary vs Secondary Storage", "Files, Folders, and File Paths", "Operating System Basics", "Boot Process and Firmware", "System Software vs Applications", "Motherboards, Buses, and Ports", "Data Representation and Character Encoding", "Basic Computer Troubleshooting"] },
  { title: "C programming", icon: "02", topics: ["Programming in C", "C Program Structure and Compilation", "Variables and Data Types in C", "Constants and Type Conversion in C", "Operators and Expressions in C", "Conditional Statements in C", "Loops and Iteration in C", "Functions and Scope in C", "Arrays and Multidimensional Arrays in C", "Strings and Character Arrays in C", "Pointers and Pointer Arithmetic in C", "Structures, Unions, and Enums in C", "Dynamic Memory Management in C", "File Input and Output in C", "Preprocessor Directives and Header Files", "Command-Line Arguments in C", "Modular C Projects and Makefiles", "Error Handling and Debugging in C", "C Standard Library Fundamentals", "Testing C Programs"] },
  { title: "Python programming", icon: "03", topics: ["Programming in Python", "Python Data Types, Operators, and Variables", "Conditional Logic in Python", "Loops and Iteration in Python", "Functions, Parameters, and Scope", "Lists and List Methods", "Tuples and Unpacking", "Dictionaries and Key-Value Data", "Sets and Set Operations", "String Processing and Formatting", "File Handling and Context Managers", "Exceptions and Error Handling", "Modules, Packages, and Imports", "Virtual Environments and pip", "Object-Oriented Python", "Comprehensions and Generators", "Iterators and Lazy Evaluation", "Testing with pytest", "Working with JSON and APIs", "Python Automation and Scripting"] },
  { title: "Java, C++ and Rust", icon: "04", topics: ["Java Programming", "C++ Programming", "Rust and Systems Programming", "Object-Oriented Programming", "Java Classes, Interfaces, and Inheritance", "Java Generics and Collections", "Java Exceptions and File I/O", "JVM, Bytecode, and Memory", "Java Concurrency Basics", "C++ Templates and Generic Programming", "C++ STL Containers and Algorithms", "C++ References and Move Semantics", "C++ Memory Ownership and Smart Pointers", "C++ Build Systems and CMake", "Rust Ownership and Borrowing", "Rust Lifetimes and References", "Rust Traits and Generics", "Rust Enums and Pattern Matching", "Cargo, Crates, and Rust Projects", "Comparing Java, C++, and Rust"] },
  { title: "Math and logic", icon: "05", topics: ["Math and Logic", "Discrete Mathematics", "Problem Solving and Logic Building", "Boolean Algebra and Truth Tables", "Functions and Graphs", "Linear Equations and Systems", "Vectors and Matrices", "Sets, Relations, and Functions", "Combinatorics and Counting", "Probability for Computing", "Statistics and Data Interpretation", "Number Theory Basics", "Modular Arithmetic", "Graph Theory Foundations", "Proofs by Induction", "Logic Puzzles and Constraints", "Recurrence Relations", "Asymptotic Growth and Big-O", "Calculus Concepts for Computing", "Numerical Precision and Error"] },
  { title: "Git and open source", icon: "06", topics: ["Git and GitHub", "Open Source and Portfolio", "Version Control Fundamentals", "Git Repository Setup", "Staging, Commits, and History", "Branches and Merge Strategies", "Resolving Merge Conflicts", "Working with Remotes and Forks", "Pull Requests and Reviews", "Issues, Labels, and Milestones", "Writing Clear Commit Messages", "Git Ignore and Repository Hygiene", "README and Project Documentation", "Open-Source Licensing", "Contributor Guides and Code of Conduct", "Releases, Tags, and Semantic Versioning", "GitHub Actions for Contributors", "Open-Source Bug Reports", "Maintaining a Project Changelog", "Collaboration Through GitHub Projects"] },
  { title: "Linux and operating systems", icon: "07", topics: ["Linux and Command Line", "Operating System Concepts", "Shell Navigation and Commands", "Bash Scripting Foundations", "Files, Directories, and Permissions", "Users, Groups, and sudo", "Processes and Signals", "Services and systemd", "Package Managers", "Environment Variables and PATH", "Pipes, Redirection, and Filters", "Text Processing with grep, sed, awk", "SSH and Secure Remote Access", "Logs and System Monitoring", "Cron and Scheduled Tasks", "Linux Networking Tools", "File Systems and Mounts", "Virtualization and Containers", "Kernel and User Space", "Linux Backup and Recovery"] },
  { title: "Databases and SQL", icon: "08", topics: ["Databases and SQL", "DBMS Concepts", "Relational Database Concepts", "Designing Tables and Schemas", "Primary and Foreign Keys", "SQL SELECT and Filtering", "Sorting, Limiting, and Pagination", "JOINs and Relationships", "Aggregation and GROUP BY", "Subqueries and Common Table Expressions", "Constraints and Data Integrity", "Normalization and Functional Dependencies", "Indexes and Query Performance", "Transactions and ACID", "SQLite Practical Database Apps", "PostgreSQL Fundamentals", "Views and Stored Procedures", "Database Migrations", "Backups and Restore Testing", "NoSQL Data Models"] },
  { title: "Networks and internet", icon: "09", topics: ["Networking Basics", "Computer Networks", "5G and Next-Gen Networks", "OSI and TCP/IP Models", "IPv4 and IPv6 Addressing", "Subnetting and CIDR", "DNS Resolution", "HTTP Requests and Responses", "HTTPS and TLS Certificates", "TCP vs UDP", "Routing and Switching", "DHCP and Network Configuration", "Ports, Sockets, and Services", "Wi-Fi and Wireless Standards", "Firewalls and Network Segmentation", "VPNs and Secure Tunnels", "Latency, Bandwidth, and Throughput", "Network Troubleshooting with ping and traceroute", "WebSockets and Real-Time Networking", "Client-Server Architecture"] },
  { title: "Web and backend", icon: "10", topics: ["Web Development", "APIs and Backend", "Semantic HTML and Page Structure", "CSS Selectors and Layout", "Responsive Design with CSS", "JavaScript Fundamentals for the Browser", "DOM Events and Interactivity", "Accessible Forms and Validation", "Browser Storage and Cookies", "HTTP and Web Requests", "REST API Design", "Backend Routing and Middleware", "Authentication and Sessions", "Database Integration for Web Apps", "Frontend Build Tools and Modules", "Web Security Fundamentals", "Caching and Performance", "Web Testing with Browser DevTools", "Progressive Enhancement", "Deploying Static Web Sites"] },
  { title: "Algorithms and practice", icon: "11", topics: ["Data Structures and Algorithms", "Competitive Programming", "Debugging and Testing", "Big-O Time and Space Complexity", "Arrays and Array Algorithms", "Linked Lists", "Stacks and Queues", "Hash Tables and Maps", "Trees and Binary Search Trees", "Heaps and Priority Queues", "Graphs and Representations", "Breadth-First Search", "Depth-First Search", "Sorting Algorithms", "Binary Search and Search Patterns", "Recursion and Backtracking", "Greedy Algorithms", "Dynamic Programming", "Divide and Conquer", "Algorithm Testing and Edge Cases"] },
  { title: "Mobile app development", icon: "12", topics: ["Mobile App Development", "Kotlin Essentials for Android", "Android Activities and Lifecycle", "Jetpack Compose UI Basics", "Layouts, Navigation, and App Screens", "State Management in Mobile Apps", "Form Input and Validation", "Local Storage and Preferences", "Networking and REST APIs on Mobile", "Permissions and Privacy", "Notifications and Background Work", "Mobile App Architecture", "Testing Android Apps", "App Accessibility and Localization", "Flutter and Dart Foundations", "React Native App Basics", "iOS App Development with Swift", "Offline-First Mobile Design", "App Signing and Release Builds", "Mobile Performance and Battery"] },
  { title: "Artificial intelligence", icon: "13", topics: ["AI and Machine Learning", "Generative AI and LLMs", "Computer Vision", "Natural Language Processing", "Reinforcement Learning", "MLOps", "Edge AI and TinyML", "Prompt Engineering", "Neural Network Fundamentals", "Supervised Learning", "Unsupervised Learning and Clustering", "Regression and Classification", "Training, Validation, and Test Sets", "Model Metrics and Evaluation", "Overfitting, Regularization, and Bias", "Data Preparation for Machine Learning", "Vector Embeddings and Semantic Search", "Transformer Architecture Basics", "AI APIs and Application Integration", "Responsible AI and Model Limitations"] },
  { title: "Data science and analytics", icon: "14", topics: ["Data Science and Big Data", "Excel and Data Analysis", "Data Engineering", "Python NumPy for Data Analysis", "Pandas DataFrames and Series", "Data Cleaning and Missing Values", "Exploratory Data Analysis", "Charts and Data Visualization", "Descriptive Statistics", "Sampling and Confidence Intervals", "Hypothesis Testing", "Probability Distributions", "SQL for Data Analysis", "Spreadsheet Formulas and Pivot Tables", "Feature Engineering", "Intro to Predictive Modeling", "Data Pipelines and ETL", "Jupyter Notebooks and Reproducibility", "Dashboards and KPI Design", "Data Storytelling and Ethics"] },
  { title: "Cloud and DevOps", icon: "15", topics: ["Cloud Computing", "DevOps, Docker and CI/CD", "Cloud Security", "Microservices and Kubernetes", "Cloud Service Models: IaaS, PaaS, SaaS", "Regions, Zones, and Cloud Networking", "Virtual Machines and Compute", "Object Storage and Block Storage", "Identity and Access Management", "Infrastructure as Code", "Container Images and Registries", "Kubernetes Workloads and Services", "CI/CD Pipeline Design", "Deployment Strategies and Rollbacks", "Serverless Functions", "Autoscaling and Load Balancing", "Logs, Metrics, and Traces", "Cloud Cost Management", "Secrets and Configuration Management", "Reliability and Disaster Recovery"] },
  { title: "Cybersecurity and safety", icon: "16", topics: ["Cyber Safety", "Cybersecurity and Ethical Hacking", "CIA Triad and Security Principles", "Threat Modeling for Applications", "Authentication and Multi-Factor Security", "Password Managers and Credential Hygiene", "Encryption vs Hashing", "Secure Web Development Basics", "OWASP Top 10 Concepts", "Security Headers and Browser Safety", "Network Defense and Firewalls", "Patch and Vulnerability Management", "Endpoint Protection Fundamentals", "Log Analysis and Incident Response", "Backup and Ransomware Recovery", "Privacy, Data Protection, and Consent", "Phishing Awareness and Social Engineering Defense", "Secure Configuration and Least Privilege", "Security Testing in Legal Labs", "Responsible Disclosure and Ethics"] },
  { title: "IoT and robotics", icon: "17", topics: ["IoT and Embedded Systems", "Robotics and Automation", "Microcontrollers and Embedded Boards", "Digital and Analog Sensors", "Actuators, Motors, and Drivers", "ESP32 Setup and GPIO", "Arduino Programming Basics", "Serial, I2C, and SPI Communication", "PWM and Motor Control", "Real-Time Operating Systems Basics", "MQTT Messaging for IoT", "Edge Computing for Devices", "IoT Device Security", "Sensor Calibration and Noise", "Telemetry and Time-Series Data", "Robotics Kinematics Basics", "Control Loops and Feedback", "Robot Operating System (ROS) Basics", "Computer Vision for Robots", "Prototyping and Hardware Safety"] },
  { title: "Games and spatial tech", icon: "18", topics: ["Game Development", "AR / VR and Spatial Computing", "Game Loops and Input Handling", "2D Sprites and Animation", "Collision Detection and Physics", "Game Level Design", "Godot Engine Fundamentals", "Unity Engine and C# Basics", "3D Modeling with Blender", "Transforms, Cameras, and Lighting", "Materials and Shaders", "Game Audio and Sound Design", "Character Animation", "User Interface for Games", "Saving Game State", "Performance Profiling for Games", "Augmented Reality Foundations", "Virtual Reality Interaction Design", "Spatial Mapping and Anchors", "Building and Publishing a Game"] },
  { title: "Blockchain and quantum", icon: "19", topics: ["Blockchain and Web3", "Quantum Computing", "Distributed Ledger Concepts", "Cryptographic Hashes and Merkle Trees", "Public-Key Cryptography for Blockchain", "Consensus Mechanisms", "Smart Contract Fundamentals", "Solidity Language Basics", "Ethereum and EVM Concepts", "Test Networks and Wallet Safety", "Decentralized Apps and Web3", "Token Standards and Digital Assets", "Smart Contract Testing", "Blockchain Security and Auditing", "Qubits and Quantum States", "Quantum Gates and Circuits", "Quantum Measurement and Noise", "Quantum Algorithms Overview", "Quantum Programming with Qiskit", "Blockchain vs Quantum Computing"] },
  { title: "Career and professional skills", icon: "20", topics: ["Communication and Teamwork", "System Design", "Software Engineering and Agile", "Aptitude and Reasoning", "Time Management and Study Skills", "English and Technical Writing", "Software Testing", "Resume, LinkedIn and Portfolio", "Interview Preparation", "Internships and Career Roadmap", "Career Goal Setting and Planning", "Personal Learning Plan", "Technical Portfolio Case Studies", "Professional Communication", "Technical Presentation Skills", "Team Collaboration and Feedback", "Project Planning and Estimation", "Interview Problem-Solving Practice", "Job Search and Networking", "Workplace Ethics and Reliability"] }
];
const topicProfiles = {
  "Computer fundamentals": {
    level: 0, tools: ["Task Manager", "Device Manager", "CPU-Z"],
    description: "Learn what {topic} means and how it fits into everyday computer systems.",
    steps: ["Explain the main ideas in {topic} with an everyday computer example.", "Use {tool} or a labeled diagram to inspect one example and identify its parts.", "Create a short reference sheet or troubleshooting checklist for {topic}."],
    project: "Build a visual computer-systems guide showing where {topic} fits."
  },
  "C programming": {
    level: 0, tools: ["GCC", "GDB", "Visual Studio Code"],
    description: "Practice writing correct C code and understand how {topic} affects a running program.",
    steps: ["Write a small C example that demonstrates {topic}.", "Compile with warnings, test normal and invalid input, and inspect the result in {tool}.", "Improve the example with clear names and a repeatable test."],
    project: "Build a tested command-line C program that demonstrates {topic}."
  },
  "Python programming": {
    level: 0, tools: ["Python", "VS Code", "pytest"],
    description: "Learn how {topic} helps create readable Python programs and useful scripts.",
    steps: ["Explain the rules and common uses of {topic} in Python.", "Run a small example in {tool} and test an edge case.", "Add {topic} to a short script and verify its output with a test."],
    project: "Create a small Python utility that demonstrates {topic}."
  },
  "Java, C++ and Rust": {
    level: 1, tools: ["JDK", "C++ compiler", "Cargo"],
    description: "Compare how {topic} is used in modern compiled and object-oriented languages.",
    steps: ["Learn the core idea of {topic} and identify which language feature it uses.", "Write or trace a small example with {tool}; compare it with another language when relevant.", "Build a small program that uses {topic} and document its trade-offs."],
    project: "Create a compact Java, C++, or Rust example that demonstrates {topic}."
  },
  "Math and logic": {
    level: 0, tools: ["Jupyter Notebook", "Python", "Desmos"],
    description: "Use {topic} to reason clearly about algorithms, data, and computing problems.",
    steps: ["Define the key terms and solve one hand-worked example of {topic}.", "Check the result with a small calculation in {tool}.", "Create a visual or coding exercise that shows when {topic} is useful."],
    project: "Build a short notebook or visual explainer for {topic}."
  },
  "Git and open source": {
    level: 0, tools: ["Git", "GitHub", "VS Code"],
    description: "Practice {topic} as part of a clear, collaborative software-development workflow.",
    steps: ["Learn the purpose and safe sequence of actions for {topic}.", "Practice it in a sample repository and inspect the resulting history or review.", "Write a concise checklist that helps a teammate use {topic} correctly."],
    project: "Prepare a sample open-source repository demonstrating {topic}."
  },
  "Linux and operating systems": {
    level: 0, tools: ["Linux terminal", "Bash", "man pages"],
    description: "Understand {topic} and how it helps manage a Linux computer reliably.",
    steps: ["Learn the main concepts and commands related to {topic}.", "Try a safe example in {tool} and inspect the system response.", "Write a short operations guide for a common task involving {topic}."],
    project: "Create a documented Linux command-line exercise about {topic}."
  },
  "Databases and SQL": {
    level: 0, tools: ["SQLite", "DB Browser for SQLite", "SQL"],
    description: "Learn how {topic} helps organize, query, and protect application data.",
    steps: ["Draw a small example and explain the rules behind {topic}.", "Test the example using {tool} with a few realistic rows.", "Write a reusable SQL example and check its result and edge cases."],
    project: "Build a small sample database that demonstrates {topic}."
  },
  "Networks and internet": {
    level: 0, tools: ["Wireshark", "curl", "ping"],
    description: "Trace how {topic} supports communication between devices and internet services.",
    steps: ["Describe the role of {topic} in a basic client-server connection.", "Inspect a safe example with {tool} and record the important fields.", "Draw a network flow that explains {topic} and common troubleshooting checks."],
    project: "Create a labeled network-flow diagram and test notes for {topic}."
  },
  "Web and backend": {
    level: 0, tools: ["Browser DevTools", "MDN", "VS Code"],
    description: "Learn how {topic} contributes to an accessible, reliable web application.",
    steps: ["Study the browser or server behavior behind {topic}.", "Build a minimal page or route and inspect it with {tool}.", "Add a small feature using {topic}, then test keyboard use and error states."],
    project: "Build a small web page or backend feature demonstrating {topic}."
  },
  "Algorithms and practice": {
    level: 1, tools: ["Python", "Jupyter Notebook", "pytest"],
    description: "Use {topic} to solve problems and reason about correctness and performance.",
    steps: ["State the problem, inputs, outputs, and idea behind {topic}.", "Implement a simple version in {tool} and test typical and edge cases.", "Compare runtime or memory use and explain when {topic} is a good choice."],
    project: "Create a tested algorithm demo that visualizes or measures {topic}."
  },
  "Mobile app development": {
    level: 1, tools: ["Android Studio", "Kotlin", "Flutter"],
    description: "Explore how {topic} helps create a useful, secure, and accessible mobile app.",
    steps: ["Learn where {topic} belongs in a mobile app's screens and lifecycle.", "Prototype a small app flow in {tool} and test it on a simulator.", "Check loading, offline, accessibility, and privacy behavior for {topic}."],
    project: "Add a focused mobile-app screen or feature that demonstrates {topic}."
  },
  "Artificial intelligence": {
    level: 2, tools: ["Python", "Jupyter Notebook", "scikit-learn"],
    description: "Study how {topic} fits into an AI workflow and where its limitations matter.",
    steps: ["Define {topic}, its inputs and outputs, and the assumptions it makes.", "Try a small, safe example in {tool} and record the result.", "Evaluate quality, failure cases, and potential bias before describing the result."],
    project: "Build a small educational AI experiment that demonstrates {topic} and its limits."
  },
  "Data science and analytics": {
    level: 1, tools: ["Python", "pandas", "Jupyter Notebook"],
    description: "Use {topic} to turn data into trustworthy analysis and clear communication.",
    steps: ["Identify the data and question that {topic} helps address.", "Work through a small example in {tool}; check missing values and assumptions.", "Present the result with a chart or short explanation and note its limitations."],
    project: "Create a reproducible data notebook demonstrating {topic}."
  },
  "Cloud and DevOps": {
    level: 2, tools: ["Docker", "GitHub Actions", "Cloud console"],
    description: "Learn how {topic} supports dependable software delivery and cloud operations.",
    steps: ["Describe the problem {topic} solves in a deployed application.", "Try a minimal configuration with {tool} in a test environment.", "Document health checks, security settings, rollback, and cost considerations."],
    project: "Deploy a small test app with a documented workflow that demonstrates {topic}."
  },
  "Cybersecurity and safety": {
    level: 1, tools: ["OWASP Juice Shop", "OWASP Cheat Sheets", "Browser DevTools"],
    description: "Study {topic} from a defensive perspective and practice only in authorized environments.",
    steps: ["Explain the risk or protection addressed by {topic}.", "Review a safe, intentionally vulnerable training example using {tool}.", "Write a mitigation checklist and verify the fix in the authorized lab."],
    project: "Create a defensive checklist and safe-lab demonstration for {topic}."
  },
  "IoT and robotics": {
    level: 1, tools: ["ESP32", "Arduino IDE", "Wokwi simulator"],
    description: "Explore how {topic} connects embedded devices, sensors, and real-world actions.",
    steps: ["Identify the device, signal, and safety needs involved in {topic}.", "Prototype a low-risk example with {tool} or a simulator.", "Record readings, test failure cases, and document a safe recovery behavior."],
    project: "Build a simulated or low-voltage device demo that illustrates {topic}."
  },
  "Games and spatial tech": {
    level: 1, tools: ["Godot", "Unity", "Blender"],
    description: "Learn how {topic} shapes a responsive game or spatial-computing experience.",
    steps: ["Describe the player or user experience that {topic} supports.", "Prototype one small interaction in {tool} and observe its behavior.", "Improve usability and performance, then capture a short design note."],
    project: "Create a small playable or interactive scene demonstrating {topic}."
  },
  "Blockchain and quantum": {
    level: 2, tools: ["Remix IDE", "Hardhat local network", "Qiskit"],
    description: "Learn the principles behind {topic} using educational tools and local test environments.",
    steps: ["Define the core terms and distinguish the concept from common misconceptions.", "Run a small simulation in {tool} or a local test network; use no real funds.", "Document assumptions, safety limits, and one practical use case for {topic}."],
    project: "Create a local simulation or visual explainer for {topic}; do not connect real funds."
  },
  "Career and professional skills": {
    level: 1, tools: ["GitHub", "Markdown", "Calendar or task board"],
    description: "Apply {topic} to make technical learning and collaboration more effective.",
    steps: ["Set a clear goal and define what success in {topic} looks like.", "Practice with a real study, team, or project example using {tool}.", "Write a short reflection and choose one measurable next improvement."],
    project: "Create a portfolio-ready reflection or template that demonstrates {topic}."
  }
};

function buildCompleteTopicList(topics) {
  const allTopics = [...topics];
  const knownNames = new Set(allTopics.map((topic) => topic.name));
  mainCategories.forEach((category) => {
    const profile = topicProfiles[category.title];
    category.topics.forEach((name) => {
      if (knownNames.has(name)) return;
      const personalize = (text) => text
        .replace(/\{topic\}/g, name)
        .replace(/\{tool\}/g, profile.tools[0]);
      allTopics.push({
        name,
        description: personalize(profile.description),
        level: profile.level,
        steps: profile.steps.map(personalize),
        tools: [...profile.tools],
        project: personalize(profile.project)
      });
      knownNames.add(name);
    });
  });
  return allTopics;
}

const videoTopics = [
  { title: "C programming", query: "C programming full course Kannada", source: "Programiz C tutorial", url: "https://www.programiz.com/c-programming" },
  { title: "Python programming", query: "Python programming full course Kannada", source: "Python official tutorial", url: "https://docs.python.org/3/tutorial/" },
  { title: "Web development", query: "HTML CSS JavaScript web development Kannada", source: "MDN Learn Web Development", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
  { title: "Data structures and algorithms", query: "data structures algorithms Kannada tutorial", source: "CP-Algorithms", url: "https://cp-algorithms.com/" },
  { title: "Artificial intelligence", query: "machine learning artificial intelligence Kannada tutorial", source: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
  { title: "Git and GitHub", query: "Git and GitHub tutorial Kannada", source: "Pro Git book", url: "https://git-scm.com/book/en/v2" },
  { title: "Cybersecurity", query: "cybersecurity basics Kannada tutorial", source: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
  { title: "SQL and databases", query: "SQL database tutorial Kannada", source: "SQLite quick start", url: "https://www.sqlite.org/quickstart.html" }
];

const projects = [
  {
    name: "Simple calculator", category: "C · Python", level: "Beginner",
    description: "Handle two numbers, operations and divide-by-zero safely.",
    points: ["Read two numbers and an operator.", "Validate the input and handle division by zero.", "Calculate the answer and display it clearly."],
    flow: ["Enter numbers", "Choose operation", "Calculate safely", "Show result"],
    videoQuery: "simple calculator project C Python Kannada tutorial",
    docs: [{ label: "Python tutorial", url: "https://docs.python.org/3/tutorial/" }, { label: "Programiz C guide", url: "https://www.programiz.com/c-programming" }]
  },
  {
    name: "Quiz game", category: "Python · Logic", level: "Beginner",
    description: "Ask questions, check answers and keep a score.",
    points: ["Prepare questions and correct answers.", "Show one question at a time and accept an answer.", "Give feedback and show the final score."],
    flow: ["Load questions", "Ask question", "Check answer", "Show score"],
    videoQuery: "Python quiz game project Kannada tutorial",
    docs: [{ label: "Python control flow", url: "https://docs.python.org/3/tutorial/controlflow.html" }, { label: "Python data structures", url: "https://docs.python.org/3/tutorial/datastructures.html" }]
  },
  {
    name: "Student grade tracker", category: "Python · Data", level: "Beginner",
    description: "Enter marks, calculate averages and show grades.",
    points: ["Collect student names and marks.", "Validate marks and calculate each average.", "Assign a grade and save a simple report."],
    flow: ["Enter marks", "Validate data", "Calculate average", "Assign grade"],
    videoQuery: "Python student grade tracker project Kannada",
    docs: [{ label: "Python tutorial", url: "https://docs.python.org/3/tutorial/" }, { label: "SQLite quick start", url: "https://www.sqlite.org/quickstart.html" }]
  },
  {
    name: "Portfolio website", category: "HTML · CSS", level: "Beginner",
    description: "Show your skills and projects in a responsive personal site.",
    points: ["Plan an about, skills and projects section.", "Build responsive pages with semantic HTML and CSS.", "Publish the finished portfolio and test its links."],
    flow: ["Plan content", "Build sections", "Style for mobile", "Publish site"],
    videoQuery: "personal portfolio website HTML CSS Kannada tutorial",
    docs: [{ label: "MDN web development", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" }, { label: "GitHub Pages", url: "https://docs.github.com/en/pages" }]
  },
  {
    name: "AI study planner", category: "Flask · SQLite · AI", level: "Intermediate",
    description: "Organize study sessions with a small web app.",
    points: ["Collect subjects, deadlines and available study time.", "Create a weekly plan and let the learner adjust it.", "Save the plan and optionally add an AI suggestion step."],
    flow: ["Enter study goals", "Build weekly plan", "Review suggestions", "Save schedule"],
    videoQuery: "Flask AI study planner project tutorial Kannada",
    docs: [{ label: "Flask quickstart", url: "https://flask.palletsprojects.com/en/stable/quickstart/" }, { label: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course" }]
  },
  {
    name: "Chat or notes app", category: "API · Database", level: "Intermediate",
    description: "Build sign-in, save notes and retrieve them with an API.",
    points: ["Design the note fields and user flow.", "Create API routes to add, list and update notes.", "Store data safely and test each route."],
    flow: ["Sign in", "Write a note", "Save through API", "Retrieve notes"],
    videoQuery: "Flask notes app REST API database Kannada tutorial",
    docs: [{ label: "Flask quickstart", url: "https://flask.palletsprojects.com/en/stable/quickstart/" }, { label: "SQLite documentation", url: "https://www.sqlite.org/docs.html" }]
  },
  {
    name: "RAG chatbot", category: "Python · AI", level: "Advanced",
    description: "Answer questions using a collection of your own documents.",
    points: ["Load documents and split them into useful chunks.", "Create embeddings and retrieve relevant passages.", "Generate an answer grounded in the retrieved context."],
    flow: ["Add documents", "Split and embed", "Retrieve context", "Answer with sources"],
    videoQuery: "RAG chatbot project retrieval augmented generation Kannada",
    docs: [{ label: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course" }, { label: "Hugging Face documentation", url: "https://huggingface.co/docs" }]
  },
  {
    name: "Smart IoT monitor", category: "ESP32 · Sensors", level: "Advanced",
    description: "Collect sensor readings and display them on a dashboard.",
    points: ["Read a sensor value from an ESP32 or similar board.", "Send measurements to a broker using MQTT.", "Display recent readings and mark offline devices."],
    flow: ["Read sensors", "Send MQTT data", "Process readings", "Update dashboard"],
    videoQuery: "ESP32 IoT MQTT sensor dashboard project Kannada",
    docs: [{ label: "ESP-IDF programming guide", url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/" }, { label: "MQTT overview", url: "https://mqtt.org/" }]
  },
  {
    name: "CI/CD cloud deployment", category: "Docker · GitHub Actions", level: "Advanced",
    description: "Test and deploy an application automatically.",
    points: ["Create a small app and add an automated test.", "Build a workflow that runs on each code push.", "Deploy only when the build and tests pass."],
    flow: ["Push a commit", "Run tests", "Build application", "Deploy release"],
    videoQuery: "GitHub Actions Docker CI CD deployment tutorial Kannada",
    docs: [{ label: "GitHub Actions quickstart", url: "https://docs.github.com/en/actions/writing-workflows/quickstart" }, { label: "Docker getting started", url: "https://docs.docker.com/get-started/" }]
  },
  {
    name: "CTF challenges", category: "Cybersecurity · Legal labs", level: "Intermediate",
    description: "Practice defensive security skills in authorized training labs.",
    points: ["Choose a beginner challenge in an authorized lab.", "Inspect the clues and test one hypothesis at a time.", "Write down the fix and the lesson learned."],
    flow: ["Choose safe lab", "Inspect challenge", "Test a hypothesis", "Document the fix"],
    videoQuery: "beginner CTF cybersecurity walkthrough picoCTF",
    docs: [{ label: "picoCTF practice", url: "https://picoctf.org/" }, { label: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/" }]
  }
];

const learningLinkByTopic = [
  [/^programming in c$/i, "https://www.programiz.com/c-programming"],
  [/^programming in python$/i, "https://docs.python.org/3/tutorial/"],
  [/^java programming$/i, "https://dev.java/learn/"],
  [/^c\+\+ programming$/i, "https://www.learncpp.com/"],
  [/web development|html and css/i, "https://developer.mozilla.org/en-US/docs/Learn_web_development"],
  [/git and github|open source/i, "https://git-scm.com/book/en/v2"],
  [/data structures|competitive programming/i, "https://cp-algorithms.com/"],
  [/machine learning|artificial intelligence/i, "https://developers.google.com/machine-learning/crash-course"],
  [/cybersecurity|cyber safety|ethical hacking/i, "https://owasp.org/www-project-top-ten/"],
  [/databases and sql|dbms concepts/i, "https://www.sqlite.org/quickstart.html"],
  [/cloud computing/i, "https://cloud.google.com/learn"],
  [/computer science/i, "https://cs50.harvard.edu/x/"]
];

function loadSavedCategories() {
  try {
    const stored = JSON.parse(localStorage.getItem("kh-saved-categories") || "[]");
    return new Set(Array.isArray(stored)
      ? stored.filter((title) => mainCategories.some((category) => category.title === title))
      : []);
  } catch {
    return new Set();
  }
}

let savedCategoryTitles = loadSavedCategories();
let activeDialogCategory = null;
let lastDialogTrigger = null;

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);

function getVideoURL(topic) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${topic} Kannada tutorial`)}`;
}

function getLearningURL(topic) {
  const match = learningLinkByTopic.find(([pattern]) => pattern.test(topic));
  if (match) return match[1];
  return `https://www.google.com/search?q=${encodeURIComponent(`${topic} official documentation free course`)}`;
}

function renderAllTopics(topics) {
  allTopicsContent.innerHTML = mainCategories.map((category, index) => {
    const categoryTopics = topics.filter((topic) => category.topics.includes(topic.name));
    const entries = categoryTopics.map((topic) => {
      const searchableText = [
        topic.name,
        topic.description,
        ...topic.steps,
        ...topic.tools,
        topic.project
      ].join(" ").toLowerCase();
      return `
        <details class="all-topic-entry" data-topic-search="${escapeHTML(searchableText)}">
          <summary>
            <span>${escapeHTML(topic.name)}</span>
            <span class="all-topic-level">${escapeHTML(topicLabels[topic.level] || "Learning")}</span>
          </summary>
          <div class="all-topic-entry-content">
            <p>${escapeHTML(topic.description)}</p>
            <h4>Study points</h4>
            <ol>${topic.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ol>
            <p><strong>Mini project:</strong> ${escapeHTML(topic.project)}</p>
            <p><strong>Tools:</strong> ${topic.tools.map(escapeHTML).join(" · ")}</p>
            <div class="modal-topic-links">
              <a href="${getVideoURL(topic.name)}" target="_blank" rel="noopener noreferrer">Kannada videos ↗</a>
              <a href="${getLearningURL(topic.name)}" target="_blank" rel="noopener noreferrer">Learning links ↗</a>
            </div>
          </div>
        </details>
      `;
    }).join("");
    return `
      <details class="all-topic-category" data-category-index="${index}">
        <summary>
          <span>${escapeHTML(category.title)}</span>
          <span class="all-topic-count">${categoryTopics.length} ${categoryTopics.length === 1 ? "topic" : "topics"}</span>
        </summary>
        <div class="all-topic-entries">${entries}</div>
      </details>
    `;
  }).join("");
  openAllTopicsButton.disabled = false;
  filterAllTopics();
}

function filterAllTopics() {
  const topics = window.roadmapTopics;
  if (!topics) return;
  const query = allTopicsSearch.value.trim().toLowerCase();
  let visibleCount = 0;
  allTopicsContent.querySelectorAll(".all-topic-category").forEach((category) => {
    const entries = [...category.querySelectorAll(".all-topic-entry")];
    let categoryCount = 0;
    entries.forEach((entry) => {
      const matches = !query || entry.dataset.topicSearch.includes(query);
      entry.hidden = !matches;
      entry.open = Boolean(query && matches);
      if (matches) categoryCount += 1;
    });
    category.hidden = categoryCount === 0;
    category.open = Boolean(query && categoryCount > 0);
    visibleCount += categoryCount;
  });
  allTopicsStatus.textContent = query
    ? visibleCount
      ? `Showing ${visibleCount} of ${topics.length} topics`
      : "No topics match your search. Try another word."
    : `${topics.length} topics across ${mainCategories.length} categories`;
}

function renderTopics(topics, filter = "all", search = "", selectedNames = null, categoryTitle = "") {
  const query = search.trim().toLowerCase();
  const filtered = topics.filter((topic) =>
    (filter === "all" || String(topic.level) === filter) &&
    (!selectedNames || selectedNames.includes(topic.name)) &&
    (!query || `${topic.name} ${topic.description} ${topic.tools.join(" ")} ${topic.project}`.toLowerCase().includes(query))
  );

  topicGrid.innerHTML = filtered.map((topic) => {
    const name = escapeHTML(topic.name);
    const description = escapeHTML(topic.description);
    const tools = topic.tools.map(escapeHTML).join(" · ");
    const steps = topic.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("");
    const project = escapeHTML(topic.project);
    const videoURL = getVideoURL(topic.name);
    const learnURL = getLearningURL(topic.name);
    return `
      <article class="topic-card">
        <div class="topic-card-top">
          <div class="topic-icon">${escapeHTML(topic.name.slice(0, 3))}</div>
          <span class="topic-level">${topicLabels[topic.level]}</span>
        </div>
        <h3>${name}</h3>
        <p>${description}</p>
        <details class="topic-details">
          <summary>Study points and mini project</summary>
          <ol>${steps}</ol>
          <p><strong>Try:</strong> ${project}</p>
          <p><strong>Tools:</strong> ${tools}</p>
        </details>
        <div class="topic-actions">
          <a href="${videoURL}" target="_blank" rel="noopener noreferrer">Kannada videos ↗</a>
          <a href="${learnURL}" target="_blank" rel="noopener noreferrer">Free learning links ↗</a>
        </div>
      </article>
    `;
  }).join("");

  topicStatus.textContent = filtered.length
    ? `Showing ${filtered.length} of ${topics.length} topics${categoryTitle ? ` in ${categoryTitle}` : ""}`
    : "No topics match your search. Try another word or choose a different level.";
}

function renderCategories(topics) {
  categoryGrid.innerHTML = mainCategories.map((category, index) => {
    const count = category.topics.filter((name) => topics.some((topic) => topic.name === name)).length;
    return `
      <button class="category-card" type="button" data-category-index="${index}" aria-label="Show ${escapeHTML(category.title)} topics" aria-pressed="false">
        <span class="category-number">${category.icon}</span>
        <span class="category-title">${escapeHTML(category.title)}</span>
        <span class="category-count">${count} ${count === 1 ? "topic" : "topics"} <b>→</b></span>
      </button>
    `;
  }).join("");
}

function renderSavedCategories() {
  const saved = mainCategories
    .map((category, index) => ({ category, index }))
    .filter(({ category }) => savedCategoryTitles.has(category.title));
  savedCategoryCount.textContent = `${saved.length} saved`;
  savedCategoryList.innerHTML = saved.length
    ? saved.map(({ category, index }) => `
      <span class="saved-category">
        <button class="saved-category-open" type="button" data-open-category="${index}">${escapeHTML(category.title)}</button>
        <button class="saved-category-remove" type="button" data-remove-category="${index}" aria-label="Remove ${escapeHTML(category.title)} from my learning list">×</button>
      </span>
    `).join("")
    : '<p class="saved-empty">Add a category to keep your next learning goals here.</p>';
}

function showCategoryDialog(category, trigger) {
  if (!window.roadmapTopics) return;
  activeDialogCategory = category;
  lastDialogTrigger = trigger;
  document.querySelector("#category-dialog-title").textContent = category.title;
  document.querySelector("#category-dialog-intro").textContent =
    `${category.topics.length} learning ${category.topics.length === 1 ? "topic" : "topics"} with study points, tools, projects, videos and free learning links.`;
  categoryDialogTopics.innerHTML = window.roadmapTopics
    .filter((topic) => category.topics.includes(topic.name))
    .map((topic) => `
      <article class="modal-topic">
        <div class="modal-topic-head">
          <h3>${escapeHTML(topic.name)}</h3>
          <span class="modal-topic-level">${topicLabels[topic.level]}</span>
        </div>
        <p>${escapeHTML(topic.description)}</p>
        <ol>${topic.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ol>
        <p class="modal-topic-tools"><strong>Tools:</strong> ${topic.tools.map(escapeHTML).join(" · ")}</p>
        <p class="modal-topic-project"><strong>Project:</strong> ${escapeHTML(topic.project)}</p>
        <div class="modal-topic-links">
          <a href="${getVideoURL(topic.name)}" target="_blank" rel="noopener noreferrer">Kannada videos ↗</a>
          <a href="${getLearningURL(topic.name)}" target="_blank" rel="noopener noreferrer">Learning links ↗</a>
        </div>
      </article>
    `).join("");
  categorySaveStatus.textContent = "";
  updateSaveButton();
  categoryDialog.hidden = false;
  document.body.classList.add("dialog-open");
  categoryDialog.querySelector("[data-close-category]").focus();
}

function updateSaveButton() {
  const isSaved = activeDialogCategory && savedCategoryTitles.has(activeDialogCategory.title);
  document.querySelector("#save-category-button").textContent = isSaved
    ? "✓ Added to my learning list · Remove"
    : "＋ Add to my learning list";
}

function closeDialog(dialog) {
  dialog.hidden = true;
  if (categoryDialog.hidden && allTopicsDialog.hidden && projectDialog.hidden) {
    document.body.classList.remove("dialog-open");
    if (lastDialogTrigger && document.contains(lastDialogTrigger)) lastDialogTrigger.focus();
  }
}

function renderResources() {
  resourceGrid.innerHTML = videoTopics.map((resource) => `
    <article class="resource-card">
      <div class="resource-icon">▶</div>
      <span class="resource-type">FREE LEARNING</span>
      <h3>${escapeHTML(resource.title)}</h3>
      <p>Find Kannada lessons and beginner-friendly video guides.</p>
      <div class="resource-actions">
        <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(resource.query)}" target="_blank" rel="noopener noreferrer">Watch Kannada videos ↗</a>
        <a href="${resource.url}" target="_blank" rel="noopener noreferrer">${escapeHTML(resource.source)} ↗</a>
      </div>
    </article>
  `).join("");
}

function renderProjects() {
  projectGrid.innerHTML = projects.map((project, index) => `
    <article class="project-card">
      <div class="project-preview ${index % 3 === 1 ? "alt" : index % 3 === 2 ? "dark" : ""}">
        <div class="preview-ui" aria-hidden="true">
          <i></i><span></span><span></span><span></span>
        </div>
      </div>
      <div class="project-info">
        <div>
          <h3>${escapeHTML(project.name)}</h3>
          <p>${escapeHTML(project.category)} · ${escapeHTML(project.level)}</p>
          <p class="project-description">${escapeHTML(project.description)}</p>
        </div>
        <button class="project-guide-button" type="button" data-open-project="${index}" aria-label="Open ${escapeHTML(project.name)} project tool">Open tool <span aria-hidden="true">→</span></button>
      </div>
    </article>
  `).join("");
}

function showProjectGuide(project, trigger) {
  lastDialogTrigger = trigger;
  document.querySelector("#project-dialog-title").textContent = project.name;
  document.querySelector("#project-dialog-intro").textContent = `${project.description} Follow the main points, then use the grouped resources to keep learning.`;
  document.querySelector("#project-guide-points").innerHTML = project.points
    .map((point) => `<li>${escapeHTML(point)}</li>`)
    .join("");

  const diagram = document.querySelector("#project-diagram");
  diagram.setAttribute("role", "img");
  diagram.setAttribute("aria-label", `Project flow: ${project.flow.join(" → ")}`);
  diagram.innerHTML = project.flow.map((step, index) => `
    <div class="diagram-node">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <strong>${escapeHTML(step)}</strong>
    </div>
  `).join("");

  document.querySelector("#project-video-links").innerHTML = `
    <a class="project-resource-link" href="https://www.youtube.com/results?search_query=${encodeURIComponent(project.videoQuery)}" target="_blank" rel="noopener noreferrer">Search Kannada video tutorials ↗</a>
  `;
  document.querySelector("#project-doc-links").innerHTML = project.docs
    .map((source) => `<a class="project-resource-link" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)} ↗</a>`)
    .join("");
  const repositorySearch = `https://github.com/search?q=${encodeURIComponent(`${project.name} ${project.category}`)}&type=repositories`;
  document.querySelector("#project-source-links").innerHTML = `
    <a class="project-resource-link" href="${repositorySearch}" target="_blank" rel="noopener noreferrer">Browse matching GitHub repositories ↗</a>
  `;

  projectDialog.hidden = false;
  document.body.classList.add("dialog-open");
  projectDialog.querySelector("[data-close-project]").focus();
}

function showAllTopicsDialog(trigger) {
  if (!window.roadmapTopics) return;
  lastDialogTrigger = trigger;
  allTopicsSearch.value = "";
  filterAllTopics();
  allTopicsDialog.hidden = false;
  document.body.classList.add("dialog-open");
  allTopicsSearch.focus();
}

renderResources();
renderProjects();
renderSavedCategories();
let activeLevel = "all";
let activeCategory = null;

fetch("topics.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Could not load topic list (${response.status}).`);
    return response.json();
  })
  .then((topics) => {
    if (!Array.isArray(topics) || topics.length === 0) throw new Error("The topic list is empty.");
    const completeTopics = buildCompleteTopicList(topics);
    window.roadmapTopics = completeTopics;
    renderCategories(completeTopics);
    renderAllTopics(completeTopics);
    renderTopics(completeTopics);
  })
  .catch((error) => {
    topicStatus.textContent = `${error.message} Open the complete learning library below to browse all original topics.`;
  });

document.querySelectorAll(".filter-pills button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-pills button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    categoryGrid.querySelectorAll(".category-card").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    activeLevel = button.dataset.topic;
    activeCategory = null;
    if (window.roadmapTopics) renderTopics(window.roadmapTopics, activeLevel, searchInput.value);
  });
});

searchInput.addEventListener("input", () => {
  if (!window.roadmapTopics) return;
  renderTopics(
    window.roadmapTopics,
    activeLevel,
    searchInput.value,
    activeCategory ? activeCategory.topics : null,
    activeCategory ? activeCategory.title : ""
  );
});

openAllTopicsButton.addEventListener("click", () => showAllTopicsDialog(openAllTopicsButton));
allTopicsSearch.addEventListener("input", filterAllTopics);

categoryGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category-index]");
  if (!button || !window.roadmapTopics) return;
  const category = mainCategories[Number(button.dataset.categoryIndex)];
  if (!category) return;
  activeCategory = category;
  activeLevel = "all";
  searchInput.value = "";
  categoryGrid.querySelectorAll(".category-card").forEach((item) => {
    const selected = item === button;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  document.querySelectorAll(".filter-pills button").forEach((item) => {
    item.classList.toggle("selected", item.dataset.topic === "all");
  });
  renderTopics(window.roadmapTopics, activeLevel, "", activeCategory.topics, activeCategory.title);
  showCategoryDialog(activeCategory, button);
});

savedCategoryList.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-category]");
  if (removeButton) {
    const category = mainCategories[Number(removeButton.dataset.removeCategory)];
    if (!category) return;
    const updated = new Set(savedCategoryTitles);
    updated.delete(category.title);
    try {
      localStorage.setItem("kh-saved-categories", JSON.stringify([...updated]));
      savedCategoryTitles = updated;
      renderSavedCategories();
      if (activeDialogCategory === category) updateSaveButton();
    } catch {
      categorySaveStatus.textContent = "Could not update your learning list in this browser.";
    }
    return;
  }

  const openButton = event.target.closest("[data-open-category]");
  if (openButton) {
    const category = mainCategories[Number(openButton.dataset.openCategory)];
    if (category) showCategoryDialog(category, openButton);
  }
});

document.querySelector("#save-category-button").addEventListener("click", () => {
  if (!activeDialogCategory) return;
  const updated = new Set(savedCategoryTitles);
  const removing = updated.has(activeDialogCategory.title);
  if (removing) updated.delete(activeDialogCategory.title);
  else updated.add(activeDialogCategory.title);
  try {
    localStorage.setItem("kh-saved-categories", JSON.stringify([...updated]));
    savedCategoryTitles = updated;
    renderSavedCategories();
    updateSaveButton();
    categorySaveStatus.textContent = removing
      ? "Removed from your learning list."
      : "Added to your learning list on this device.";
  } catch {
    categorySaveStatus.textContent = "Could not save your learning list in this browser.";
  }
});

categoryDialog.addEventListener("click", (event) => {
  if (event.target === categoryDialog || event.target.closest("[data-close-category]")) {
    closeDialog(categoryDialog);
  }
});

allTopicsDialog.addEventListener("click", (event) => {
  if (event.target === allTopicsDialog || event.target.closest("[data-close-all-topics]")) {
    closeDialog(allTopicsDialog);
  }
});

projectGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-project]");
  if (!button) return;
  const project = projects[Number(button.dataset.openProject)];
  if (project) showProjectGuide(project, button);
});

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog || event.target.closest("[data-close-project]")) {
    closeDialog(projectDialog);
  }
});

function closeProfilePopovers() {
  document.querySelectorAll(".profile-popover:not([hidden])").forEach((popover) => {
    popover.hidden = true;
    popover.previousElementSibling.setAttribute("aria-expanded", "false");
  });
}

document.querySelectorAll("[data-open-profile]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const popover = button.parentElement.querySelector(".profile-popover");
    const shouldOpen = popover.hidden;
    closeProfilePopovers();
    if (shouldOpen) {
      popover.hidden = false;
      button.setAttribute("aria-expanded", "true");
    }
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest("[data-open-profile]")) closeProfilePopovers();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!categoryDialog.hidden) closeDialog(categoryDialog);
    if (!allTopicsDialog.hidden) closeDialog(allTopicsDialog);
    if (!projectDialog.hidden) closeDialog(projectDialog);
    closeProfilePopovers();
  }
});

document.querySelectorAll(".year-link").forEach((button) => {
  button.addEventListener("click", () => {
    activeLevel = ["0", "1", "2"].includes(button.dataset.filter) ? button.dataset.filter : "all";
    activeCategory = null;
    searchInput.value = "";
    categoryGrid.querySelectorAll(".category-card").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    document.querySelector("#paths").scrollIntoView({ behavior: "smooth" });
    document.querySelectorAll(".filter-pills button").forEach((item) => {
      item.classList.toggle("selected", item.dataset.topic === activeLevel);
    });
    if (window.roadmapTopics) renderTopics(window.roadmapTopics, activeLevel);
  });
});

document.querySelector("#run-example").addEventListener("click", (event) => {
  document.querySelector("#demo-output").classList.add("show");
  event.currentTarget.textContent = "✓ Example completed";
});

const themeButton = document.querySelector(".theme-button");
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeButton.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
  localStorage.setItem("kh-theme", dark ? "dark" : "light");
});

if (localStorage.getItem("kh-theme") === "dark") {
  document.body.classList.add("dark");
  themeButton.querySelector(".theme-icon").textContent = "☀";
}

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});
