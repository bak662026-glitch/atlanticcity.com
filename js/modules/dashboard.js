// js/dashboard.js

// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function () {

    // Configuración Global de Chart.js para modo oscuro
    Chart.defaults.color = '#A0A0A0'; // Color de texto
    Chart.defaults.borderColor = '#2D2D2D'; // Color de líneas de cuadrícula

    // --- 1. GRÁFICO DE LÍNEAS: EVOLUCIÓN DE SESIONES (Últimos 7 días) ---
    const ctxSesiones = document.getElementById('chartSesiones').getContext('2d');
    new Chart(ctxSesiones, {
        type: 'line',
        data: {
            labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
            datasets: [{
                label: 'Sesiones Totales',
                data: [2800, 3100, 2950, 3421, 4100, 5200, 4800], // Datos simulados
                borderColor: '#C5A059', // Dorado Atlantic City
                backgroundColor: 'rgba(197, 160, 89, 0.1)', // Relleno dorado suave
                borderWidth: 3,
                tension: 0.3, // Suaviza la línea
                fill: true,
                pointBackgroundColor: '#FFF',
                pointBorderColor: '#C5A059',
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false // Ocultamos la leyenda para simplificar
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: 'Número de Sesiones'
                    }
                }
            }
        }
    });

    // --- 2. GRÁFICO DE TORTA: DISTRIBUCIÓN POR SEGMENTOS (RF10) ---
    const ctxSegmentos = document.getElementById('chartSegmentos').getContext('2d');
    new Chart(ctxSegmentos, {
        type: 'doughnut', // 'doughnut' es más moderno que 'pie'
        data: {
            labels: ['VIP Gold', 'Frecuente Silver', 'Nuevo', 'Inactivo'],
            datasets: [{
                data: [150, 400, 500, 200], // Datos simulados que suman 1250
                backgroundColor: [
                    '#C5A059', // VIP Gold
                    '#A0A0A0', // Silver (Gris)
                    '#17a2b8', // Nuevo (Info)
                    '#dc3545'  // Inactivo (Danger)
                ],
                borderColor: '#1E1E1E', // Borde oscuro entre secciones
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom', // Leyenda abajo
                    labels: {
                        padding: 15,
                        boxWidth: 12
                    }
                }
            },
            cutout: '70%' // Hace el agujero central más grande
        }
    });
});