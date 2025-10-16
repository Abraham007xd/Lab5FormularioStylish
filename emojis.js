const form = document.getElementById('contactForm');
    const statusMsg = document.getElementById('statusMsg');

    form.addEventListener('submit', e => {
      e.preventDefault();
      const nombre = form.nombre_usuario.value.trim();
      const correo = form.correo_usuario.value.trim();
      const mensaje = form.mensaje.value.trim();

      if (!nombre || !correo || !mensaje) {
        statusMsg.textContent = '⚠️ Por favor completa todos los campos obligatorios.';
        statusMsg.style.color = 'orange';
        return;
      }

      statusMsg.textContent = '✅ Enviando información...';
      statusMsg.style.color = 'var(--verde)';

      setTimeout(() => {
        statusMsg.textContent = '📩 ¡Tu mensaje ha sido enviado con éxito!';
        form.reset();
      }, 1500);
    });