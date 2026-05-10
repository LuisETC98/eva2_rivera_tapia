// POPUP
function iniciarPopup() {
  const popup = document.getElementById("popupPermiso");
  if (!popup) return;

  const modal = new bootstrap.Modal(popup);

  setTimeout(() => modal.show(), 800);
}