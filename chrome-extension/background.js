
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === "generateEmail") {

        fetch("http://localhost:8080/api/email/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                emailContent: request.emailContent,
                tone: request.tone
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Backend error: " + response.status);
            }
            return response.text();
        })
        .then(reply => {
            sendResponse({ success: true, reply: reply });
        })
        .catch(error => {
            console.error("Background API error:", error);
            sendResponse({ success: false, error: error.message });
        });

        return true;
    }
});
