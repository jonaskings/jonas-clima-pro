const form = document.getElementById("solicitud");
const service = form.elements.servicio;
const floor = form.elements.piso;
const summary = document.querySelector(".quote-summary");
const floorLabel = document.getElementById("nivel-instalacion");
const summaryService = document.getElementById("resumen-servicio");
const summaryAmount = document.getElementById("resumen-importe");

const installation = "Instalación de aire";
const installationRates = {
  "1": "RD$2,500",
  "2": "RD$3,500",
  "3": "Requiere evaluación",
};

function updateSummary() {
  const isInstallation = service.value === installation;
  summary.hidden = !service.value;
  floorLabel.hidden = !isInstallation;
  floor.disabled = !isInstallation;
  floor.required = isInstallation;
  if (!isInstallation) floor.value = "";

  summaryService.textContent = service.value;
  summaryAmount.textContent = isInstallation
    ? installationRates[floor.value] || "Selecciona el piso"
    : "Por confirmar";
}

service.addEventListener("change", updateSummary);
floor.addEventListener("change", updateSummary);
window.addEventListener("pageshow", updateSummary);
updateSummary();

for (const card of document.querySelectorAll("[data-service]")) {
  card.addEventListener("click", () => {
    service.value = card.dataset.service;
    updateSummary();
  });
}

form.elements.nombre.addEventListener("input", () => {
  form.elements.nombre.setCustomValidity("");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const name = fields.get("nombre").trim();
  if (!name) {
    form.elements.nombre.setCustomValidity("Escribe tu nombre.");
    form.elements.nombre.reportValidity();
    return;
  }

  const phone = fields.get("telefono").trim();
  const province = fields.get("provincia").trim();
  const sector = fields.get("sector").trim();
  const details = fields.get("detalles").trim();
  const message = [
    "Hola, Jonas Clima Pro. Quiero solicitar una cotización.",
    `Nombre: ${name}`,
    `Servicio: ${fields.get("servicio")}`,
  ];
  if (service.value === installation) {
    message.push(`Piso de la unidad exterior: ${floor.selectedOptions[0].textContent}`);
    message.push(`Importe: ${installationRates[floor.value]}`);
  }
  if (phone) message.push(`Teléfono: ${phone}`);
  if (province) message.push(`Provincia: ${province}`);
  if (sector) message.push(`Sector o localidad: ${sector}`);
  if (details) message.push(`Detalles: ${details}`);

  const whatsapp = new URL("https://wa.me/18298625380");
  whatsapp.searchParams.set("text", message.join("\n"));
  window.location.assign(whatsapp.href);
});
