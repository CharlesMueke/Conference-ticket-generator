// main.js
document.addEventListener("DOMContentLoaded", () => {
  // Sections
  const formSection = document.querySelector(".ff");        // form wrapper
  const ticketScreen = document.getElementById("ticketMessage");
  const ticketEl = document.getElementById("ticket");

  // Show form first, hide ticket screen
  if (formSection) formSection.classList.remove("d-none");
  if (ticketScreen) ticketScreen.classList.add("d-none");
  if (ticketEl) ticketEl.classList.add("d-none");

  // --- Dropzone / avatar upload ---
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("avatarInput");
  const dzPrompt = document.getElementById("dzPrompt");
  // If you also added an in-dropzone preview <img id="avatarPreview">, this will use it
  const avatarPreview = document.getElementById("avatarPreview");

  let avatarDataUrl = null;

  function validImage(file) {
    const okType = ["image/jpeg", "image/png"].includes(file.type);
    const okSize = file.size <= 500 * 1024; // 500KB
    if (!okType) alert("Please upload a JPG or PNG image.");
    if (!okSize) alert("Image must be 500KB or smaller.");
    return okType && okSize;
  }

  function useFile(file) {
    if (!file || !validImage(file)) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      avatarDataUrl = e.target.result;

      // If a preview img exists inside the dropzone, show it
      if (avatarPreview) {
        avatarPreview.src = avatarDataUrl;
        avatarPreview.style.display = "block";
        if (dzPrompt) dzPrompt.style.display = "none";
      } else if (dzPrompt) {
        // Otherwise just change the text to confirm selection
        const label = dzPrompt.querySelector(".fw-semibold");
        if (label) label.textContent = "Image selected";
      }
    };
    reader.readAsDataURL(file);
  }

  // Click to open file dialog
  dropzone?.addEventListener("click", () => fileInput?.click());
  // Keyboard access
  dropzone?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput?.click();
    }
  });
  // Manual selection
  fileInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    useFile(file);
  });
  // Drag & drop
  ["dragenter", "dragover"].forEach((evt) => {
    dropzone?.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
  });
  ["dragleave", "drop"].forEach((evt) => {
    dropzone?.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
    });
  });
  dropzone?.addEventListener("drop", (e) => {
    const file = e.dataTransfer.files?.[0];
    useFile(file);
  });

  // --- Form + Generate button ---
  const form = document.querySelector("form");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const ghInput = document.getElementById("github");
  const generateBtn = document.querySelector("button.btn-warning");

  function isEmail(str) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
  }

  // prevent default submit page reload
  form?.addEventListener("submit", (e) => e.preventDefault());

  generateBtn?.addEventListener("click", () => {
    const nameVal = (nameInput?.value || "").trim();
    const emailVal = (emailInput?.value || "").trim();
    let ghVal = (ghInput?.value || "").trim();

    // simple checks
    let ok = true;
    if (!nameVal) { nameInput.classList.add("is-invalid"); ok = false; }
    else nameInput.classList.remove("is-invalid");

    if (!isEmail(emailVal)) { emailInput.classList.add("is-invalid"); ok = false; }
    else emailInput.classList.remove("is-invalid");

    if (!ghVal) { ghInput.classList.add("is-invalid"); ok = false; }
    else ghInput.classList.remove("is-invalid");

    if (!ok) return;

    // normalize handle
    ghVal = ghVal.startsWith("@") ? ghVal : "@" + ghVal;

    // Fill success screen
    const outNameBig = document.getElementById("ticketName");
    const outEmail = document.getElementById("ticketEmail");
    const outNameSmall = document.getElementById("ticketNameText");
    const outHandle = document.getElementById("ticketHandle");
    const outAvatar = document.getElementById("ticketAvatar");

    if (outNameBig) outNameBig.textContent = nameVal;
    if (outEmail) outEmail.textContent = emailVal;
    if (outNameSmall) outNameSmall.textContent = nameVal;
    if (outHandle) outHandle.textContent = ghVal;
    if (avatarDataUrl && outAvatar) outAvatar.src = avatarDataUrl;

    // swap screens
    formSection?.classList.add("d-none");
    ticketEl?.classList.remove("d-none");
    ticketScreen?.classList.remove("d-none");

    // focus ticket for accessibility + nice scroll
    ticketEl?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  
  const backBtn = document.getElementById("backBtn");

backBtn?.addEventListener("click", () => {
  // hide ticket screen
  ticketScreen?.classList.add("d-none");
  ticketEl?.classList.add("d-none");

  // show form again
  formSection?.classList.remove("d-none");

  // show the avatar preview again if user had uploaded
  if (avatarPreview && avatarDataUrl) {
    avatarPreview.src = avatarDataUrl;
    avatarPreview.style.display = "block";
    dzPrompt && (dzPrompt.style.display = "none");
  } else if (dzPrompt) {
    dzPrompt.style.display = "";
  }

  // focus first field
  document.getElementById("fullName")?.focus();

  // scroll to the form
  formSection?.scrollIntoView({ behavior: "smooth", block: "start" });
});

});

