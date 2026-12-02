const copyButton = document.querySelector("[data-copy-wechat]");
if (copyButton) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    const handle = document.getElementById("wechat-handle");
    const status = document.getElementById("copy-status");
    try {
      await navigator.clipboard.writeText(handle.textContent);
      status.textContent = "已复制微信号";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(handle);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "已选中微信号，可手动复制";
    }
  });
}
