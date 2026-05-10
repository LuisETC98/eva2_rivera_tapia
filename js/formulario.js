// FORMULARIO
function iniciarFormulario() {
  const form = document.getElementById("contactForm");

  if (!form) return;

  // Validación en tiempo real
  const campos = form.querySelectorAll("input[required], textarea[required]");

  campos.forEach((campo) => {
    campo.addEventListener("input", function () {
      if (campo.checkValidity()) {
        campo.classList.remove("is-invalid");
        campo.classList.add("is-valid");
      } else {
        campo.classList.remove("is-valid");
        campo.classList.add("is-invalid");
      }
    });
  });

  // Envío del formulario
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (form.checkValidity()) {
      const estado = document.getElementById("estadoFormulario");

      if (estado) {
        estado.textContent = "Gracias por contactarnos, responderemos a la brevedad.";
      }

      const successMessage = document.createElement("div");
      successMessage.className = "alert alert-success mt-3";
      successMessage.textContent = "Formulario enviado correctamente.";

      form.appendChild(successMessage);

      form.reset();
      form.classList.remove("was-validated");

      form.querySelectorAll(".is-valid, .is-invalid").forEach((campo) => {
        campo.classList.remove("is-valid", "is-invalid");
      });

      setTimeout(() => {
        successMessage.remove();
      }, 4000);
    }

    form.classList.add("was-validated");
  });
}
