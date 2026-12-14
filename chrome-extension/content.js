
console.log("Email Writer");

// Get original email content
function getEmailContent() {
    const selectors = [
        '.a3s.aiL',
        '.h7',
        '.gmail_quote'
    ];

    for (const selector of selectors) {
        const elements = document.querySelectorAll(selector);

        if (elements.length > 0) {
            return elements[elements.length - 1].innerText.trim();
        }
    }

    return "";
}

// Find compose toolbar
function findComposeToolbar() {
    const selectors = ['.btC', '.aDh'];

    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);

        if (toolbar) {
            return toolbar;
        }
    }

    return null;
}

// Create AI button
function createAIButton() {
    const button = document.createElement('div');

    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3 ai-reply-button';
    button.style.marginLeft = '8px';
    button.innerHTML = "AI Reply";
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');

    return button;
}

// Insert generated reply
function insertReply(reply) {
    const editors = document.querySelectorAll(
        '[role="textbox"][g_editable="true"]'
    );

    if (editors.length === 0) {
        throw new Error("Compose box not found");
    }

    const editor = editors[editors.length - 1];

    editor.focus();
    document.execCommand('insertText', false, reply);
}

// Inject button
function injectButton() {
    const toolbar = findComposeToolbar();

    if (!toolbar) {
        console.log("Toolbar not found");
        return;
    }

    if (toolbar.querySelector('.ai-reply-button')) {
        return;
    }

    const button = createAIButton();

    button.addEventListener('click', async () => {
        try {
            console.log("AI Reply button clicked!");
            button.innerHTML = "Generating...";
            button.style.pointerEvents = 'none';

            const emailContent = getEmailContent();
            console.log("Email content:", emailContent);

            if (!emailContent) {
                throw new Error("Email content not found");
            }

            console.log("Sending request to Spring Boot...");
           
const result = await chrome.runtime.sendMessage({
    action: "generateEmail",
    emailContent: emailContent,
    tone: "professional"
});

if (!result || !result.success) {
    throw new Error(result?.error || "Failed to generate reply");
}

const reply = result.reply;


            insertReply(reply);

            button.innerHTML = "AI Reply";

        } catch (error) {
            console.error("Error:", error);
            alert(error.message);
            button.innerHTML = "AI Reply";

        } finally {
            button.style.pointerEvents = 'auto';
        }
    });

    toolbar.insertBefore(button, toolbar.firstChild);
}

// Observe Gmail DOM
const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);

        const hasComposeElement = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (
                node.matches('.aDh, .btC') ||
                node.querySelector('.aDh, .btC')
            )
        );

        if (hasComposeElement) {
            setTimeout(injectButton, 1000);
        }
    }
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});
