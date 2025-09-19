// 3C Publicidad CRM Application - Versión Corregida
class CRMApp {
    constructor() {
        // Data storage con datos históricos completos
        this.clientes = [
            {
                id: 1,
                nombre: "Restaurante La Querencia",
                contacto: "María González",
                telefono: "442-123-4567",
                email: "maria@laquerencia.com",
                direccion: "Centro Histórico, Querétaro",
                tipo: "Persona Moral",
                fecha_registro: "2024-01-15"
            },
            {
                id: 2,
                nombre: "Constructora Bajío",
                contacto: "Ing. Roberto Martínez",
                telefono: "442-987-6543",
                email: "rmartinez@bajio.com",
                direccion: "Zona Industrial, Querétaro",
                tipo: "Persona Moral",
                fecha_registro: "2024-02-20"
            },
            {
                id: 3,
                nombre: "Boutique Elena",
                contacto: "Elena Ramírez",
                telefono: "442-555-1234",
                email: "elena@boutique.com",
                direccion: "Plaza Constitución, Querétaro",
                tipo: "Persona Física",
                fecha_registro: "2024-03-10"
            }
        ];

        this.ventas = [
            // Datos históricos 2024
            { id: 1, cliente_id: 1, fecha: "2024-01-15", servicio: "Marketing Digital", descripcion: "Campaña apertura restaurant", monto: 8500, estado: "Entregado", fecha_entrega: "2024-01-30", notas: "Campaña redes sociales" },
            { id: 2, cliente_id: 2, fecha: "2024-02-10", servicio: "Impresión y Producción", descripcion: "Señalética obra construcción", monto: 12000, estado: "Entregado", fecha_entrega: "2024-02-20", notas: "8 lonas gran formato" },
            { id: 3, cliente_id: 1, fecha: "2024-03-05", servicio: "Publicidad Móvil", descripcion: "Promoción menú especial", monto: 15000, estado: "Entregado", fecha_entrega: "2024-03-12", notas: "Valla móvil 5 días" },
            { id: 4, cliente_id: 3, fecha: "2024-04-18", servicio: "Marketing Digital", descripcion: "Campaña nueva colección", monto: 9500, estado: "Entregado", fecha_entrega: "2024-05-01", notas: "Gestión redes 1 mes" },
            { id: 5, cliente_id: 2, fecha: "2024-05-22", servicio: "Impresión y Producción", descripcion: "Material promocional feria", monto: 18500, estado: "Entregado", fecha_entrega: "2024-06-05", notas: "Folletos y banners" },
            { id: 6, cliente_id: 1, fecha: "2024-06-10", servicio: "Publicidad Móvil", descripcion: "Aniversario restaurant", monto: 22000, estado: "Entregado", fecha_entrega: "2024-06-20", notas: "Caravana promocional" },
            { id: 7, cliente_id: 3, fecha: "2024-07-14", servicio: "Impresión y Producción", descripcion: "Renovación imagen tienda", monto: 14500, estado: "Entregado", fecha_entrega: "2024-07-25", notas: "Vinilos y rótulos" },
            { id: 8, cliente_id: 2, fecha: "2024-08-20", servicio: "Marketing Digital", descripcion: "Campaña captación clientes", monto: 11000, estado: "Entregado", fecha_entrega: "2024-09-10", notas: "Web + redes sociales" },
            
            // Datos históricos 2025
            { id: 9, cliente_id: 1, fecha: "2025-01-08", servicio: "Publicidad Móvil", descripcion: "Promoción año nuevo", monto: 16500, estado: "Entregado", fecha_entrega: "2025-01-20", notas: "Valla móvil centro" },
            { id: 10, cliente_id: 3, fecha: "2025-02-14", servicio: "Marketing Digital", descripcion: "Campaña San Valentín", monto: 7500, estado: "Entregado", fecha_entrega: "2025-02-28", notas: "Promociones especiales" },
            { id: 11, cliente_id: 2, fecha: "2025-03-12", servicio: "Impresión y Producción", descripcion: "Material nueva sucursal", monto: 25000, estado: "Entregado", fecha_entrega: "2025-03-30", notas: "Señalética completa" },
            { id: 12, cliente_id: 1, fecha: "2025-04-05", servicio: "Publicidad Móvil", descripcion: "Promoción platillos primavera", monto: 13500, estado: "Entregado", fecha_entrega: "2025-04-18", notas: "Recorrido zona comercial" },
            { id: 13, cliente_id: 3, fecha: "2025-05-20", servicio: "Impresión y Producción", descripcion: "Catálogo productos verano", monto: 8900, estado: "Entregado", fecha_entrega: "2025-06-02", notas: "Impresión offset" },
            { id: 14, cliente_id: 2, fecha: "2025-06-15", servicio: "Marketing Digital", descripcion: "Posicionamiento web", monto: 19500, estado: "Entregado", fecha_entrega: "2025-07-15", notas: "SEO + contenido" },
            { id: 15, cliente_id: 1, fecha: "2025-07-22", servicio: "Publicidad Móvil", descripcion: "Promoción vacaciones", monto: 17800, estado: "Entregado", fecha_entrega: "2025-08-05", notas: "Valla + caravana" },
            { id: 16, cliente_id: 3, fecha: "2025-08-10", servicio: "Marketing Digital", descripcion: "Campaña regreso a clases", monto: 12500, estado: "Entregado", fecha_entrega: "2025-08-30", notas: "Redes + anuncios" },
            
            // Ventas actuales septiembre 2025
            { id: 17, cliente_id: 1, fecha: "2025-09-15", servicio: "Publicidad Móvil", descripcion: "Valla móvil apertura sucursal", monto: 15000, estado: "Entregado", fecha_entrega: "2025-09-22", notas: "Recorrido centro histórico" },
            { id: 18, cliente_id: 2, fecha: "2025-09-10", servicio: "Impresión y Producción", descripcion: "Lonas publicitarias", monto: 8500, estado: "En Producción", fecha_entrega: "2025-09-25", notas: "5 lonas 4x2m" },
            { id: 19, cliente_id: 3, fecha: "2025-09-12", servicio: "Marketing Digital", descripcion: "Campaña nueva colección", monto: 12000, estado: "Confirmado", fecha_entrega: "2025-10-01", notas: "Gestión 1 mes" }
        ];

        this.servicios = ["Publicidad Móvil", "Impresión y Producción", "Marketing Digital"];
        this.estados = ["Cotización", "Confirmado", "En Producción", "Entregado", "Cancelado"];

        this.currentSection = 'dashboard';
        this.editingClient = null;
        this.editingVenta = null;
        this.confirmAction = null;
        this.chartServicios = null;
        this.chartEstados = null;
        this.chartHistorialMensual = null;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDashboard();
        this.renderClientes();
        this.renderVentas();
        this.updateReportes();
        this.updateConfigStats();
        this.populateClientSelect();
    }

    setupEventListeners() {
        // Navigation - CORREGIDO: Asegurar que el event listener funcione
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav-btn') || e.target.closest('.nav-btn')) {
                e.preventDefault();
                const btn = e.target.classList.contains('nav-btn') ? e.target : e.target.closest('.nav-btn');
                const section = btn.dataset.section;
                if (section) {
                    this.showSection(section);
                }
            }
        });

        // Nueva Venta
        this.addEventListenerSafe('btnNuevaVenta', 'click', () => this.showVentaForm());
        this.addEventListenerSafe('cancelarVenta', 'click', () => this.hideVentaForm());
        this.addEventListenerSafe('cancelarVentaForm', 'click', () => this.hideVentaForm());

        // Nuevo Cliente
        this.addEventListenerSafe('btnNuevoCliente', 'click', () => this.showClienteForm());
        this.addEventListenerSafe('cancelarCliente', 'click', () => this.hideClienteForm());
        this.addEventListenerSafe('cancelarClienteForm', 'click', () => this.hideClienteForm());

        // Formularios
        this.addEventListenerSafe('ventaForm', 'submit', (e) => {
            e.preventDefault();
            this.saveVenta();
        });

        this.addEventListenerSafe('clienteForm', 'submit', (e) => {
            e.preventDefault();
            this.saveCliente();
        });

        // Radio buttons para tipo de cliente en ventas
        document.querySelectorAll('input[name="tipoCliente"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.toggleClientSections(e.target.value);
            });
        });

        // Búsquedas
        this.addEventListenerSafe('searchVentas', 'input', (e) => this.searchVentas(e.target.value));
        this.addEventListenerSafe('searchClientes', 'input', (e) => this.searchClientes(e.target.value));

        // Filtros de reportes
        this.addEventListenerSafe('aplicarFiltros', 'click', () => this.applyReportFilters());
        this.addEventListenerSafe('limpiarFiltros', 'click', () => this.clearReportFilters());

        // Modal de confirmación - CORREGIDO
        this.addEventListenerSafe('confirmYes', 'click', () => {
            if (this.confirmAction) {
                this.confirmAction();
            }
            this.hideConfirmModal();
        });

        this.addEventListenerSafe('confirmNo', 'click', () => this.hideConfirmModal());

        // Configurar fecha de hoy por defecto
        const today = new Date().toISOString().split('T')[0];
        this.setValueSafe('fechaVenta', today);
        
        const filtroFechaInicio = document.getElementById('filtroFechaInicio');
        if (filtroFechaInicio) {
            filtroFechaInicio.value = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];
        }

        this.setValueSafe('filtroFechaFin', today);
    }

    // NUEVA: Función helper para añadir event listeners de forma segura
    addEventListenerSafe(elementId, event, handler) {
        const element = document.getElementById(elementId);
        if (element) {
            element.addEventListener(event, handler);
        }
    }

    // NUEVA: Función helper para establecer valores de forma segura
    setValueSafe(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.value = value;
        }
    }

    showSection(sectionName) {
        console.log(`Navegando a la sección: ${sectionName}`); // Debug log
        
        // Update nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[data-section="${sectionName}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Update sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        const activeSection = document.getElementById(sectionName);
        if (activeSection) {
            activeSection.classList.add('active');
        } else {
            console.error(`Sección no encontrada: ${sectionName}`);
        }

        this.currentSection = sectionName;

        // Update content based on section
        if (sectionName === 'dashboard') {
            this.updateDashboard();
        } else if (sectionName === 'reportes') {
            this.updateReportes();
            // Render historial mensual con delay para asegurar que el canvas esté disponible
            setTimeout(() => {
                this.renderHistorialMensual();
            }, 200);
        } else if (sectionName === 'configuracion') {
            this.updateConfigStats();
        }
    }

    // Dashboard Methods
    updateDashboard() {
        // Corregir cálculo de ventas del mes - Solo septiembre 2025
        const currentMonth = 8; // Septiembre es mes 8 (0-indexado)
        const currentYear = 2025;
        
        const ventasDelMes = this.ventas.filter(venta => {
            const ventaDate = new Date(venta.fecha);
            return ventaDate.getMonth() === currentMonth && ventaDate.getFullYear() === currentYear;
        });

        const totalVentasDelMes = ventasDelMes.reduce((sum, venta) => sum + venta.monto, 0);
        const ventasPendientes = this.ventas.filter(venta => venta.estado === 'En Producción').length;

        this.setTextContentSafe('ventasDelMes', this.formatCurrency(totalVentasDelMes));
        this.setTextContentSafe('totalClientes', this.clientes.length);
        this.setTextContentSafe('ventasPendientes', ventasPendientes);
        this.setTextContentSafe('ventasTotales', this.ventas.length);

        // Add delay for charts to ensure canvas elements are ready
        setTimeout(() => {
            this.renderDashboardCharts();
        }, 100);
        
        this.renderUltimasVentas();
    }

    // NUEVA: Función helper para establecer textContent de forma segura
    setTextContentSafe(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        }
    }

    renderDashboardCharts() {
        this.renderServiciosChart();
        this.renderEstadosChart();
    }

    renderServiciosChart() {
        const canvas = document.getElementById('chartServicios');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const serviciosData = this.servicios.map(servicio => {
            return this.ventas.filter(venta => venta.servicio === servicio).length;
        });

        if (this.chartServicios) {
            this.chartServicios.destroy();
        }

        this.chartServicios = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: this.servicios,
                datasets: [{
                    data: serviciosData,
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    renderEstadosChart() {
        const canvas = document.getElementById('chartEstados');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const estadosData = this.estados.map(estado => {
            return this.ventas.filter(venta => venta.estado === estado).length;
        });

        if (this.chartEstados) {
            this.chartEstados.destroy();
        }

        this.chartEstados = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.estados,
                datasets: [{
                    label: 'Cantidad de Ventas',
                    data: estadosData,
                    backgroundColor: ['#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325'],
                    borderWidth: 1,
                    borderColor: '#333'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }

    renderUltimasVentas() {
        const tbody = document.querySelector('#ultimasVentas tbody');
        if (!tbody) return;

        const ultimasVentas = this.ventas.slice().reverse().slice(0, 5);

        tbody.innerHTML = '';
        ultimasVentas.forEach(venta => {
            const cliente = this.clientes.find(c => c.id === venta.cliente_id);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${cliente ? cliente.nombre : 'Cliente no encontrado'}</td>
                <td>${venta.servicio}</td>
                <td>${this.formatCurrency(venta.monto)}</td>
                <td><span class="status ${this.getStatusClass(venta.estado)}">${venta.estado}</span></td>
                <td>${this.formatDate(venta.fecha)}</td>
            `;
            tbody.appendChild(row);
        });
    }

    // Ventas Methods
    showVentaForm() {
        const form = document.getElementById('formNuevaVenta');
        if (form) {
            form.classList.remove('hidden');
        }
        
        this.editingVenta = null;
        const ventaForm = document.getElementById('ventaForm');
        if (ventaForm) {
            ventaForm.reset();
        }
        
        this.setValueSafe('fechaVenta', new Date().toISOString().split('T')[0]);
        this.toggleClientSections('existente');
        this.populateClientSelect();
    }

    hideVentaForm() {
        const form = document.getElementById('formNuevaVenta');
        if (form) {
            form.classList.add('hidden');
        }
        
        this.editingVenta = null;
        const ventaForm = document.getElementById('ventaForm');
        if (ventaForm) {
            ventaForm.reset();
        }
    }

    toggleClientSections(tipo) {
        const existenteSection = document.getElementById('clienteExistente');
        const nuevoSection = document.getElementById('clienteNuevo');

        if (tipo === 'existente') {
            if (existenteSection) existenteSection.classList.remove('hidden');
            if (nuevoSection) nuevoSection.classList.add('hidden');
            this.clearNewClientForm();
        } else {
            if (existenteSection) existenteSection.classList.add('hidden');
            if (nuevoSection) nuevoSection.classList.remove('hidden');
            this.setValueSafe('selectCliente', '');
        }
    }

    clearNewClientForm() {
        ['nombreCliente', 'contactoCliente', 'telefonoCliente', 'emailCliente', 'direccionCliente'].forEach(id => {
            this.setValueSafe(id, '');
        });
    }

    populateClientSelect() {
        const select = document.getElementById('selectCliente');
        if (!select) return;

        select.innerHTML = '<option value="">Seleccionar cliente...</option>';
        
        this.clientes.forEach(cliente => {
            const option = document.createElement('option');
            option.value = cliente.id;
            option.textContent = `${cliente.nombre} - ${cliente.contacto}`;
            select.appendChild(option);
        });
    }

    saveVenta() {
        const tipoClienteRadio = document.querySelector('input[name="tipoCliente"]:checked');
        if (!tipoClienteRadio) {
            alert('Por favor selecciona el tipo de cliente');
            return;
        }

        const tipoCliente = tipoClienteRadio.value;
        let clienteId;

        // Manejar cliente
        if (tipoCliente === 'existente') {
            const selectCliente = document.getElementById('selectCliente');
            clienteId = selectCliente ? parseInt(selectCliente.value) : null;
            if (!clienteId) {
                alert('Por favor selecciona un cliente existente');
                return;
            }
        } else {
            // Crear nuevo cliente
            const nombreCliente = document.getElementById('nombreCliente');
            const contactoCliente = document.getElementById('contactoCliente');
            const telefonoCliente = document.getElementById('telefonoCliente');
            const emailCliente = document.getElementById('emailCliente');
            const direccionCliente = document.getElementById('direccionCliente');
            const tipoClienteSelect = document.getElementById('tipoClienteSelect');

            if (!nombreCliente || !contactoCliente || !nombreCliente.value || !contactoCliente.value) {
                alert('Por favor completa los campos obligatorios del cliente');
                return;
            }

            const nuevoCliente = {
                id: this.getNextId(this.clientes),
                nombre: nombreCliente.value,
                contacto: contactoCliente.value,
                telefono: telefonoCliente ? telefonoCliente.value : '',
                email: emailCliente ? emailCliente.value : '',
                direccion: direccionCliente ? direccionCliente.value : '',
                tipo: tipoClienteSelect ? tipoClienteSelect.value : 'Persona Física',
                fecha_registro: new Date().toISOString().split('T')[0]
            };

            this.clientes.push(nuevoCliente);
            clienteId = nuevoCliente.id;
        }

        // Obtener datos de la venta
        const fechaVenta = document.getElementById('fechaVenta');
        const servicioVenta = document.getElementById('servicioVenta');
        const descripcionVenta = document.getElementById('descripcionVenta');
        const montoVenta = document.getElementById('montoVenta');
        const estadoVenta = document.getElementById('estadoVenta');
        const fechaEntrega = document.getElementById('fechaEntrega');
        const notasVenta = document.getElementById('notasVenta');

        if (!servicioVenta || !descripcionVenta || !montoVenta || !servicioVenta.value || !descripcionVenta.value || !montoVenta.value) {
            alert('Por favor completa todos los campos obligatorios de la venta');
            return;
        }

        // Crear/actualizar venta
        const ventaData = {
            cliente_id: clienteId,
            fecha: fechaVenta ? fechaVenta.value : new Date().toISOString().split('T')[0],
            servicio: servicioVenta.value,
            descripcion: descripcionVenta.value,
            monto: parseFloat(montoVenta.value),
            estado: estadoVenta ? estadoVenta.value : 'Cotización',
            fecha_entrega: fechaEntrega && fechaEntrega.value ? fechaEntrega.value : null,
            notas: notasVenta ? notasVenta.value : ''
        };

        if (this.editingVenta) {
            // Actualizar venta existente
            const index = this.ventas.findIndex(v => v.id === this.editingVenta);
            if (index !== -1) {
                this.ventas[index] = { ...this.ventas[index], ...ventaData };
            }
        } else {
            // Nueva venta
            const nuevaVenta = {
                id: this.getNextId(this.ventas),
                ...ventaData
            };
            this.ventas.push(nuevaVenta);
        }

        this.hideVentaForm();
        this.renderVentas();
        this.renderClientes();
        this.populateClientSelect();
        this.updateDashboard();
        alert('Venta guardada correctamente');
    }

    renderVentas() {
        const tbody = document.querySelector('#tablaVentas tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.ventas.forEach(venta => {
            const cliente = this.clientes.find(c => c.id === venta.cliente_id);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${venta.id}</td>
                <td>${cliente ? cliente.nombre : 'Cliente no encontrado'}</td>
                <td>${venta.servicio}</td>
                <td>${venta.descripcion}</td>
                <td>${this.formatCurrency(venta.monto)}</td>
                <td><span class="status ${this.getStatusClass(venta.estado)}">${venta.estado}</span></td>
                <td>${this.formatDate(venta.fecha)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn--sm btn--outline" onclick="window.app.editVenta(${venta.id})">Editar</button>
                        <button class="btn btn--sm btn--outline" onclick="window.app.deleteVenta(${venta.id})">Eliminar</button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    searchVentas(query) {
        const tbody = document.querySelector('#tablaVentas tbody');
        if (!tbody) return;

        const rows = tbody.querySelectorAll('tr');

        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const matches = text.includes(query.toLowerCase());
            row.style.display = matches ? '' : 'none';
        });
    }

    editVenta(id) {
        const venta = this.ventas.find(v => v.id === id);
        if (!venta) return;

        this.editingVenta = id;
        this.showVentaForm();

        // Rellenar formulario
        this.setValueSafe('fechaVenta', venta.fecha);
        this.setValueSafe('servicioVenta', venta.servicio);
        this.setValueSafe('selectCliente', venta.cliente_id);
        this.setValueSafe('descripcionVenta', venta.descripcion);
        this.setValueSafe('montoVenta', venta.monto);
        this.setValueSafe('estadoVenta', venta.estado);
        this.setValueSafe('fechaEntrega', venta.fecha_entrega || '');
        this.setValueSafe('notasVenta', venta.notas || '');

        const existenteRadio = document.querySelector('input[name="tipoCliente"][value="existente"]');
        if (existenteRadio) existenteRadio.checked = true;
        
        this.toggleClientSections('existente');
    }

    deleteVenta(id) {
        this.showConfirmModal(
            'Eliminar Venta',
            '¿Estás seguro de que deseas eliminar esta venta?',
            () => {
                this.ventas = this.ventas.filter(v => v.id !== id);
                this.renderVentas();
                this.updateDashboard();
                alert('Venta eliminada correctamente');
            }
        );
    }

    // Clientes Methods - CORREGIDO: Eliminación con ventas asociadas
    showClienteForm(cliente = null) {
        const form = document.getElementById('formNuevoCliente');
        if (form) {
            form.classList.remove('hidden');
        }
        
        const titulo = document.getElementById('tituloFormCliente');
        
        if (cliente) {
            this.editingClient = cliente.id;
            if (titulo) titulo.textContent = 'Editar Cliente';
            
            // Rellenar formulario
            this.setValueSafe('nombreClienteForm', cliente.nombre);
            this.setValueSafe('contactoClienteForm', cliente.contacto);
            this.setValueSafe('telefonoClienteForm', cliente.telefono);
            this.setValueSafe('emailClienteForm', cliente.email);
            this.setValueSafe('direccionClienteForm', cliente.direccion);
            this.setValueSafe('tipoClienteForm', cliente.tipo);
        } else {
            this.editingClient = null;
            if (titulo) titulo.textContent = 'Registrar Nuevo Cliente';
            
            const clienteForm = document.getElementById('clienteForm');
            if (clienteForm) clienteForm.reset();
        }
    }

    hideClienteForm() {
        const form = document.getElementById('formNuevoCliente');
        if (form) {
            form.classList.add('hidden');
        }
        
        this.editingClient = null;
        const clienteForm = document.getElementById('clienteForm');
        if (clienteForm) {
            clienteForm.reset();
        }
    }

    saveCliente() {
        const nombreClienteForm = document.getElementById('nombreClienteForm');
        const contactoClienteForm = document.getElementById('contactoClienteForm');
        const telefonoClienteForm = document.getElementById('telefonoClienteForm');
        const emailClienteForm = document.getElementById('emailClienteForm');
        const direccionClienteForm = document.getElementById('direccionClienteForm');
        const tipoClienteForm = document.getElementById('tipoClienteForm');

        if (!nombreClienteForm || !contactoClienteForm || !nombreClienteForm.value || !contactoClienteForm.value) {
            alert('Por favor completa los campos obligatorios');
            return;
        }

        const clienteData = {
            nombre: nombreClienteForm.value,
            contacto: contactoClienteForm.value,
            telefono: telefonoClienteForm ? telefonoClienteForm.value : '',
            email: emailClienteForm ? emailClienteForm.value : '',
            direccion: direccionClienteForm ? direccionClienteForm.value : '',
            tipo: tipoClienteForm ? tipoClienteForm.value : 'Persona Física'
        };

        if (this.editingClient) {
            // Actualizar cliente existente
            const index = this.clientes.findIndex(c => c.id === this.editingClient);
            if (index !== -1) {
                this.clientes[index] = { ...this.clientes[index], ...clienteData };
            }
        } else {
            // Nuevo cliente
            const nuevoCliente = {
                id: this.getNextId(this.clientes),
                ...clienteData,
                fecha_registro: new Date().toISOString().split('T')[0]
            };
            this.clientes.push(nuevoCliente);
        }

        this.hideClienteForm();
        this.renderClientes();
        this.populateClientSelect();
        this.updateDashboard();
        alert('Cliente guardado correctamente');
    }

    renderClientes() {
        const tbody = document.querySelector('#tablaClientes tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.clientes.forEach(cliente => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${cliente.id}</td>
                <td>${cliente.nombre}</td>
                <td>${cliente.contacto}</td>
                <td>${cliente.telefono}</td>
                <td>${cliente.email}</td>
                <td>${cliente.tipo}</td>
                <td>${this.formatDate(cliente.fecha_registro)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn--sm btn--outline" onclick="window.app.editCliente(${cliente.id})">Editar</button>
                        <button class="btn btn--sm btn--outline btn--delete" onclick="window.app.deleteCliente(${cliente.id})">Eliminar</button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    searchClientes(query) {
        const tbody = document.querySelector('#tablaClientes tbody');
        if (!tbody) return;

        const rows = tbody.querySelectorAll('tr');

        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const matches = text.includes(query.toLowerCase());
            row.style.display = matches ? '' : 'none';
        });
    }

    editCliente(id) {
        const cliente = this.clientes.find(c => c.id === id);
        if (cliente) {
            this.showClienteForm(cliente);
        }
    }

    // CORREGIDO: Eliminación de clientes con confirmación personalizada y eliminación de ventas asociadas
    deleteCliente(id) {
        const cliente = this.clientes.find(c => c.id === id);
        if (!cliente) return;

        const ventasCliente = this.ventas.filter(v => v.cliente_id === id);
        
        let mensaje = `¿Estás seguro de eliminar a ${cliente.nombre}?`;
        if (ventasCliente.length > 0) {
            mensaje += `\n\nEsto también eliminará ${ventasCliente.length} venta(s) asociada(s) a este cliente.`;
        }

        this.showConfirmModal(
            'Eliminar Cliente',
            mensaje,
            () => {
                // Eliminar cliente
                this.clientes = this.clientes.filter(c => c.id !== id);
                
                // Eliminar todas las ventas asociadas
                this.ventas = this.ventas.filter(v => v.cliente_id !== id);
                
                // Actualizar todas las vistas
                this.renderClientes();
                this.renderVentas();
                this.populateClientSelect();
                this.updateDashboard();
                this.updateReportes();
                this.updateConfigStats();
                
                let mensajeExito = `Cliente "${cliente.nombre}" eliminado correctamente`;
                if (ventasCliente.length > 0) {
                    mensajeExito += ` junto con ${ventasCliente.length} venta(s) asociada(s)`;
                }
                alert(mensajeExito);
            }
        );
    }

    // Reportes Methods - CORREGIDO: Historial Mensual
    updateReportes() {
        this.applyReportFilters();
        this.renderTopClientes();
        // El historial mensual se renderiza cuando se muestra la sección
    }

    // FUNCIONALIDAD CORREGIDA: Historial de Ventas Mensuales
    renderHistorialMensual() {
        this.renderTablaHistorialMensual();
        this.renderGraficoHistorialMensual();
    }

    renderTablaHistorialMensual() {
        const tbody = document.querySelector('#tablaHistorialMensual tbody');
        if (!tbody) return;

        const datosMenuales = this.calcularVentasPorMes();
        
        tbody.innerHTML = '';
        datosMenuales.forEach(dato => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${dato.mesAnio}</td>
                <td>${this.formatCurrency(dato.totalVentas)}</td>
                <td>${dato.numeroVentas}</td>
                <td>${this.formatCurrency(dato.promedioPorVenta)}</td>
            `;
            tbody.appendChild(row);
        });
    }

    renderGraficoHistorialMensual() {
        const canvas = document.getElementById('chartHistorialMensual');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const datosMenuales = this.calcularVentasPorMes();

        if (this.chartHistorialMensual) {
            this.chartHistorialMensual.destroy();
        }

        this.chartHistorialMensual = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: datosMenuales.map(d => d.mesAnio),
                datasets: [{
                    label: 'Ventas Mensuales',
                    data: datosMenuales.map(d => d.totalVentas),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'],
                    borderWidth: 1,
                    borderColor: '#333'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Total: ' + new Intl.NumberFormat('es-MX', {
                                    style: 'currency',
                                    currency: 'MXN'
                                }).format(context.parsed.y);
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return new Intl.NumberFormat('es-MX', {
                                    style: 'currency',
                                    currency: 'MXN',
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 0
                                }).format(value);
                            }
                        }
                    },
                    x: {
                        ticks: {
                            maxRotation: 45,
                            minRotation: 45
                        }
                    }
                }
            }
        });
    }

    calcularVentasPorMes() {
        const ventasPorMes = {};
        
        // Agrupar ventas por mes
        this.ventas.forEach(venta => {
            const fecha = new Date(venta.fecha);
            const mesAnio = `${this.getNombreMes(fecha.getMonth())} ${fecha.getFullYear()}`;
            const claveOrden = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`;
            
            if (!ventasPorMes[claveOrden]) {
                ventasPorMes[claveOrden] = {
                    mesAnio,
                    totalVentas: 0,
                    numeroVentas: 0,
                    claveOrden
                };
            }
            
            ventasPorMes[claveOrden].totalVentas += venta.monto;
            ventasPorMes[claveOrden].numeroVentas += 1;
        });
        
        // Convertir a array y calcular promedio
        const resultado = Object.values(ventasPorMes).map(mes => ({
            ...mes,
            promedioPorVenta: mes.numeroVentas > 0 ? mes.totalVentas / mes.numeroVentas : 0
        }));
        
        // Ordenar por fecha
        return resultado.sort((a, b) => a.claveOrden.localeCompare(b.claveOrden));
    }

    getNombreMes(numeroMes) {
        const meses = [
            'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
            'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
        ];
        return meses[numeroMes];
    }

    applyReportFilters() {
        const filtroFechaInicio = document.getElementById('filtroFechaInicio');
        const filtroFechaFin = document.getElementById('filtroFechaFin');
        const filtroServicio = document.getElementById('filtroServicio');

        const fechaInicio = filtroFechaInicio ? filtroFechaInicio.value : '';
        const fechaFin = filtroFechaFin ? filtroFechaFin.value : '';
        const servicio = filtroServicio ? filtroServicio.value : '';

        let ventasFiltradas = this.ventas;

        if (fechaInicio) {
            ventasFiltradas = ventasFiltradas.filter(venta => venta.fecha >= fechaInicio);
        }
        if (fechaFin) {
            ventasFiltradas = ventasFiltradas.filter(venta => venta.fecha <= fechaFin);
        }
        if (servicio) {
            ventasFiltradas = ventasFiltradas.filter(venta => venta.servicio === servicio);
        }

        this.renderReportesTable(ventasFiltradas);
        this.updateFinancialSummary(ventasFiltradas);
    }

    clearReportFilters() {
        this.setValueSafe('filtroFechaInicio', '');
        this.setValueSafe('filtroFechaFin', '');
        this.setValueSafe('filtroServicio', '');
        this.applyReportFilters();
    }

    renderReportesTable(ventas) {
        const tbody = document.querySelector('#tablaReportes tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        ventas.forEach(venta => {
            const cliente = this.clientes.find(c => c.id === venta.cliente_id);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${cliente ? cliente.nombre : 'Cliente no encontrado'}</td>
                <td>${venta.servicio}</td>
                <td>${venta.descripcion}</td>
                <td>${this.formatCurrency(venta.monto)}</td>
                <td><span class="status ${this.getStatusClass(venta.estado)}">${venta.estado}</span></td>
                <td>${this.formatDate(venta.fecha)}</td>
                <td>${venta.fecha_entrega ? this.formatDate(venta.fecha_entrega) : '-'}</td>
            `;
            tbody.appendChild(row);
        });
    }

    updateFinancialSummary(ventas) {
        const ingresosTotales = ventas.reduce((sum, venta) => sum + venta.monto, 0);
        const ventasConfirmadas = ventas.filter(venta => 
            ['Confirmado', 'En Producción', 'Entregado'].includes(venta.estado)
        ).length;
        const ticketPromedio = ventas.length > 0 ? ingresosTotales / ventas.length : 0;

        this.setTextContentSafe('ingresosTotales', this.formatCurrency(ingresosTotales));
        this.setTextContentSafe('ventasConfirmadas', ventasConfirmadas);
        this.setTextContentSafe('ticketPromedio', this.formatCurrency(ticketPromedio));
    }

    renderTopClientes() {
        const clienteStats = this.clientes.map(cliente => {
            const ventasCliente = this.ventas.filter(v => v.cliente_id === cliente.id);
            const totalVentas = ventasCliente.length;
            const montoTotal = ventasCliente.reduce((sum, venta) => sum + venta.monto, 0);
            const ultimaVenta = ventasCliente.length > 0 ? 
                Math.max(...ventasCliente.map(v => new Date(v.fecha).getTime())) : null;

            return {
                cliente: cliente.nombre,
                totalVentas,
                montoTotal,
                ultimaVenta: ultimaVenta ? new Date(ultimaVenta).toISOString().split('T')[0] : '-'
            };
        }).sort((a, b) => b.totalVentas - a.totalVentas);

        const tbody = document.querySelector('#topClientes tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        clienteStats.slice(0, 10).forEach(stat => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${stat.cliente}</td>
                <td>${stat.totalVentas}</td>
                <td>${this.formatCurrency(stat.montoTotal)}</td>
                <td>${stat.ultimaVenta !== '-' ? this.formatDate(stat.ultimaVenta) : '-'}</td>
            `;
            tbody.appendChild(row);
        });
    }

    // Configuration Methods
    updateConfigStats() {
        const totalIngresos = this.ventas.reduce((sum, venta) => sum + venta.monto, 0);
        const fechaUltimaVenta = this.ventas.length > 0 ? 
            Math.max(...this.ventas.map(v => new Date(v.fecha).getTime())) : null;

        this.setTextContentSafe('totalClientesConfig', this.clientes.length);
        this.setTextContentSafe('totalVentasConfig', this.ventas.length);
        this.setTextContentSafe('ingresosTotalesConfig', this.formatCurrency(totalIngresos));
        this.setTextContentSafe('fechaUltimaVenta', 
            fechaUltimaVenta ? this.formatDate(new Date(fechaUltimaVenta).toISOString().split('T')[0]) : '-');
    }

    // Modal Methods - CORREGIDO
    showConfirmModal(title, message, action) {
        const modal = document.getElementById('confirmModal');
        const titleEl = document.getElementById('confirmTitle');
        const messageEl = document.getElementById('confirmMessage');
        
        if (titleEl) titleEl.textContent = title;
        if (messageEl) messageEl.textContent = message;
        if (modal) modal.classList.remove('hidden');
        
        this.confirmAction = action;
    }

    hideConfirmModal() {
        const modal = document.getElementById('confirmModal');
        if (modal) modal.classList.add('hidden');
        this.confirmAction = null;
    }

    // Utility Methods
    getNextId(array) {
        return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN'
        }).format(amount);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-MX', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    getStatusClass(estado) {
        const statusMap = {
            'Cotización': 'status--warning',
            'Confirmado': 'status--info',
            'En Producción': 'status--warning',
            'Entregado': 'status--success',
            'Cancelado': 'status--error'
        };
        return statusMap[estado] || 'status--info';
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new CRMApp();
});