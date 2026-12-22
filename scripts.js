// ==============================================================
// Taste Skill 2.6 — Casa San Andrés
// IntersectionObserver reveal sutil + acordeones FAQ
// ==============================================================

document.addEventListener('DOMContentLoaded', () => {
  // ======================== Intersection Observer ========================
  // Reveal sections sutil al hacer scroll
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px', // Trigger antes de estar totalmente visible
    }
  );

  // Observar secciones clave
  document.querySelectorAll('section').forEach((section) => {
    section.classList.add('reveal');
    revealObserver.observe(section);
  });

  // ======================== Acordeones FAQ ========================
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isOpen = faqItem.classList.contains('open');

      // Cerrar todos los demás acordeones
      faqQuestions.forEach((q) => {
        const item = q.parentElement;
        item.classList.remove('open');
        // Reset toggle icon
        const toggle = q.querySelector('.toggle');
        if (toggle) {
          toggle.textContent = '+';
        }
      });

      // Abrir el seleccionado si estaba cerrado
      if (!isOpen) {
        faqItem.classList.add('open');
        const toggle = question.querySelector('.toggle');
        if (toggle) {
          toggle.textContent = '−';
        }
      }
    });
  });

  // ======================== Reserva WhatsApp ========================
  // Cerrar cualquier enlace "Motor de reservas" que apunte a #
  const reservaLinks = document.querySelectorAll('#reserva-link, #external-reserva');

  reservaLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      // El enlace # ya no previene navigation since motor URL se inserta después
      // pero mantenemos por si alguien hace clic antes de insertar la URL real
      e.preventDefault();
      const waUrl = 'https://wa.me/+573189102050';
      window.open(waUrl, '_blank');
    });
  });

  // ======================== Room gallery interactions ========================
  const roomImgs = document.querySelectorAll('.room-img');

  roomImgs.forEach((img) => {
    img.addEventListener('click', () => {
      // Placeholder para futura galería ampliada
      // Aquí se inyectará la imagen ampliada cuando esté lista
      console.log('Room image clicked - future gallery');
    });
  });
});