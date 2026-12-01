const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

async function update() {
    const scripts = await chrome.scripting.getRegisteredContentScripts({
        ids: ["part", "forms"]
    });

    toggle.checked = scripts.length > 0;
    status.textContent = toggle.checked ? "Active" : "Inactive";
    status.style.color = toggle.checked ? "#86efac" : "#aaa";
};

toggle.addEventListener("change", async () => {
    toggle.disabled = true;

    try {
        if (toggle.checked) {
            await chrome.scripting.registerContentScripts([{
                id: "part",
                matches: ["*://catalog.engine-sim.parts/parts/*"],
                js: ["part.js"],
                runAt: "document_idle",
                persistAcrossSessions: true
            }]);
        await chrome.scripting.registerContentScripts([{
            id: "forms",
            matches: ["*://catalog.engine-sim.parts/login*", "*://catalog.engine-sim.parts/register*", "*://catalog.engine-sim.parts/forgot-password*"],
            js: ["forms.js"],
            runAt: "document_idle",
            persistAcrossSessions: true
        }]);
        } else {
            await chrome.scripting.unregisterContentScripts({
                ids: ["part", "forms"]
            });
        };
    } finally {
        await update();
        toggle.disabled = false;

        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        if (tab?.url?.startsWith("https://catalog.engine-sim.parts")) {
            await chrome.tabs.reload(tab.id);
        }
    };
});

update();