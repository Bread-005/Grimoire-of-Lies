export {setupTooltips};

const SHOW_DELAY_MILLISECONDS = 500;
const CURSOR_OFFSET_PIXELS = 15;

/**
 * Shows a custom tooltip after a short delay when hovering over any element with a
 * `data-ability` attribute. The text is read from the attribute when the tooltip opens.
 */
function setupTooltips() {
    const tooltip = document.createElement("div");
    tooltip.classList.add("role-tooltip");
    document.body.append(tooltip);

    let hoveredElement = null;
    let showTimeout = null;
    let cursorX = 0;
    let cursorY = 0;

    function hideTooltip() {
        clearTimeout(showTimeout);
        hoveredElement = null;
        tooltip.style.visibility = "hidden";
    }

    function showTooltip() {
        tooltip.textContent = hoveredElement.dataset.ability;
        tooltip.style.left = cursorX + CURSOR_OFFSET_PIXELS + "px";
        tooltip.style.top = cursorY + CURSOR_OFFSET_PIXELS + "px";
        tooltip.style.visibility = "visible";
    }

    document.addEventListener("mouseover", (event) => {
        const element = event.target.closest("[data-ability]");
        if (element === hoveredElement) {
            return;
        }
        hideTooltip();
        if (!element || !element.dataset.ability) {
            return;
        }
        hoveredElement = element;
        showTimeout = setTimeout(showTooltip, SHOW_DELAY_MILLISECONDS);
    });

    document.addEventListener("mousemove", (event) => {
        cursorX = event.clientX;
        cursorY = event.clientY;
    });

    document.addEventListener("mousedown", hideTooltip);
}
