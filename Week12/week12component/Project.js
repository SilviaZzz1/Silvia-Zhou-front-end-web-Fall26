
export class Project {
    constructor(id, title, category, description, details, color, symbol) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.description = description;
        this.details = details;
        this.color = color;
        this.symbol = symbol;

        this.saved = false;
        this.views = 0;
    }

    toggleSaved() {
        this.saved = !this.saved;
        return this.saved;
    }

    explore() {
        this.views++;
        return this.details;
    }
}

// ResearchProject inherits from Project.
export class ResearchProject extends Project {
    constructor(id, title, description, details, color, symbol, question) {
        super(
            id,
            title,
            "Research",
            description,
            details,
            color,
            symbol
        );

        this.question = question;
    }

    // Specialized behavior for research projects.
    explore() {
        return `${super.explore()} Research question: ${this.question}`;
    }
}

// Create multiple instances.
export const projects = [
    new ResearchProject(
        "what-stayed",
        "What Stayed",
        "Exploring self-reference through EEG and AI conversations.",
        "An experimental project investigating the relationship between brain activity, personal memories, and AI-generated visual representations.",
        "#ACD0FF",
        "◎",
        "How might brain activity and language represent different aspects of personal experience?"
    ),

    new Project(
        "urban-accessibility",
        "Urban Accessibility",
        "Technology",
        "Exploring accessible urban environments through computer vision.",
        "A proposed computer vision system that identifies physical obstacles in urban spaces and explores how data might support wheelchair accessibility.",
        "#FFEBC9",
        "⌘"
    ),

    new Project(
        "adaptive-sleep",
        "Adaptive Sleep",
        "Design",
        "Exploring responsive objects for sleep and comfort.",
        "A design investigation into adaptive physical forms, sensing technologies, and the relationship between human behavior and responsive objects.",
        "#DEE5D4",
        "☾"
    ),

    new Project(
        "portfolio",
        "Personal Portfolio",
        "Design",
        "A digital space for design, technology, and curiosity.",
        "An interactive portfolio website that brings together selected projects, creative experiments, and my identity as a designer.",
        "#E8DDF5",
        "✳"
    )
];
