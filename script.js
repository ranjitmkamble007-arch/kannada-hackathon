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
    window.roadmapTopics = topics;
    renderCategories(topics);
    renderAllTopics(topics);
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
