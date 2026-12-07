const originalText = document.getElementById("originalText");
const translation = document.getElementById("translation");
const passwordInput = document.getElementById("password");
const translateButton = document.getElementById("translateButton");
const copyButton = document.getElementById("copyButton");
const statusMessage = document.getElementById("statusMessage");

function showStatus(message, type) {
    statusMessage.className = "status " + type;

    if (type === "loading") {
        statusMessage.innerHTML =
            '<span class="spinner"></span><span></span>';
        statusMessage.querySelector("span:last-child").textContent = message;
    } else {
        statusMessage.textContent = message;
    }
}

chrome.storage.local.get("selectedText", (data) => {
    originalText.value = data.selectedText || "";
});

chrome.storage.onChanged.addListener((changes) => {
    if (changes.selectedText) {
        originalText.value = changes.selectedText.newValue || "";
        translation.value = "";
        copyButton.disabled = true;
        statusMessage.className = "status";
    }
});

translateButton.addEventListener("click", async () => {
    const text = originalText.value;
    const password = passwordInput.value;

    if (!text.trim()) {
        showStatus("Veuillez sélectionner un texte à traduire.", "error");
        return;
    }

    if (!password) {
        showStatus("Veuillez saisir votre mot de passe WildFly.", "error");
        return;
    }

    translateButton.disabled = true;
    translateButton.textContent = "Traduction en cours...";
    copyButton.disabled = true;
    translation.value = "";

    showStatus("Traduction en cours, veuillez patienter...", "loading");

    try {
        const response = await fetch(
            "http://localhost:8082/TranslatorProject-1.0-SNAPSHOT/api/translate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain; charset=UTF-8",
                    "Authorization": "Basic " + btoa("translator:" + password)
                },
                body: text
            }
        );

        const result = await response.text();

        if (response.ok) {
            translation.value = result;
            copyButton.disabled = !result.trim();
            showStatus("Traduction effectuée avec succès !", "success");
        } else {
            showStatus(
                "Erreur " + response.status + " : " + result,
                "error"
            );
        }

    } catch (error) {
        console.error(error);
        showStatus(
            "Impossible de communiquer avec le serveur. Vérifiez que WildFly est démarré.",
            "error"
        );
    } finally {
        translateButton.disabled = false;
        translateButton.textContent = "Traduire";
    }
});

copyButton.addEventListener("click", async () => {
    const text = translation.value;

    if (!text.trim()) {
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        showStatus("Traduction copiée avec succès !", "success");

    } catch (error) {
        translation.select();
        const copied = document.execCommand("copy");

        if (copied) {
            showStatus("Traduction copiée avec succès !", "success");
        } else {
            showStatus("Impossible de copier la traduction.", "error");
        }
    }
});
