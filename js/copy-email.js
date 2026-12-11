(function () {
  const email = "ebaird3@gatech.edu";
  const btn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("copy-toast");
  let hideTimer;

  if (!btn || !toast) return;

  function showNotification(message) {
    toast.textContent = message;
    toast.style.display = "block";
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      toast.style.display = "none";
    }, 3500);
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      return document.execCommand("copy");
    } catch (err) {
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  }

  btn.addEventListener("click", async function (event) {
    event.preventDefault();

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else if (!fallbackCopy(email)) {
        throw new Error("Clipboard unavailable");
      }
      showNotification(`Copied "${email}" to clipboard`);
    } catch (err) {
      showNotification(`Could not copy automatically — email: ${email}`);
    }
  });
})();