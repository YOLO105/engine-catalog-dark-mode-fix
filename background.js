chrome.runtime.onInstalled.addListener(async () => {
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
});