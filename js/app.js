const $ = s => document.querySelector(s), q = (e, s) => e.querySelector(s);

if ($('#boton-menu')) {
  const btn = $('#boton-menu'), nav = $('#navegacion'), sub = $('#resolver'), movil = matchMedia('(max-width: 600px)');
  const toggle = abrir => {
    nav.hidden = movil.matches && !abrir;
    btn.setAttribute('aria-expanded', abrir);
    $('#texto-menu').textContent = abrir ? 'Cerrar' : 'Menú';
    if (!abrir && sub) sub.open = false;
  };
  btn.onclick = () => toggle(btn.getAttribute('aria-expanded') !== 'true');
  nav.onclick = e => { if (e.target.closest('a')) toggle(false); };
  movil.addEventListener('change', () => toggle(false));
  toggle(false);

  if ($('#form-registro')) {
    $('#form-registro').onsubmit = () => sessionStorage.setItem('sesion', JSON.stringify({
      nombre: $('#registro-nombre').value.trim(), apellido: $('#registro-apellido').value.trim(),
      correo: $('#registro-correo').value.trim(), tipo: $('#registro-tipo').value
    }));
  }
}

if ($('.panel')) {
  const sesion = JSON.parse(sessionStorage.getItem('sesion'));
  const clonar = id => document.getElementById(id).content.firstElementChild.cloneNode(true);
  if (!sesion) location.replace('index.html');
  else {
    const clave = 'datos-' + sesion.correo;
    const d = JSON.parse(localStorage.getItem(clave)) || { cursos: [], tareas: [], apuntes: [] };
    const guardar = () => { localStorage.setItem(clave, JSON.stringify(d)); mostrar(); };

    const mostrar = () => {
      const pend = d.tareas.map((t, i) => ({ ...t, i })).filter(t => !t.hecha).sort((a, b) => a.fecha.localeCompare(b.fecha));
      $('#lista-tareas').replaceChildren($('#lista-tareas .vacio'), ...pend.map(t => {
        const el = clonar('tpl-tarea');
        q(el, '.circulo').dataset.i = t.i;
        q(el, '.nombre-tarea').textContent = t.nombre;
        q(el, '.curso-tarea').textContent = t.curso || 'Sin curso';
        q(el, '.fecha-tarea').textContent = t.fecha;
        return el;
      }));
      $('#lista-cursos').replaceChildren($('#lista-cursos .vacio'), ...d.cursos.map(c => {
        const el = clonar('tpl-curso');
        q(el, 'p').textContent = c;
        return el;
      }));
      $('#lista-apuntes').replaceChildren($('#lista-apuntes .vacio'), ...[...d.apuntes].reverse().map(a => {
        const el = clonar('tpl-apunte');
        q(el, '.curso-tarea').textContent = a.curso || 'Sin curso';
        q(el, '.texto-apunte').textContent = a.texto;
        return el;
      }));
      const opts = d.cursos.length ? d.cursos.map(c => new Option(c, c)) : [new Option('Sin curso', '')];
      $('#tarea-curso').replaceChildren(...opts);
      $('#apunte-curso').replaceChildren(...opts.map(o => o.cloneNode(true)));

      const hoy = new Date(), a = hoy.getFullYear(), m = hoy.getMonth(), dos = n => String(n).padStart(2, '0');
      const mes = hoy.toLocaleString('es', { month: 'long' });
      $('#titulo-calendario').textContent = `Calendario - ${mes[0].toUpperCase() + mes.slice(1)} ${a}`;
      const cal = $('#calendario-mes');
      cal.style.setProperty('--inicio-mes', ((new Date(a, m, 1).getDay() + 6) % 7) + 1);
      cal.querySelectorAll('.dia').forEach(n => n.remove());
      cal.append(...Array.from({ length: new Date(a, m + 1, 0).getDate() }, (_, i) => {
        const el = clonar('tpl-dia'), fecha = `${a}-${dos(m + 1)}-${dos(i + 1)}`;
        if (i + 1 === hoy.getDate()) el.classList.add('hoy');
        q(el, '.num-dia').textContent = i + 1;
        el.append(...pend.filter(t => t.fecha === fecha).map(t => {
          const tag = document.createElement('div');
          tag.className = 'tarea-calendario';
          tag.textContent = t.nombre;
          return tag;
        }));
        return el;
      }));
    };

    $('#lista-tareas').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { d.tareas[b.dataset.i].hecha = true; guardar(); } };
    const alta = (f, fn) => $(f).onsubmit = e => { e.preventDefault(); fn(); e.target.reset(); guardar(); };
    alta('#form-curso', () => { const n = $('#curso-nombre').value.trim(); if (n && !d.cursos.includes(n)) d.cursos.push(n); });
    alta('#form-tarea', () => { const n = $('#tarea-nombre').value.trim(); if (n) d.tareas.push({ nombre: n, curso: $('#tarea-curso').value, fecha: $('#tarea-fecha').value, hecha: false }); });
    alta('#form-apunte', () => { const t = $('#apunte-texto').value.trim(); if (t) d.apuntes.push({ curso: $('#apunte-curso').value, texto: t }); });
    $('#cerrar-sesion').onclick = () => sessionStorage.removeItem('sesion');
    $('#saludo').textContent = 'Hola, ' + sesion.nombre;
    mostrar();
  }
}
