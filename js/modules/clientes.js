// js/modules/clientes.js

const clientesData = [
    { id: 'AC-001', nombre: 'Juan Pérez', email: 'jperez@atlanticcity.com.pe', segmento: 'VIP Gold', ultima: '2026-04-01', estado: 'Activo' },
    { id: 'AC-002', nombre: 'María García', email: 'mgarcia@atlanticcity.com.pe', segmento: 'Frecuente Silver', ultima: '2026-03-28', estado: 'Suspendido' },
    { id: 'AC-003', nombre: 'Carlos Ruiz', email: 'cruiz@atlanticcity.com.pe', segmento: 'Nuevo', ultima: '2026-04-02', estado: 'Activo' },
    { id: 'AC-004', nombre: 'Ana López', email: 'alopez@atlanticcity.com.pe', segmento: 'VIP Gold', ultima: '2026-03-15', estado: 'Inactivo' }
];

function cargarTabla() {
    const tbody = document.getElementById('tablaClientes');
    tbody.innerHTML = '';

    clientesData.forEach(cli => {
        // Lógica de colores para Segmentos
        let badgeClass = 'bg-info';
        if (cli.segmento === 'VIP Gold') badgeClass = 'bg-warning text-dark';
        if (cli.segmento === 'Frecuente Silver') badgeClass = 'bg-secondary';

        // Lógica de colores para Estado
        let statusClass = cli.estado === 'Activo' ? 'text-success' : (cli.estado === 'Suspendido' ? 'text-danger' : 'text-muted');

        tbody.innerHTML += `
            <tr>
                <td><small class="text-secondary">${cli.id}</small></td>
                <td><strong>${cli.nombre}</strong></td>
                <td>${cli.email}</td>
                <td><span class="badge ${badgeClass}">${cli.segmento}</span></td>
                <td>${cli.ultima}</td>
                <td class="${statusClass}"><i class="bi bi-circle-fill small me-1"></i> ${cli.estado}</td>
                <td class="text-center">
                    <div class="btn-group">
                        <button class="btn btn-sm btn-outline-light" title="Ver Perfil P-06"><i class="bi bi-eye"></i></button>
                        <button class="btn btn-sm btn-outline-light" title="Editar P-07"><i class="bi bi-pencil"></i></button>
                        <button class="btn btn-sm btn-outline-danger" title="Suspender P-08"><i class="bi bi-slash-circle"></i></button>
                    </div>
                </td>
            </tr>
        `;
    });
}

document.addEventListener('DOMContentLoaded', cargarTabla);