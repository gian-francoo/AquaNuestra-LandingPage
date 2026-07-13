(function () {
  'use strict';

  // Auth guard (soporta sesión normal y "recordarme" vía localStorage)
  function sesionActiva() { return sessionStorage.getItem('an_logged') || localStorage.getItem('an_logged'); }
  function usuarioActual() { return sessionStorage.getItem('an_user') || localStorage.getItem('an_user') || 'admin'; }
  if (!sesionActiva()) { window.location.href = 'login.html'; return; }
  const sbUser = document.getElementById('sb-user');
  if (sbUser) sbUser.textContent = usuarioActual();

  const KEY = 'an_pedidos';
  let dt = null;
  const modal = new bootstrap.Modal(document.getElementById('modal-pedido'));
  const form = document.getElementById('form-pedido');

  function leer() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch(e) { return []; } }
  function guardar(d) { localStorage.setItem(KEY, JSON.stringify(d)); }
  function crear(obj) { const list=leer(); obj.id=Date.now().toString(36)+Math.random().toString(36).slice(2,5); obj.fecha=new Date().toLocaleDateString('es-PE'); obj.horaRegistro=new Date().toLocaleTimeString('es-PE',{hour:'2-digit',minute:'2-digit'}); list.push(obj); guardar(list); }
  function actualizar(id, obj) { const list=leer(); const i=list.findIndex(x=>x.id===id); if(i>-1){list[i]={...list[i],...obj};guardar(list);} }
  function eliminar(id) { guardar(leer().filter(x=>x.id!==id)); }

  const estadoBadge = { 'Pendiente':'badge-pendiente', 'En camino':'badge-entregado', 'Entregado':'badge-activo', 'Cancelado':'badge-inactivo' };
  const horarioIcono = { 'Ahora':'⚡', 'Mañana':'🌅', 'Tarde':'☀️', 'Noche':'🌙' };

  function fechaCorta(iso) {
    if (!iso) return '';
    const partes = iso.split('-');
    if (partes.length !== 3) return iso;
    const [y, m, d] = partes;
    return `${d}/${m}/${y}`;
  }
  function horarioHtml(p) {
    if (!p.horario) return '<span class="pill-horario">⚡ Ahora</span>';
    const icono = horarioIcono[p.horario] || '';
    let txt = `${icono} ${esc(p.horario)}`;
    if (p.fechaProgramada) txt += ` <small>(${fechaCorta(p.fechaProgramada)})</small>`;
    return `<span class="pill-horario">${txt}</span>`;
  }

  function render() {
    const list = leer();
    const tbody = document.getElementById('tbody-pedidos');
    if (dt) { dt.destroy(); dt=null; }

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="13"><div class="empty-state"><i class="fas fa-box-open"></i><p>No hay pedidos registrados.</p></div></td></tr>`;
      document.getElementById('total-pedidos').textContent = '0';
      return;
    }

    tbody.innerHTML = list.map((p,i) => `
      <tr>
        <td>${i+1}</td>
        <td><strong>${esc(p.cliente)}</strong></td>
        <td>${esc(p.telefono)}</td>
        <td>${esc(p.producto)}</td>
        <td>${esc(p.cantidad)}</td>
        <td>${esc(p.direccion||'—')}</td>
        <td>${horarioHtml(p)}</td>
        <td>${esc(p.horaEntrega||'—')}</td>
        <td><span class="pill-horario" style="background:rgba(123,44,191,.10);color:#7B2CBF;border-color:rgba(123,44,191,.25)">${esc(p.metodoPago||'Contra entrega')}</span></td>
        <td>${esc(p.fecha)}</td>
        <td>${esc(p.horaRegistro||'—')}</td>
        <td><span class="${estadoBadge[p.estado]||'badge-pendiente'}">${esc(p.estado)}</span></td>
        <td class="text-nowrap">
          <button class="btn-accion btn-editar me-1" data-id="${p.id}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn-accion btn-eliminar" data-id="${p.id}" title="Eliminar"><i class="fas fa-trash"></i></button>
        </td>
      </tr>`).join('');

    document.getElementById('total-pedidos').textContent = list.length;
    dt = new DataTable('#tabla-pedidos', {
      language:{ url:'https://cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json' },
      pageLength:10, lengthMenu:[5,10,25,50], order:[[0,'desc']],
      columnDefs:[{orderable:false,targets:[12]}]
    });
  }

  function getForm() {
    return {
      cliente:v('p-cliente'), telefono:v('p-telefono'),
      producto:document.getElementById('p-producto').value,
      cantidad:v('p-cantidad'), direccion:v('p-direccion'), notas:v('p-notas'),
      horario:document.getElementById('p-horario').value,
      fechaProgramada:v('p-fecha'),
      horaEntrega:v('p-hora'),
      metodoPago:document.getElementById('p-metodopago')?document.getElementById('p-metodopago').value:'Contra entrega',
      estado:document.getElementById('p-estado').value
    };
  }
  function fillForm(p) {
    sv('pedido-id',p.id); sv('p-cliente',p.cliente); sv('p-telefono',p.telefono);
    document.getElementById('p-producto').value=p.producto||'';
    sv('p-cantidad',p.cantidad); sv('p-direccion',p.direccion||''); sv('p-notas',p.notas||'');
    document.getElementById('p-estado').value=p.estado||'Pendiente';
    document.getElementById('p-horario').value=p.horario||'Ahora';
    sv('p-fecha', p.fechaProgramada||'');
    sv('p-hora', p.horaEntrega||'');
    var mpEl=document.getElementById('p-metodopago'); if(mpEl) mpEl.value=p.metodoPago||'Contra entrega';
  }
  function resetForm() {
    sv('pedido-id',''); form.reset();
    document.getElementById('p-estado').value='Pendiente';
    document.getElementById('p-horario').value='Ahora';
    sv('p-fecha','');
    sv('p-hora','');
    var mpEl=document.getElementById('p-metodopago'); if(mpEl) mpEl.value='Contra entrega';
    form.classList.remove('was-validated');
  }
  function v(id) { return (document.getElementById(id)||{}).value?.trim()||''; }
  function sv(id,val) { const el=document.getElementById(id); if(el) el.value=val; }
  function esc(t) { if(!t) return ''; const d=document.createElement('div'); d.textContent=t; return d.innerHTML; }
  function toast(msg) { Swal.fire({title:msg,icon:'success',timer:2200,showConfirmButton:false,toast:true,position:'top-end'}); }

  // ====== Restricciones de entrada: teléfono (9 dígitos) y cantidad (máx. 100) ======
  const telInput = document.getElementById('p-telefono');
  if (telInput) {
    telInput.addEventListener('input', () => { telInput.value = telInput.value.replace(/[^0-9]/g,'').slice(0,9); });
  }
  const qtyInput = document.getElementById('p-cantidad');
  if (qtyInput) {
    qtyInput.addEventListener('input', () => { qtyInput.value = qtyInput.value.replace(/[^0-9]/g,'').slice(0,3); });
    qtyInput.addEventListener('blur', () => {
      let val = Math.min(Math.max(parseInt(qtyInput.value)||1,1),100);
      qtyInput.value = val;
    });
  }

  document.getElementById('btn-nuevo').addEventListener('click', () => {
    resetForm();
    document.getElementById('modal-titulo').innerHTML = '<i class="fas fa-plus-circle me-1"></i> Nuevo Pedido';
    document.getElementById('btn-guardar').innerHTML = '<i class="fas fa-save me-1"></i> Guardar';
    modal.show();
  });

  document.addEventListener('click', function(e) {
    const ed = e.target.closest('.btn-editar');
    const el = e.target.closest('.btn-eliminar');
    if (ed) {
      const p = leer().find(x=>x.id===ed.dataset.id);
      if (!p) return;
      fillForm(p);
      document.getElementById('modal-titulo').innerHTML = '<i class="fas fa-edit me-1"></i> Editar Pedido';
      document.getElementById('btn-guardar').innerHTML = '<i class="fas fa-save me-1"></i> Actualizar';
      modal.show();
    }
    if (el) {
      const p = leer().find(x=>x.id===el.dataset.id);
      if (!p) return;
      Swal.fire({ title:'¿Eliminar pedido?', html:`<strong>${esc(p.cliente)}</strong> — ${esc(p.producto)}`, icon:'warning', showCancelButton:true, confirmButtonColor:'#dc3545', cancelButtonColor:'#6c757d', confirmButtonText:'Sí, eliminar', cancelButtonText:'Cancelar', background:'#0d1f3a', color:'#F0F8FF' })
        .then(r => { if(r.isConfirmed){ eliminar(el.dataset.id); render(); toast('Pedido eliminado'); } });
    }
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validación adicional: teléfono 9 dígitos, cantidad 1-100
    let extraValido = true;
    if (telInput && telInput.value.length !== 9) { telInput.classList.add('is-invalid'); extraValido = false; }
    else if (telInput) { telInput.classList.remove('is-invalid'); }

    if (qtyInput) {
      const qVal = parseInt(qtyInput.value)||0;
      if (qVal < 1 || qVal > 100) { qtyInput.classList.add('is-invalid'); extraValido = false; }
      else { qtyInput.classList.remove('is-invalid'); }
    }

    if (!form.checkValidity() || !extraValido) { form.classList.add('was-validated'); return; }

    const id = v('pedido-id');
    const data = getForm();
    if (id) { actualizar(id,data); toast('Pedido actualizado'); }
    else { crear(data); toast('Pedido registrado'); }
    modal.hide();
    render();
  });

  document.getElementById('modal-pedido').addEventListener('hidden.bs.modal', () => form.classList.remove('was-validated'));

  // Import from landing page quick order
  const rapid = localStorage.getItem('pedido_rapido');
  if (rapid) {
    try {
      const r = JSON.parse(rapid);
      crear({
        cliente:r.nombre, telefono:r.telefono, producto:r.producto, cantidad:r.cantidad,
        direccion:r.direccion, notas:r.notas,
        horario:r.horario||'Ahora', fechaProgramada:r.fechaProgramada||'', horaEntrega:r.horaEntrega||'', metodoPago:r.metodoPago||'Contra entrega',
        estado:'Pendiente'
      });
      localStorage.removeItem('pedido_rapido');
    } catch(e) {}
  }

  // Seed
  if (leer().length === 0) {
    [
      { cliente:'María García López', telefono:'987654321', producto:'Bidón 20L – S/8.00', cantidad:'3', direccion:'Av. Los Olivos 123', horario:'Ahora', estado:'Entregado' },
      { cliente:'José Quispe', telefono:'987654322', producto:'Bidón 7L – S/4.00', cantidad:'2', direccion:'Jr. Las Flores 456', horario:'Programar', estado:'En camino' },
      { cliente:'Camila Torres', telefono:'987654323', producto:'Botella 1.5L – S/2.50', cantidad:'6', direccion:'Calle Los Pinos 789', horario:'Programar', estado:'Pendiente' },
    ].forEach(s => crear(s));
  }

  render();
})();
