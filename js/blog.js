/** Pinta el blog de la web pública con las entradas de la base de datos. */
import { datos, esDemo } from './datos.js';
import { htmlEntrada } from './comun.js';

const caja = document.getElementById('posts');

try {
  const entradas = await datos.entradasPublicadas();
  caja.innerHTML = entradas.length
    ? entradas.map((e, i) => htmlEntrada(e, i === 0)).join('')
    : '<p class="sin-entradas">Pronto habrá novedades por aquí.</p>';
} catch (error) {
  console.error(error);
  caja.innerHTML = '<p class="sin-entradas">No se han podido cargar las novedades. Mientras tanto, mira lo último en <a href="https://www.instagram.com/colmillosygarras.peluqueria" target="_blank" rel="noopener">Instagram</a>.</p>';
}

if (esDemo) {
  document.body.classList.add('modo-demo');
  const aviso = document.createElement('a');
  aviso.className = 'demo-cinta';
  aviso.href = 'admin/';
  aviso.innerHTML = '<b>Demo de portfolio</b><span>Entra al panel y edita el blog: los cambios salen aquí al momento →</span>';
  document.body.prepend(aviso);
}
