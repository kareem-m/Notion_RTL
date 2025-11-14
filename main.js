function isFirstCharArabic(text) {
    const trimmed = text.trim();
    return /^[\u0600-\u06FF]/.test(trimmed);
}

function updateLineDirection(line) {
    if (!line) return;
    const text = line.innerText || "";
    if (isFirstCharArabic(text)) {
        line.style.direction = "rtl";
        line.style.textAlign = "right";
    } else {
        line.style.direction = "ltr";
        line.style.textAlign = "left";
    }
}

function handleEditableElement(el) {
    el.addEventListener("input", () => {
        const selection = window.getSelection();
        if (selection && selection.anchorNode) {
            const currentLine = selection.anchorNode.parentElement;
            updateLineDirection(currentLine);
        }
    });

    updateLineDirection(el);
}

window.addEventListener("load", () => {
    const editableElements = document.querySelectorAll('[contenteditable="true"]');
    editableElements.forEach(el => handleEditableElement(el));
});

const observer = new MutationObserver(() => {
    const editableElements = document.querySelectorAll('[contenteditable="true"]');
    editableElements.forEach(el => handleEditableElement(el));
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});