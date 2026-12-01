
import "./ProjectCard.js";
import { projects } from "./Project.js";
import {
    formatCount,
    matchesCategory
} from "./utilities.js";

const grid = document.querySelector("#project-grid");
const filterButtons = document.querySelectorAll("[data-filter]");
const savedCount = document.querySelector("#saved-count");

// Shared portfolio state.
const portfolio = {
    activeCategory: "All",
    projects: projects,

    getSavedProjects() {
        return this.projects.filter(project => project.saved);
    }
};

// Update shared saved-project counter.
function updateSavedCount() {
    const total = portfolio.getSavedProjects().length;

    savedCount.textContent =
        `♡ ${formatCount(total, "project")} saved`;
}

// Listen for events from individual components.
grid.addEventListener("project-saved", updateSavedCount);

// Filter project cards by category.
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        portfolio.activeCategory = button.dataset.filter;

        filterButtons.forEach(item => {
            item.setAttribute(
                "aria-pressed",
                String(item === button)
            );
        });

        document.querySelectorAll("project-card").forEach(card => {
            const project = projects.find(
                item => item.id === card.getAttribute("project-id")
            );

            card.hidden = !matchesCategory(
                project,
                portfolio.activeCategory
            );
        });
    });
});

updateSavedCount();

console.log("Portfolio system initialized.");
console.table(projects);
