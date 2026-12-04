const portada = document.getElementById('portada');
const boton = document.getElementById('abrir');
const invitacion = document.getElementById('invitacion');
const musica = document.getElementById('musicaInvitacion');

let abierta = false;

function iniciarNevada() {
  if (invitacion.querySelector('.nevada')) return;

  const nevada = document.createElement('div');
  nevada.className = 'nevada';
  nevada.setAttribute('aria-hidden', 'true');

  // Pocas luces pequeñas, con caída lenta y brillo discreto.
  for (let i = 0; i < 19; i++) {
    const luz = document.createElement('i');
    luz.className = 'nevada-luz';

    const tam = 2.2 + Math.random() * 3.1;
    luz.style.setProperty('--x', (Math.random() * 100) + 'vw');
    luz.style.setProperty('--tam', tam.toFixed(1) + 'px');
    luz.style.setProperty('--op', (0.28 + Math.random() * 0.25).toFixed(2));
    luz.style.setProperty('--dur', (13 + Math.random() * 13).toFixed(1) + 's');
    luz.style.setProperty('--delay', (-Math.random() * 24).toFixed(1) + 's');
    luz.style.setProperty('--deriva', (-24 + Math.random() * 48).toFixed(1) + 'px');

    nevada.appendChild(luz);
  }

  invitacion.appendChild(nevada);
}

boton.addEventListener('click', () => {
  if (abierta) return;
  abierta = true;
  musica.volume = 0.35;
  musica.play().catch(error => {
    console.log('No se pudo reproducir la música:', error);
  });
  boton.classList.add('abriendo');
  document.querySelector('.accion-texto').textContent = 'ABRIENDO INVITACIÓN...';

  setTimeout(() => {
    portada.classList.add('cerrada');
    invitacion.classList.add('mostrar');
    invitacion.setAttribute('aria-hidden', 'false');
    iniciarNevada();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 850);
});