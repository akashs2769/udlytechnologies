// Udly Technologies - Clean Site Helpers
window.trackClick = function(type) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'contact_click', { method: type });
  }
};
window.closePopup = function() {
  var popup = document.querySelector('.popup');
  if (popup) {
    popup.style.display = 'none';
    popup.classList.remove('show', 'active');
  }
  document.querySelectorAll('.popup-overlay, .modal-backdrop').forEach(function(el) { el.remove(); });
  document.body.classList.remove('modal-open');
  document.body.style.overflow = 'auto';
  document.body.style.paddingRight = '';
};
