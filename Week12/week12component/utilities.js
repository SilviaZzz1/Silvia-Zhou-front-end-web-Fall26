
export function formatNumber(number) {
    return String(number).padStart(2, "0");
}

export function formatCount(number, word) {
    return `${number} ${word}${number === 1 ? "" : "s"}`;
}

export function matchesCategory(project, category) {
    return category === "All" || project.category === category;
}
