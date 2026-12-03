const topicGrid = document.querySelector("#topic-grid");
const topicStatus = document.querySelector("#topic-status");
const searchInput = document.querySelector("#topic-search");
const categoryGrid = document.querySelector("#category-grid");
const resourceGrid = document.querySelector("#resource-grid");
const projectGrid = document.querySelector("#project-grid");

const topicLabels = ["Beginner", "Intermediate", "Advanced"];
const mainCategories = [
  { title: "Computer fundamentals", icon: "01", topics: ["Computer Fundamentals", "Computer Architecture", "Digital Electronics"] },
  { title: "C programming", icon: "02", topics: ["Programming in C"] },
  { title: "Python programming", icon: "03", topics: ["Programming in Python"] },
  { title: "Java, C++ and Rust", icon: "04", topics: ["Java Programming", "C++ Programming", "Rust and Systems Programming", "Object-Oriented Programming"] },
  { title: "Math and logic", icon: "05", topics: ["Math and Logic", "Discrete Mathematics", "Problem Solving and Logic Building"] },
  { title: "Git and open source", icon: "06", topics: ["Git and GitHub", "Open Source and Portfolio"] },
  { title: "Linux and operating systems", icon: "07", topics: ["Linux and Command Line", "Operating System Concepts"] },
  { title: "Databases and SQL", icon: "08", topics: ["Databases and SQL", "DBMS Concepts"] },
  { title: "Networks and internet", icon: "09", topics: ["Networking Basics", "Computer Networks", "5G and Next-Gen Networks"] },
  { title: "Web and backend", icon: "10", topics: ["Web Development", "APIs and Backend"] },
  { title: "Algorithms and practice", icon: "11", topics: ["Data Structures and Algorithms", "Competitive Programming", "Debugging and Testing"] },
  { title: "Mobile app development", icon: "12", topics: ["Mobile App Development"] },
  { title: "Artificial intelligence", icon: "13", topics: ["AI and Machine Learning", "Generative AI and LLMs", "Computer Vision", "Natural Language Processing", "Reinforcement Learning", "MLOps", "Edge AI and TinyML", "Prompt Engineering"] },
  { title: "Data science and analytics", icon: "14", topics: ["Data Science and Big Data", "Excel and Data Analysis", "Data Engineering"] },
  { title: "Cloud and DevOps", icon: "15", topics: ["Cloud Computing", "DevOps, Docker and CI/CD", "Cloud Security", "Microservices and Kubernetes"] },
  { title: "Cybersecurity and safety", icon: "16", topics: ["Cyber Safety", "Cybersecurity and Ethical Hacking"] },
  { title: "IoT and robotics", icon: "17", topics: ["IoT and Embedded Systems", "Robotics and Automation"] },
  { title: "Games and spatial tech", icon: "18", topics: ["Game Development", "AR / VR and Spatial Computing"] },
  { title: "Blockchain and quantum", icon: "19", topics: ["Blockchain and Web3", "Quantum Computing"] },
  { title: "Career and professional skills", icon: "20", topics: ["Communication and Teamwork", "System Design", "Software Engineering and Agile", "Aptitude and Reasoning", "Time Management and Study Skills", "English and Technical Writing", "Software Testing", "Resume, LinkedIn and Portfolio", "Interview Preparation", "Internships and Career Roadmap"] }
];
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
  ["Simple calculator", "C · Python", "Beginner", "Handle two numbers, operations and divide-by-zero safely."],
  ["Quiz game", "Python · Logic", "Beginner", "Ask questions, check answers and keep a score."],
  ["Student grade tracker", "Python · Data", "Beginner", "Enter marks, calculate averages and show grades."],
  ["Portfolio website", "HTML · CSS", "Beginner", "Show your skills and projects in a responsive personal site."],
  ["AI study planner", "Flask · SQLite · AI", "Intermediate", "Organize study sessions with a small web app."],
  ["Chat or notes app", "API · Database", "Intermediate", "Build sign-in, save notes and retrieve them with an API."],
  ["RAG chatbot", "Python · AI", "Advanced", "Answer questions using a collection of your own documents."],
  ["Smart IoT monitor", "ESP32 · Sensors", "Advanced", "Collect sensor readings and display them on a dashboard."],
  ["CI/CD cloud deployment", "Docker · GitHub Actions", "Advanced", "Test and deploy an application automatically."],
  ["CTF challenges", "Cybersecurity · Legal labs", "Intermediate", "Practice defensive security skills in authorized training labs."]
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
  projectGrid.innerHTML = projects.map(([name, category, level, description], index) => `
    <article class="project-card">
      <div class="project-preview ${index % 3 === 1 ? "alt" : index % 3 === 2 ? "dark" : ""}">
        <div class="preview-ui" aria-hidden="true">
          <i></i><span></span><span></span><span></span>
        </div>
      </div>
      <div class="project-info">
        <div>
          <h3>${escapeHTML(name)}</h3>
          <p>${escapeHTML(category)} · ${escapeHTML(level)}</p>
          <p class="project-description">${escapeHTML(description)}</p>
        </div>
        <a aria-label="Find tutorials for ${escapeHTML(name)}" href="https://www.google.com/search?q=${encodeURIComponent(`${name} beginner project tutorial`)}" target="_blank" rel="noopener noreferrer">↗</a>
      </div>
    </article>
  `).join("");
}

renderResources();
renderProjects();
let activeLevel = "all";
let activeCategory = null;

fetch("topics.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Could not load topic list (${response.status}).`);
    return response.json();
  })
  .then((topics) => {
    if (!Array.isArray(topics) || topics.length === 0) throw new Error("The topic list is empty.");
    window.roadmapTopics = topics;
    renderCategories(topics);
    renderTopics(topics);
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

categoryGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category-index]");
  if (!button || !window.roadmapTopics) return;
  activeCategory = mainCategories[Number(button.dataset.categoryIndex)];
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
  document.querySelector("#paths").scrollIntoView({ behavior: "smooth" });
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
