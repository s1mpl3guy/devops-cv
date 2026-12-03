// Chat widget: sends the conversation to /api/chat and streams the reply in.
const history = [];
const log = document.getElementById("log");
const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const button = form.querySelector("button");
const launcher = document.getElementById("chat-launcher");
const panel = document.getElementById("chat-panel");
const closeButton = document.getElementById("chat-close");

// ---------- Open / close the floating panel ----------
function setOpen(open) {
  panel.hidden = !open;
  launcher.setAttribute("aria-expanded", String(open));
  launcher.setAttribute("aria-label", open ? "Close chat assistant" : "Ask me anything: open chat assistant");
  if (open) input.focus();
  else launcher.focus();
}

launcher.addEventListener("click", () => setOpen(panel.hidden));
closeButton.addEventListener("click", () => setOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !panel.hidden) setOpen(false);
});

// ---------- Messaging ----------

function addMessage(role, text) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text; // textContent, never innerHTML: model output is untrusted
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

/**
 * Show a reply with light formatting: **bold**, `code`, and "* " bullets.
 * Builds DOM nodes with textContent only (never innerHTML), so model output
 * can't inject HTML or scripts into the page.
 */
function renderFormatted(element, text) {
  element.replaceChildren();
  const normalized = text.replace(/^(\s*)[*-] /gm, "$1• "); // markdown bullets -> •
  for (const part of normalized.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`)/g)) {
    if (!part) continue;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      const strong = document.createElement("strong");
      strong.textContent = part.slice(2, -2);
      element.append(strong);
    } else if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      const code = document.createElement("code");
      code.textContent = part.slice(1, -1);
      element.append(code);
    } else {
      element.append(part);
    }
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  input.value = "";
  button.disabled = true;
  addMessage("user", text);
  history.push({ role: "user", content: text });

  const bubble = addMessage("assistant", "…");
  let answer = "";

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history }),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.error || `Request failed (${res.status})`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      answer += decoder.decode(value, { stream: true });
      renderFormatted(bubble, answer);
      log.scrollTop = log.scrollHeight;
    }
    history.push({ role: "assistant", content: answer });
  } catch (err) {
    bubble.textContent = err.message || "Something went wrong.";
    bubble.classList.add("error");
    history.pop(); // drop the unanswered question so history stays valid
  } finally {
    button.disabled = false;
    input.focus();
  }
});
