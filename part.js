function addClasses(element, ...classes) {
    if (!element) return;
    for (const cls of classes) {
        if (!element.classList.contains(cls)) {
            element.classList.add(cls);
        }
    }
}

function applyStyles() {
    const container = document.getElementsByClassName("pt-6")[0]?.parentElement;
    const textDisplay = container?.querySelector(".p-6");
    const footer = container?.lastElementChild;

    addClasses(container, "dark:bg-gray-900");
    addClasses(textDisplay, "dark:bg-gray-800", "dark:bg-opacity-50");
    addClasses(footer, "dark:bg-gray-900");
}

const observer = new MutationObserver(applyStyles);

observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class"]
});

applyStyles();