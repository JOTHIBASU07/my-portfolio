// Bootstrap modal: load the selected certificate PDF into the preview.
const certificateModal = document.getElementById("certificateModal");

certificateModal.addEventListener("show.bs.modal", function (event) {
  const trigger = event.relatedTarget;
  const file = trigger.getAttribute("data-file");
  const title = trigger.getAttribute("data-title");

  document.getElementById("certificateModalLabel").textContent = title;
  document.getElementById("certificateFrame").src = file + "#toolbar=1&navpanes=0";
  document.getElementById("openCertificate").href = file;

  const downloadLink = document.getElementById("downloadCertificate");
  downloadLink.href = file;
  downloadLink.setAttribute("download", file.split("/").pop());
});

// Clear the PDF when the Bootstrap modal closes.
certificateModal.addEventListener("hidden.bs.modal", function () {
  document.getElementById("certificateFrame").src = "";
});
