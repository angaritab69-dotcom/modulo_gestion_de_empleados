let empleados = [
      { id: 1, tdoc: 'CC', ndoc: '1023456789', nombre: 'María Fernanda', apellido: 'Rojas', correo: 'maria.rojas@crctransporte.com', telefono: '310 456 7890', direccion: 'Cra 68 # 17-40, Bogotá', tipo: 'Administrativo', rol: 'Administrador', estado: 'Activo' },
      { id: 2, tdoc: 'CC', ndoc: '1034567890', nombre: 'Carlos Andrés', apellido: 'Muñoz', correo: 'carlos.munoz@crctransporte.com', telefono: '315 234 5678', direccion: 'Av. Las Américas # 42-10, Bogotá', tipo: 'Operativo', rol: 'Coordinador de Sede', estado: 'Activo' },
      { id: 3, tdoc: 'CC', ndoc: '1045678901', nombre: 'Laura Sofía', apellido: 'Gómez', correo: 'laura.gomez@crctransporte.com', telefono: '320 987 6543', direccion: 'Calle 30 # 55-12, Medellín', tipo: 'Administrativo', rol: 'Talento Humano', estado: 'Activo' },
      { id: 4, tdoc: 'CC', ndoc: '1056789012', nombre: 'Diego Alejandro', apellido: 'Torres', correo: 'diego.torres@crctransporte.com', telefono: '311 345 9012', direccion: 'Calle 15 # 22-80, Cali', tipo: 'Conductor', rol: 'Empleado', estado: 'Activo' },
      { id: 5, tdoc: 'CE', ndoc: '456789012', nombre: 'Paola Andrea', apellido: 'Nieto', correo: 'paola.nieto@crctransporte.com', telefono: '300 678 1234', direccion: 'Vía 40 # 73-15, Barranquilla', tipo: 'Operativo', rol: 'Coordinador de Sede', estado: 'Activo' },
      { id: 6, tdoc: 'CC', ndoc: '1078901234', nombre: 'Juan Camilo', apellido: 'Restrepo', correo: 'juan.restrepo@crctransporte.com', telefono: '318 765 4321', direccion: 'Km 4 Autopista Sur, Bucaramanga', tipo: 'Conductor', rol: 'Empleado', estado: 'Inactivo' }
    ];
    // Los registros se conservan en este navegador mediante localStorage.
    const EMPLEADOS_STORAGE_KEY = 'crc_gestion_empleados';
    const empleadosGuardados = localStorage.getItem(EMPLEADOS_STORAGE_KEY);
    if (empleadosGuardados) {
      try { empleados = JSON.parse(empleadosGuardados); }
      catch (error) { console.warn('No fue posible cargar los empleados guardados.', error); }
    }
    function guardarEmpleados() {
      localStorage.setItem(EMPLEADOS_STORAGE_KEY, JSON.stringify(empleados));
    }

    let deleteTargetId = null;

    function renderTable() {
      const q = document.getElementById('search-input').value.toLowerCase();
      const est = document.getElementById('filter-estado').value;
      const filtered = empleados.filter(u => {
        const matchText = `${u.nombre} ${u.apellido} ${u.ndoc} ${u.correo} ${u.rol}`.toLowerCase().includes(q);
        const matchEst = est === 'all' || u.estado === est;
        return matchText && matchEst;
      });
      document.getElementById('kpi-total').textContent = empleados.length;
      document.getElementById('kpi-activos').textContent = empleados.filter(u => u.estado === 'Activo').length;

      const tbody = document.getElementById('table-body');
      tbody.innerHTML = filtered.map(u => `
        <tr class="hover:bg-surface-container-low/50 transition-colors">
          <td class="px-4 py-3.5">
            <div class="flex flex-col">
              <span class="font-body text-body-md font-semibold text-on-surface">${u.nombre} ${u.apellido}</span>
              <span class="font-body text-body-sm text-on-surface-variant">${u.correo}</span>
            </div>
          </td>
          <td class="px-4 py-3.5">
            <span class="font-mono text-mono-md text-on-surface tabular-nums">${u.tdoc} ${u.ndoc}</span>
          </td>
          <td class="px-4 py-3.5">
            <div class="flex flex-col">
              <span class="font-body text-body-md text-on-surface tabular-nums">${u.telefono}</span>
              <span class="font-body text-body-sm text-on-surface-variant">${u.direccion}</span>
            </div>
          </td>
          <td class="px-4 py-3.5">
            <div class="flex flex-col">
              <span class="font-body text-body-md text-on-surface">${u.rol}</span>
              <span class="font-body text-body-sm text-on-surface-variant">${u.tipo}</span>
            </div>
          </td>
          <td class="px-4 py-3.5">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md ${u.estado === 'Activo' ? 'bg-success-container text-on-success-container' : 'bg-error-container text-on-error-container'}">${u.estado}</span>
          </td>
          <td class="px-4 py-3.5 text-right">
            <div class="inline-flex items-center justify-end gap-1">
              <button type="button" onclick="viewRecord(${u.id})" aria-label="Ver empleado" class="inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:bg-surface-container hover:text-azul-principal cursor-pointer">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">visibility</span>
              </button>
              <button type="button" onclick="editRecord(${u.id})" aria-label="Editar empleado" class="inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:bg-surface-container hover:text-azul-principal cursor-pointer">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">edit</span>
              </button>
              <button type="button" onclick="askDelete(${u.id})" aria-label="Eliminar empleado" class="inline-flex items-center justify-center w-8 h-8 rounded text-error hover:bg-error-container cursor-pointer">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
              </button>
            </div>
          </td>
        </tr>
      `).join('') || `<tr><td colspan="6" class="px-4 py-8 text-center text-on-surface-variant">No se encontraron empleados con ese criterio.</td></tr>`;
    }

    function openFormModal() {
      document.getElementById('crud-form').reset();
      document.getElementById('field-id').value = '';
      document.getElementById('modal-title').textContent = 'Registrar empleado';
      document.getElementById('submit-btn').textContent = 'Registrar';
      document.getElementById('crud-modal').showModal();
    }

    function closeFormModal() {
      document.getElementById('crud-modal').close();
    }

    function editRecord(id) {
      const u = empleados.find(x => x.id === id);
      if (!u) return;
      document.getElementById('field-id').value = u.id;
      document.getElementById('field-tdoc').value = u.tdoc;
      document.getElementById('field-ndoc').value = u.ndoc;
      document.getElementById('field-nombre').value = u.nombre;
      document.getElementById('field-apellido').value = u.apellido;
      document.getElementById('field-correo').value = u.correo;
      document.getElementById('field-telefono').value = u.telefono;
      document.getElementById('field-direccion').value = u.direccion;
      document.getElementById('field-tipo').value = u.tipo;
      document.getElementById('field-rol').value = u.rol;
      document.getElementById('field-estado').value = u.estado;
      document.getElementById('modal-title').textContent = 'Editar empleado';
      document.getElementById('submit-btn').textContent = 'Guardar cambios';
      document.getElementById('crud-modal').showModal();
    }

    function saveRecord(e) {
      e.preventDefault();
      const id = document.getElementById('field-id').value;
      const data = {
        id: id ? Number(id) : Date.now(),
        tdoc: document.getElementById('field-tdoc').value,
        ndoc: document.getElementById('field-ndoc').value,
        nombre: document.getElementById('field-nombre').value,
        apellido: document.getElementById('field-apellido').value,
        correo: document.getElementById('field-correo').value,
        telefono: document.getElementById('field-telefono').value,
        direccion: document.getElementById('field-direccion').value,
        tipo: document.getElementById('field-tipo').value,
        rol: document.getElementById('field-rol').value,
        estado: document.getElementById('field-estado').value
      };
      if (id) {
        empleados = empleados.map(u => u.id === Number(id) ? data : u);
      } else {
        empleados.unshift(data);
      }
      guardarEmpleados();
      closeFormModal();
      renderTable();
    }

    function viewRecord(id) {
      const u = empleados.find(x => x.id === id);
      if (!u) return;
      document.getElementById('view-body').innerHTML = `
        <div><span class="text-on-surface-variant block text-label-md">Nombre completo</span><strong>${u.nombre} ${u.apellido}</strong></div>
        <div><span class="text-on-surface-variant block text-label-md">Documento</span><strong class="font-mono">${u.tdoc} ${u.ndoc}</strong></div>
        <div><span class="text-on-surface-variant block text-label-md">Correo</span><strong>${u.correo}</strong></div>
        <div><span class="text-on-surface-variant block text-label-md">Teléfono</span><strong>${u.telefono}</strong></div>
        <div class="col-span-2"><span class="text-on-surface-variant block text-label-md">Dirección</span><strong>${u.direccion}</strong></div>
        <div><span class="text-on-surface-variant block text-label-md">Rol / Tipo</span><strong>${u.rol} (${u.tipo})</strong></div>
        <div><span class="text-on-surface-variant block text-label-md">Estado</span><strong>${u.estado}</strong></div>
      `;
      document.getElementById('view-modal').showModal();
    }

    function askDelete(id) {
      deleteTargetId = id;
      const u = empleados.find(x => x.id === id);
      document.getElementById('delete-msg').textContent = `¿Desea eliminar permanentemente a ${u.nombre} ${u.apellido}?`;
      document.getElementById('delete-modal').showModal();
    }

    function confirmDelete() {
      empleados = empleados.filter(u => u.id !== deleteTargetId);
      guardarEmpleados();
      document.getElementById('delete-modal').close();
      renderTable();
    }

    renderTable();
