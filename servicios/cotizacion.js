const form = document.getElementById("solicitud");

for (const card of document.querySelectorAll("[data-service]")) {
  card.addEventListener("click", () => {
    form.elements.servicio.value = card.dataset.service;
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
  if (phone) message.push(`Teléfono: ${phone}`);
  if (province) message.push(`Provincia: ${province}`);
  if (sector) message.push(`Sector o localidad: ${sector}`);
  if (details) message.push(`Detalles: ${details}`);

  const whatsapp = new URL("https://wa.me/18298625380");
  whatsapp.searchParams.set("text", message.join("\n"));
  window.location.assign(whatsapp.href);
});
