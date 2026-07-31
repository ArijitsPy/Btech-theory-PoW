const buttons = document.querySelectorAll(".tab-btn");
const pages = document.querySelectorAll(".page");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.remove("active"));
    pages.forEach((page) => page.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.tab).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelectorAll(".image-frame").forEach((frame) => {
  const image = frame.querySelector("img");
  frame.dataset.empty = image.dataset.placeholder || "Image placeholder";
  image.addEventListener("error", () => image.classList.add("missing"));
  image.addEventListener("load", () => image.classList.remove("missing"));
});

const dropzone = document.getElementById("dropzone");
const uploadInput = document.getElementById("assetUpload");
const previewGrid = document.getElementById("previewGrid");
const pdfPanel = document.getElementById("pdfPanel");
const pdfViewer = document.getElementById("pdfViewer");
const pdfTitle = document.getElementById("pdfTitle");
const openPdfLink = document.getElementById("openPdfLink");
const tutorialPdfPanel = document.getElementById("tutorialPdfPanel");
const tutorialPdfViewer = document.getElementById("tutorialPdfViewer");
const tutorialPdfTitle = document.getElementById("tutorialPdfTitle");
const tutorialOpenPdfLink = document.getElementById("tutorialOpenPdfLink");
const usefulPdfPanel = document.getElementById("usefulPdfPanel");
const usefulPdfViewer = document.getElementById("usefulPdfViewer");
const usefulPdfTitle = document.getElementById("usefulPdfTitle");
const usefulOpenPdfLink = document.getElementById("usefulOpenPdfLink");

function updatePanel(panel, viewer, title, openLink, url, name) {
  if (!panel || !viewer || !title || !openLink) return false;
  viewer.src = url;
  title.textContent = name;
  openLink.href = url;
  openLink.classList.add("ready");
  panel.classList.add("active");
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  return true;
}

function showPdfPreview(url, name, target = "tutorial") {
  if (target === "useful" && updatePanel(usefulPdfPanel, usefulPdfViewer, usefulPdfTitle, usefulOpenPdfLink, url, name)) {
    return;
  }

  if (target === "tutorial" && updatePanel(tutorialPdfPanel, tutorialPdfViewer, tutorialPdfTitle, tutorialOpenPdfLink, url, name)) {
    return;
  }

  if (pdfPanel && pdfViewer && pdfTitle && openPdfLink) {
    pdfViewer.src = url;
    pdfTitle.textContent = name;
    openPdfLink.href = url;
    openPdfLink.classList.add("ready");
    pdfPanel.classList.add("active");
  }

  if (pdfPanel) {
    pdfPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function renderFiles(files) {
  [...files].forEach((file) => {
    const url = URL.createObjectURL(file);
    const item = document.createElement("article");
    item.className = "preview-item";

    if (file.type.startsWith("image/")) {
      const image = document.createElement("img");
      image.src = url;
      image.alt = file.name;
      item.appendChild(image);
    } else {
      const pdf = document.createElement("button");
      pdf.className = "pdf-preview";
      pdf.type = "button";
      pdf.textContent = "PDF";
      pdf.addEventListener("click", () => showPdfPreview(url, file.name));
      item.appendChild(pdf);
    }

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = file.name;
    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showPdfPreview(url, file.name);
      });
    }
    item.appendChild(link);
    previewGrid.prepend(item);
  });
}

if (dropzone && uploadInput && previewGrid) {
  uploadInput.addEventListener("change", (event) => renderFiles(event.target.files));

  ["dragenter", "dragover"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.add("dragover");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.remove("dragover");
    });
  });

  dropzone.addEventListener("drop", (event) => {
    renderFiles(event.dataTransfer.files);
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href$=".pdf"]');
  if (!link || link.classList.contains("open-pdf-link")) return;

  event.preventDefault();
  const page = link.closest(".page");
  const target = page && page.id === "useful" ? "useful" : "tutorial";
  showPdfPreview(link.href, link.textContent.trim(), target);
});
