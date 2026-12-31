console.log("Portfolio JavaScript is working!");

// Mobile Navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});


// Project Data
const projects = [
    {
        title: "SafeHer",
        description: "A personal safety application designed to provide emergency assistance through hidden SOS activation, location sharing and alert notifications.",
        tags: ["Python"],
        link: "https://github.com/Nivedita11-hub/SafeHer"
    },
    {
        title: "SeatSync",
        description: "A Java-based cinema seat booking application developed using object-oriented programming, JDBC and SQLite.",
        tags: ["Java"],
        link: "https://github.com/Nivedita11-hub/SeatSync"
    },
    {
        title: "GridOptima",
        description: "An interactive electricity distribution network optimizer that visualizes minimum spanning trees using Prim's and Kruskal's algorithms.",
        tags: ["Other"],
        link: "https://github.com/Nivedita11-hub/GridOptima",
        live: "https://gridoptima-okfm.onrender.com"
    },
    {
        title: "NutriLoop",
        description: "A personalized meal subscription platform concept focused on nutrition plans, dietary preferences, fitness goals and AI-based meal recommendations.",
        tags: ["Other"],
        link: "https://github.com/Nivedita11-hub/NutriLoop"
    }
];


// Display Projects
const projectContainer = document.querySelector("#project-container");

function renderProjects(projectList) {

    projectContainer.innerHTML = "";

    projectList.forEach((project, index) => {

        const projectCard = document.createElement("article");

        projectCard.classList.add("project-card");

        projectCard.innerHTML = `
            <p class="project-number">
                ${String(index + 1).padStart(2, "0")}
            </p>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <a href="${project.link}"
            target="_blank"
            rel="noopener noreferrer">
                Explore Project ↗
            </a>

            ${project.live ? `
                <a href="${project.live}"
                target="_blank"
                rel="noopener noreferrer">
                    Live Demo ↗
                </a>
            ` : ""}
        `;

        projectContainer.appendChild(projectCard);

    });
}

// Display all projects when the page loads
renderProjects(projects);


// Project Filtering
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Highlight the selected button
        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        // Filter projects
        if (selectedFilter === "All") {
            renderProjects(projects);
        } else {
            const filteredProjects = projects.filter(project =>
                project.tags.includes(selectedFilter)
            );

            renderProjects(filteredProjects);
        }

    });

});
