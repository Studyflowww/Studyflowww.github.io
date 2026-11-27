const $ = s => document.querySelector(s);
if ($('#boton-menu')) {
  const botonMenu = $('#boton-menu'), navegacion = $('#navegacion'), submenu = $('#resolver');
  const movil = matchMedia('(max-width: 600px)');
  function cambiarMenu(abrir) {
    navegacion.hidden = movil.matches && !abrir;
    botonMenu.setAttribute('aria-expanded', abrir);
    botonMenu.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    $('#texto-menu').textContent = abrir ? 'Cerrar' : 'Menú';
    if (!abrir && submenu) submenu.open = false;
  }
  botonMenu.onclick = () => cambiarMenu(botonMenu.getAttribute('aria-expanded') !== 'true');
  navegacion.onclick = e => {
    const a = e.target.closest('a');
    if (!a) return;
    cambiarMenu(false);
    if (a.pathname === location.pathname && a.hash) $(a.hash)?.focus({ preventScroll: true });
  };
  if($('.marca')) $('.marca').onclick  = () => { cambiarMenu(false); $('#inicio')?.focus({ preventScroll: true }); };
  document.onkeydown = e => {
    if (e.key !== 'Escape') return;
    if (movil.matches && !navegacion.hidden) { cambiarMenu(false); botonMenu.focus(); }
    else if (submenu?.open) { submenu.open = false; submenu.querySelector('summary').focus(); }
  };
  function ajustarPantalla() {
    const enNavegacion = navegacion.contains(document.activeElement), enBoton = document.activeElement === botonMenu;
    cambiarMenu(false);
    if (movil.matches && enNavegacion) botonMenu.focus();
    else if (!movil.matches && enBoton) navegacion.querySelector('a').focus();
  }
  movil.addEventListener('change', ajustarPantalla);
  ajustarPantalla();

  if ($('#form-registro')) {
    $('#boton-empezar').onclick = () => setTimeout(() => $('#registro-nombre').focus({ preventScroll: true }));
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
        const el = clonar('tpl-tarea'), btn = el.querySelector('.circulo');
        btn.dataset.i = t.i;
        btn.ariaLabel = `Marcar como hecha: ${t.nombre}`;
        el.querySelector('.nombre-tarea').textContent = t.nombre;
        el.querySelector('.curso-tarea').textContent = t.curso || 'Sin curso';
        el.querySelector('.fecha-tarea').textContent = t.fecha;
        return el;
      }));
      $('#lista-cursos').replaceChildren($('#lista-cursos .vacio'), ...d.cursos.map(c => {
        const el = clonar('tpl-curso');
        el.querySelector('p').textContent = c;
        return el;
      }));
      $('#lista-apuntes').replaceChildren($('#lista-apuntes .vacio'), ...[...d.apuntes].reverse().map(a => {
        const el = clonar('tpl-apunte');
        el.querySelector('.curso-tarea').textContent = a.curso || 'Sin curso';
        el.querySelector('.texto-apunte').textContent = a.texto;
        return el;
      }));
      const opts = d.cursos.length ? d.cursos.map(c => new Option(c, c)) : [new Option('Sin curso', '')];
      $('#tarea-curso').replaceChildren(...opts);
      $('#apunte-curso').replaceChildren(...opts.map(o => o.cloneNode(true)));
      const hoy = new Date(), a = hoy.getFullYear(), m = hoy.getMonth(), dos = n => String(n).padStart(2, '0');
      $('#titulo-calendario').textContent = 'Calendario - ' + 'Enero Febrero Marzo Abril Mayo Junio Julio Agosto Setiembre Octubre Noviembre Diciembre'.split(' ')[m] + ' ' + a;
      const cal = $('#calendario-mes');
      cal.style.setProperty('--inicio-mes', ((new Date(a, m, 1).getDay() + 6) % 7) + 1);
      cal.querySelectorAll('.dia').forEach(n => n.remove());
      cal.append(...Array.from({ length: new Date(a, m + 1, 0).getDate() }, (_, i) => {
        const el = clonar('tpl-dia'), fecha = `${a}-${dos(m + 1)}-${dos(i + 1)}`;
        if (i + 1 === hoy.getDate()) el.classList.add('hoy');
        el.querySelector('.num-dia').textContent = i + 1;
        el.append(...pend.filter(t => t.fecha === fecha).map(t => {
          const tag = document.createElement('div');
          tag.className = 'tarea-calendario';
          tag.textContent = t.nombre;
          return tag;
        }));
        return el;
      }));
    };
    $('#lista-tareas').onclick = e => {
      const b = e.target.closest('[data-i]');
      if (b) { d.tareas[b.dataset.i].hecha = true; guardar(); }
    };
    const alta = (form, agregar) => $(form).onsubmit = e => { e.preventDefault(); agregar(); e.target.reset(); guardar(); };
    alta('#form-curso', () => { const n = $('#curso-nombre').value.trim(); if (n && !d.cursos.includes(n)) d.cursos.push(n); });
    alta('#form-tarea', () => { const nombre = $('#tarea-nombre').value.trim(); if (nombre) d.tareas.push({ nombre, curso: $('#tarea-curso').value, fecha: $('#tarea-fecha').value, hecha: false }); });
    alta('#form-apunte', () => { const texto = $('#apunte-texto').value.trim(); if (texto) d.apuntes.push({ curso: $('#apunte-curso').value, texto }); });
    $('#cerrar-sesion').onclick = () => sessionStorage.removeItem('sesion');
    $('#saludo').textContent = 'Hola, ' + sesion.nombre;
    mostrar();
  }
}
