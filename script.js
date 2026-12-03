const topics = [
  { name: "Python Programming", category: "foundation", level: "Beginner", icon: "Py", description: "Learn variables, loops, functions and build useful automation.", link: "#" },
  { name: "C Programming", category: "foundation", level: "Beginner", icon: "C", description: "Understand memory, pointers, functions and how computers execute code.", link: "#" },
  { name: "Git and GitHub", category: "foundation", level: "Beginner", icon: "Git", description: "Track changes, collaborate and publish a professional portfolio.", link: "#" },
  { name: "Data Structures", category: "core", level: "Intermediate", icon: "DS", description: "Use arrays, trees, graphs and stacks to solve problems efficiently.", link: "#" },
  { name: "Web Development", category: "core", level: "Intermediate", icon: "Web", description: "Create responsive websites with HTML, CSS, JavaScript and APIs.", link: "#" },
  { name: "Database and SQL", category: "core", level: "Intermediate", icon: "SQL", description: "Model, store and query data for reliable applications.", link: "#" },
  { name: "Artificial Intelligence", category: "advanced", level: "Advanced", icon: "AI", description: "Explore machine learning, neural networks and generative AI.", link: "#" },
  { name: "Cloud and DevOps", category: "advanced", level: "Advanced", icon: "Cloud", description: "Deploy, scale and automate applications on modern infrastructure.", link: "#" },
  { name: "Cybersecurity", category: "advanced", level: "Advanced", icon: "Sec", description: "Learn defensive security, ethical hacking and secure coding.", link: "#" }
];

const projects = [
  { name: "Personal Portfolio", category: "Web Development", style: "" },
  { name: "Student Management", category: "Python · SQL", style: "alt" },
  { name: "AI Image Classifier", category: "Machine Learning", style: "dark" }
];

const topicGrid = document.querySelector("#topic-grid");
const searchInput = document.querySelector("#topic-search");

function renderTopics(filter = "all", search = "") {
  const query = search.trim().toLowerCase();
  topicGrid.innerHTML = topics
    .filter((topic) => (filter === "all" || topic.category === filter) &&
      (!query || `${topic.name} ${topic.description}`.toLowerCase().includes(query)))
    .map((topic) => `
      <article class="topic-card">
        <div class="topic-card-top">
          <div class="topic-icon">${topic.icon}</div>
          <span class="topic-level">${topic.level}</span>
        </div>
        <h3>${topic.name}</h3>
        <p>${topic.description}</p>
        <a href="#practice">View learning path →</a>
      </article>
    `).join("");
}

renderTopics();

document.querySelectorAll(".filter-pills button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-pills button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    renderTopics(button.dataset.topic, searchInput.value);
  });
});

searchInput.addEventListener("input", () => {
  const active = document.querySelector(".filter-pills button.selected");
  renderTopics(active.dataset.topic, searchInput.value);
});

document.querySelectorAll(".year-link").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    const mapped = ["foundation", "core", "advanced"].includes(filter) ? filter : "all";
    document.querySelector("#paths").scrollIntoView({ behavior: "smooth" });
    document.querySelectorAll(".filter-pills button").forEach((item) => {
      item.classList.toggle("selected", item.dataset.topic === mapped);
    });
    renderTopics(mapped);
  });
});

document.querySelector("#project-grid").innerHTML = projects.map((project) => `
  <article class="project-card ${project.style === "dark" ? "dark" : ""}">
    <div class="project-preview ${project.style}">
      <div class="preview-ui"><i></i><span></span><span></span><span></span></div>
    </div>
    <div class="project-info">
      <div><h3>${project.name}</h3><p>${project.category}</p></div>
      <span>↗</span>
    </div>
  </article>
`).join("");

document.querySelector("#run-example").addEventListener("click", (event) => {
  const output = document.querySelector("#demo-output");
  output.classList.add("show");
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
