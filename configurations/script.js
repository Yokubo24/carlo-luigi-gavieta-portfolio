const copyButton = document.querySelector("[data-copy-config]");
const configBlock = document.querySelector("#device-config");

if (copyButton && configBlock) {
  copyButton.addEventListener("click", async () => {
    const text = configBlock.textContent;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.append(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    copyButton.textContent = "Copied";
    copyButton.classList.add("copied");
    window.setTimeout(() => {
      copyButton.textContent = "Copy configuration";
      copyButton.classList.remove("copied");
    }, 1800);
  });
}
