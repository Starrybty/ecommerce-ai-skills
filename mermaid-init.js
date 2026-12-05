// 页面加载后，将文档中的 Mermaid 代码块替换为可渲染的图表容器。
document.addEventListener("DOMContentLoaded", function () {
  mermaid.initialize({
    startOnLoad: false,
    theme: "default",
    securityLevel: "loose",
    flowchart: { useMaxWidth: true },
  });

  for (const code of document.querySelectorAll("code.language-mermaid")) {
    const pre = code.parentElement;
    const wrapper = document.createElement("div");
    wrapper.className = "mermaid";
    wrapper.textContent = code.textContent;
    pre.parentElement.replaceChild(wrapper, pre);
  }

  mermaid.run();
});
