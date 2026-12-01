
import { projects } from "./Project.js";
import { formatNumber } from "./utilities.js";

export class ProjectCard extends HTMLElement {
    connectedCallback() {
        const id = this.getAttribute("project-id");

        this.project = projects.find(project => project.id === id);

        if (!this.project) {
            return;
        }

        const template = document.querySelector("#project-template");
        const content = template.content.cloneNode(true);

        const cover = content.querySelector(".project-cover");
        const number = content.querySelector(".project-number");
        const symbol = content.querySelector(".project-symbol");
        const title = content.querySelector(".project-title");
        const category = content.querySelector(".project-category");
        const description = content.querySelector(".project-description");

        const saveButton = content.querySelector(".save-button");
        const exploreButton = content.querySelector(".explore-button");
        const details = content.querySelector(".project-details");
        const information = content.querySelector(".project-information");

        // Populate the reusable template.
        cover.style.backgroundColor = this.project.color;

        number.textContent = formatNumber(
            projects.indexOf(this.project) + 1
        );

        symbol.textContent = this.project.symbol;
        title.textContent = this.project.title;
        category.textContent = this.project.category;
        description.textContent = this.project.description;

        // Accessible labels and relationships.
        details.id = `${id}-details`;

        exploreButton.setAttribute("aria-controls", details.id);

        exploreButton.setAttribute(
            "aria-label",
            `Explore ${this.project.title}`
        );

        const updateSaveButton = () => {
            saveButton.textContent = this.project.saved ? "♥" : "♡";

            saveButton.setAttribute(
                "aria-pressed",
                String(this.project.saved)
            );

            saveButton.setAttribute(
                "aria-label",
                `${this.project.saved ? "Unsave" : "Save"} ${this.project.title}`
            );
        };

        updateSaveButton();

        // Each project maintains its own saved state.
        saveButton.addEventListener("click", () => {
            this.project.toggleSaved();

            updateSaveButton();

            // Notify the larger portfolio system.
            this.dispatchEvent(
                new CustomEvent("project-saved", {
                    bubbles: true
                })
            );
        });

        // Expand and collapse project information.
        exploreButton.addEventListener("click", () => {
            const isOpening = details.hidden;

            details.hidden = !isOpening;

            exploreButton.setAttribute(
                "aria-expanded",
                String(isOpening)
            );

            exploreButton.textContent = isOpening
                ? "Close project −"
                : "Explore project ↗";

            exploreButton.setAttribute(
                "aria-label",
                `${isOpening ? "Close" : "Explore"} ${this.project.title}`
            );

            if (isOpening) {
                information.textContent = this.project.explore();
                console.log(
                    this.project.title,
                    "Views:",
                    this.project.views
                );
            }
        });

        this.replaceChildren(content);
    }
}

customElements.define("project-card", ProjectCard);
