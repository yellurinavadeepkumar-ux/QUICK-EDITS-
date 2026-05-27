const templates = [
  {
    name: "Neon Glow",
    style: "neon",
    title: "Night Vibes",
    subtitle: "Glow aesthetic edit"
  },
  {
    name: "Luxury Black",
    style: "luxury",
    title: "Premium Mood",
    subtitle: "Luxury Instagram style"
  },
  {
    name: "Vintage Film",
    style: "vintage",
    title: "Retro Memories",
    subtitle: "Film camera effect"
  },
  {
    name: "Streetwear",
    style: "street",
    title: "Urban Style",
    subtitle: "Trending street aesthetic"
  },
  {
    name: "Soft Pink",
    style: "pink",
    title: "Soft Girl Era",
    subtitle: "Cute Instagram vibe"
  }
];

const templateGrid = document.getElementById("templateGrid");
const uploadInput = document.getElementById("upload");
const previewPanel = document.getElementById("previewPanel");
const previewImage = document.getElementById("previewImage");
const previewTitle = document.getElementById("previewTitle");
const previewSubtitle = document.getElementById("previewSubtitle");
const openModalButton = document.getElementById("openModalButton");
const downloadButton = document.getElementById("downloadButton");
const previewModal = document.getElementById("previewModal");
const modalOverlay = document.getElementById("modalOverlay");
const closeModal = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");

let uploadedImage = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80";
let selectedTemplate = templates[0];

const templateFilters = {
  neon: "contrast(1.25) saturate(1.8) brightness(1.05) hue-rotate(12deg)",
  luxury: "contrast(1.15) brightness(0.92) saturate(1.05) sepia(0.06)",
  vintage: "grayscale(0.35) sepia(0.45) saturate(0.9) contrast(1.05)",
  street: "contrast(1.5) saturate(1.2) brightness(1.02)",
  pink: "brightness(1.05) saturate(1.25) hue-rotate(-10deg)"
};

function renderTemplates() {
  templateGrid.innerHTML = "";

  templates.forEach((template) => {
    const card = document.createElement("div");
    card.className = `card ${template.style}`;

    card.innerHTML = `
      <img src="${uploadedImage}" alt="preview">
      <div class="overlay">
        <h2>${template.title}</h2>
        <p>${template.subtitle}</p>
        <button class="preview-button">Preview</button>
      </div>
      <div class="card-footer">
        <h3>${template.name}</h3>
        <span>Trending</span>
      </div>
    `;

    // apply a visible filter to the card preview image so templates look different
    const cardImg = card.querySelector("img");
    cardImg.style.filter = templateFilters[template.style] || "";

    // clicking/tapping the whole card updates the main preview (mobile-friendly)
    card.addEventListener("click", () => showPreview(template));

    const button = card.querySelector(".preview-button");
    // stop propagation so button click doesn't trigger twice
    button.addEventListener("click", (e) => { e.stopPropagation(); showPreview(template); });

    templateGrid.appendChild(card);
  });
}

function showPreview(template) {
  selectedTemplate = template;
  previewPanel.className = `preview-panel ${template.style}`;
  previewImage.src = uploadedImage;
  previewTitle.textContent = template.title;
  previewSubtitle.textContent = template.subtitle;
  modalImage.src = uploadedImage;
  modalTitle.textContent = template.title;
  modalSubtitle.textContent = template.subtitle;
  previewImage.style.filter = templateFilters[template.style] || "";
  modalImage.style.filter = templateFilters[template.style] || "";
}

function openModal() {
  previewModal.classList.add("active");
  previewModal.setAttribute("aria-hidden", "false");
}

function closeModalView() {
  previewModal.classList.remove("active");
  previewModal.setAttribute("aria-hidden", "true");
}

async function downloadEdit() {
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = uploadedImage;

  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
  });

  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d");

  ctx.filter = templateFilters[selectedTemplate.style] || "none";
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

  canvas.toBlob((blob) => {
    if (!blob) {
      alert("Download failed. Please try again.");
      return;
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${selectedTemplate.name.replace(/\s+/g, "-").toLowerCase()}-quick-edit.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, "image/png");
}

uploadInput.addEventListener("change", function(event) {
  const file = event.target.files[0];

  if (file && file.type.startsWith("image/")) {
    uploadedImage = URL.createObjectURL(file);
    renderTemplates();
    showPreview(selectedTemplate);
  } else {
    alert("Please upload a valid image file.");
  }
});

openModalButton.addEventListener("click", openModal);
closeModal.addEventListener("click", closeModalView);
modalOverlay.addEventListener("click", closeModalView);
previewModal.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModalView();
  }
});

downloadButton.addEventListener("click", downloadEdit);

renderTemplates();
showPreview(selectedTemplate);