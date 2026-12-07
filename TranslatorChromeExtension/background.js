chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "translate",
        title: "Traduire en Darija",
        contexts: ["selection"]
    });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId !== "translate") return;

    // Ouvrir le panneau en premier, directement dans le gestionnaire du clic
    chrome.sidePanel.open({ windowId: tab.windowId }).catch(console.error);

    chrome.storage.local.set({ selectedText: info.selectionText });
});