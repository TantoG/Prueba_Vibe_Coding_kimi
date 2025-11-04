// Motor de gráficos interactivos para ecuación de la recta

// Variables globales
let currentGraph = null;
let currentPoints = { A: { x: -2, y: 3 }, B: { x: 4, y: -1 } };
let interactionMode = 'points';
let zoomLevel = 1;
let centerPoint = { x: 0, y: 0 };

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    initializeGraph();
    initializeControls();
    updateFromPoints();
});

// Inicializar el gráfico principal
function initializeGraph() {
    const layout = {
        title: {
            text: 'Arrastra los puntos rojos para cambiar la recta',
            font: { size: 14, color: '#374151' }
        },
        xaxis: {
            title: 'Eje X',
            range: [-10, 10],
            gridcolor: '#e5e7eb',
            zerolinecolor: '#6b7280',
            zerolinewidth: 2,
            scaleanchor: 'y',
            scaleratio: 1
        },
        yaxis: {
            title: 'Eje Y',
            range: [-10, 10],
            gridcolor: '#e5e7eb',
            zerolinecolor: '#6b7280',
            zerolinewidth: 2,
            scaleanchor: 'x',
            scaleratio: 1
        },
        plot_bgcolor: 'white',
        paper_bgcolor: 'white',
        margin: { t: 50, r: 50, b: 50, l: 50 },
        showlegend: false,
        dragmode: 'pan'
    };
    
    const config = {
        displayModeBar: false,
        responsive: true,
        editable: false
    };
    
    // Crear gráfico inicial
    Plotly.newPlot('main-graph', generateTraces(), layout, config);
    currentGraph = document.getElementById('main-graph');
    
    // Agregar event listener para arrastrar puntos
    currentGraph.on('plotly_click', handlePointClick);
    currentGraph.on('plotly_hover', handlePointHover);
    currentGraph.on('plotly_unhover', handlePointUnhover);
}

// Generar todas las trazas para el gráfico
function generateTraces() {
    const traces = [];
    
    // Calcular la ecuación de la recta
    const slope = calculateSlope(currentPoints.A.x, currentPoints.A.y, currentPoints.B.x, currentPoints.B.y);
    const intercept = calculateIntercept(slope, currentPoints.A.x, currentPoints.A.y);
    
    // Generar puntos para la recta
    const linePoints = generateLinePoints(slope, intercept);
    
    // Trazas de la recta
    traces.push({
        x: linePoints.x,
        y: linePoints.y,
        type: 'scatter',
        mode: 'lines',
        line: {
            color: '#2563EB',
            width: 3
        },
        name: 'Recta',
        hovertemplate: 'y = ' + formatEquation(slope, intercept) + '<extra></extra>'
    });
    
    // Puntos arrastrables
    traces.push({
        x: [currentPoints.A.x, currentPoints.B.x],
        y: [currentPoints.A.y, currentPoints.B.y],
        type: 'scatter',
        mode: 'markers',
        marker: {
            color: ['#DC2626', '#DC2626'],
            size: 12,
            symbol: 'circle',
            line: {
                color: 'white',
                width: 2
            }
        },
        name: 'Puntos',
        text: ['Punto A', 'Punto B'],
        textposition: 'top center',
        hovertemplate: '(%{x}, %{y})<extra></extra>',
        customdata: ['A', 'B']
    });
    
    // Líneas de construcción (opcional)
    if (document.getElementById('show-construction')?.checked) {
        traces.push({
            x: [currentPoints.A.x, currentPoints.B.x, currentPoints.B.x],
            y: [currentPoints.A.y, currentPoints.A.y, currentPoints.B.y],
            type: 'scatter',
            mode: 'lines',
            line: {
                color: '#9CA3AF',
                width: 1,
                dash: 'dash'
            },
            name: 'Construcción',
            showlegend: false
        });
    }
    
    return traces;
}

// Generar puntos para la recta
function generateLinePoints(slope, intercept) {
    const x = [];
    const y = [];
    
    // Determinar el rango visible basado en el zoom
    const range = 10 / zoomLevel;
    const step = 0.1;
    
    for (let xi = centerPoint.x - range; xi <= centerPoint.x + range; xi += step) {
        x.push(xi);
        y.push(slope * xi + intercept);
    }
    
    return { x, y };
}

// Inicializar controles
function initializeControls() {
    // Modo de interacción
    const modeRadios = document.querySelectorAll('input[name="interaction-mode"]');
    modeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            interactionMode = this.value;
            toggleSliderControls();
        });
    });
    
    // Controles de puntos
    const pointInputs = ['point-ax', 'point-ay', 'point-bx', 'point-by'];
    pointInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('change', updateFromPoints);
        }
    });
    
    // Controles deslizantes
    const slopeControl = document.getElementById('slope-control');
    const interceptControl = document.getElementById('intercept-control');
    
    if (slopeControl) {
        slopeControl.addEventListener('input', function() {
            const slope = parseFloat(this.value);
            document.getElementById('manual-slope').textContent = slope.toFixed(1);
            updateFromSliders(slope, null);
        });
    }
    
    if (interceptControl) {
        interceptControl.addEventListener('input', function() {
            const intercept = parseFloat(this.value);
            document.getElementById('manual-intercept').textContent = intercept.toFixed(1);
            updateFromSliders(null, intercept);
        });
    }
}

// Alternar controles deslizantes
function toggleSliderControls() {
    const sliderControls = document.getElementById('slider-controls');
    if (sliderControls) {
        if (interactionMode === 'sliders') {
            sliderControls.classList.remove('hidden');
        } else {
            sliderControls.classList.add('hidden');
        }
    }
}

// Actualizar desde coordenadas de puntos
function updateFromPoints() {
    const ax = parseFloat(document.getElementById('point-ax')?.value || currentPoints.A.x);
    const ay = parseFloat(document.getElementById('point-ay')?.value || currentPoints.A.y);
    const bx = parseFloat(document.getElementById('point-bx')?.value || currentPoints.B.x);
    const by = parseFloat(document.getElementById('point-by')?.value || currentPoints.B.y);
    
    currentPoints.A = { x: ax, y: ay };
    currentPoints.B = { x: bx, y: by };
    
    // Calcular nueva ecuación
    const slope = calculateSlope(ax, ay, bx, by);
    const intercept = calculateIntercept(slope, ax, ay);
    
    updateDisplays(slope, intercept);
    updateGraph();
}

// Actualizar desde controles deslizantes
function updateFromSliders(slope, intercept) {
    if (slope !== null) {
        // Mantener el punto A fijo, ajustar el punto B
        const newBx = currentPoints.A.x + 2; // Distancia arbitraria
        const newBy = slope * newBx + intercept;
        currentPoints.B = { x: newBx, y: newBy };
    }
    
    if (intercept !== null) {
        // Ajustar ambos puntos para mantener la pendiente
        const currentSlope = calculateSlope(currentPoints.A.x, currentPoints.A.y, currentPoints.B.x, currentPoints.B.y);
        const newAy = currentPoints.A.x * currentSlope + intercept;
        const newBy = currentPoints.B.x * currentSlope + intercept;
        currentPoints.A.y = newAy;
        currentPoints.B.y = newBy;
    }
    
    updateFromPoints();
}

// Actualizar displays de información
function updateDisplays(slope, intercept) {
    document.getElementById('calculated-slope').textContent = slope.toFixed(2);
    document.getElementById('calculated-intercept').textContent = intercept.toFixed(2);
    
    const angle = Math.atan(slope) * 180 / Math.PI;
    document.getElementById('calculated-angle').textContent = angle.toFixed(1) + '°';
    
    // Actualizar controles deslizantes si están visibles
    if (interactionMode === 'sliders') {
        document.getElementById('slope-control').value = slope;
        document.getElementById('intercept-control').value = intercept;
        document.getElementById('manual-slope').textContent = slope.toFixed(1);
        document.getElementById('manual-intercept').textContent = intercept.toFixed(1);
    }
}

// Actualizar gráfico
function updateGraph() {
    if (!currentGraph) return;
    
    try {
        const newTraces = generateTraces();
        Plotly.react('main-graph', newTraces, currentGraph.layout);
    } catch (error) {
        console.error('Error al actualizar gráfico:', error);
    }
}

// Manejar clic en puntos
function handlePointClick(eventData) {
    if (interactionMode !== 'points') return;
    
    const pointIndex = eventData.points[0]?.pointIndex;
    if (pointIndex !== undefined && pointIndex < 2) {
        // Activar modo de edición para este punto
        showPointEditor(pointIndex);
    }
}

// Manejar hover en puntos
function handlePointHover(eventData) {
    const point = eventData.points[0];
    if (point && point.customdata) {
        // Resaltar punto
        point.marker.line.color = '#2563EB';
        point.marker.line.width = 3;
    }
}

// Manejar fin de hover
function handlePointUnhover(eventData) {
    // Restaurar apariencia normal
    updateGraph();
}

// Mostrar editor de punto (simplificado)
function showPointEditor(pointIndex) {
    const pointNames = ['A', 'B'];
    const pointName = pointNames[pointIndex];
    const point = pointIndex === 0 ? currentPoints.A : currentPoints.B;
    
    const newX = prompt(`Nueva coordenada X para punto ${pointName}:`, point.x);
    const newY = prompt(`Nueva coordenada Y para punto ${pointName}:`, point.y);
    
    if (newX !== null && newY !== null) {
        const x = parseFloat(newX);
        const y = parseFloat(newY);
        
        if (!isNaN(x) && !isNaN(y)) {
            if (pointIndex === 0) {
                currentPoints.A = { x, y };
                document.getElementById('point-ax').value = x;
                document.getElementById('point-ay').value = y;
            } else {
                currentPoints.B = { x, y };
                document.getElementById('point-bx').value = x;
                document.getElementById('point-by').value = y;
            }
            
            updateFromPoints();
        }
    }
}

// Funciones de utilidad matemática
function calculateSlope(x1, y1, x2, y2) {
    if (Math.abs(x2 - x1) < 0.0001) return Infinity; // Recta vertical
    return (y2 - y1) / (x2 - x1);
}

function calculateIntercept(slope, x1, y1) {
    if (slope === Infinity) return x1; // Recta vertical
    return y1 - slope * x1;
}

function formatEquation(slope, intercept) {
    if (slope === Infinity) return `x = ${intercept.toFixed(1)}`;
    
    let slopeTerm = '';
    if (Math.abs(slope) === 1) {
        slopeTerm = slope > 0 ? 'x' : '-x';
    } else {
        slopeTerm = `${slope.toFixed(1)}x`;
    }
    
    let interceptTerm = '';
    if (Math.abs(intercept) > 0.0001) {
        interceptTerm = intercept > 0 ? ` + ${intercept.toFixed(1)}` : ` - ${Math.abs(intercept).toFixed(1)}`;
    }
    
    return `y = ${slopeTerm}${interceptTerm}`;
}

// Funciones de control
function resetGraph() {
    currentPoints = { A: { x: -2, y: 3 }, B: { x: 4, y: -1 } };
    zoomLevel = 1;
    centerPoint = { x: 0, y: 0 };
    
    // Resetear controles
    document.getElementById('point-ax').value = -2;
    document.getElementById('point-ay').value = 3;
    document.getElementById('point-bx').value = 4;
    document.getElementById('point-by').value = -1;
    
    updateFromPoints();
    
    // Resetear zoom
    const update = {
        'xaxis.range': [-10, 10],
        'yaxis.range': [-10, 10]
    };
    Plotly.relayout('main-graph', update);
    
    showFeedback('Gráfico reseteado', 'info');
}

function generateRandomLine() {
    const ax = (Math.random() * 10 - 5).toFixed(1);
    const ay = (Math.random() * 10 - 5).toFixed(1);
    const bx = (Math.random() * 10 - 5).toFixed(1);
    const by = (Math.random() * 10 - 5).toFixed(1);
    
    currentPoints.A = { x: parseFloat(ax), y: parseFloat(ay) };
    currentPoints.B = { x: parseFloat(bx), y: parseFloat(by) };
    
    document.getElementById('point-ax').value = ax;
    document.getElementById('point-ay').value = ay;
    document.getElementById('point-bx').value = bx;
    document.getElementById('point-by').value = by;
    
    updateFromPoints();
    showFeedback('Recta aleatoria generada', 'success');
}

function loadExample(slope, intercept) {
    // Crear puntos basados en pendiente y ordenada
    const ax = -2;
    const ay = slope * ax + intercept;
    const bx = 4;
    const by = slope * bx + intercept;
    
    currentPoints.A = { x: ax, y: ay };
    currentPoints.B = { x: bx, y: by };
    
    document.getElementById('point-ax').value = ax.toFixed(1);
    document.getElementById('point-ay').value = ay.toFixed(1);
    document.getElementById('point-bx').value = bx.toFixed(1);
    document.getElementById('point-by').value = by.toFixed(1);
    
    updateFromPoints();
    showFeedback('Ejemplo cargado', 'success');
}

// Funciones de zoom
function zoomIn() {
    zoomLevel *= 1.5;
    applyZoom();
}

function zoomOut() {
    zoomLevel /= 1.5;
    applyZoom();
}

function resetZoom() {
    zoomLevel = 1;
    centerPoint = { x: 0, y: 0 };
    
    const update = {
        'xaxis.range': [-10, 10],
        'yaxis.range': [-10, 10]
    };
    Plotly.relayout('main-graph', update);
    
    showFeedback('Zoom reseteado', 'info');
}

function applyZoom() {
    const range = 10 / zoomLevel;
    const update = {
        'xaxis.range': [centerPoint.x - range, centerPoint.x + range],
        'yaxis.range': [centerPoint.y - range, centerPoint.y + range]
    };
    Plotly.relayout('main-graph', update);
}

// Funciones de ejemplos avanzados
function showParallelLines() {
    const slope = 1.5;
    const intercept1 = 2;
    const intercept2 = -3;
    
    // Crear dos rectas paralelas
    const x = [];
    const y1 = [];
    const y2 = [];
    
    for (let i = -10; i <= 10; i += 0.1) {
        x.push(i);
        y1.push(slope * i + intercept1);
        y2.push(slope * i + intercept2);
    }
    
    const trace1 = {
        x: x,
        y: y1,
        type: 'scatter',
        mode: 'lines',
        line: { color: '#2563EB', width: 3 },
        name: 'Recta 1'
    };
    
    const trace2 = {
        x: x,
        y: y2,
        type: 'scatter',
        mode: 'lines',
        line: { color: '#059669', width: 3 },
        name: 'Recta 2'
    };
    
    Plotly.newPlot('main-graph', [trace1, trace2], currentGraph.layout);
    showFeedback('Rectas paralelas: misma pendiente, diferente ordenada', 'info');
}

function showPerpendicularLines() {
    const slope1 = 2;
    const slope2 = -0.5; // Recíproco y opuesto
    const intercept1 = 1;
    const intercept2 = 3;
    
    const x = [];
    const y1 = [];
    const y2 = [];
    
    for (let i = -10; i <= 10; i += 0.1) {
        x.push(i);
        y1.push(slope1 * i + intercept1);
        y2.push(slope2 * i + intercept2);
    }
    
    const trace1 = {
        x: x,
        y: y1,
        type: 'scatter',
        mode: 'lines',
        line: { color: '#2563EB', width: 3 },
        name: 'Recta 1'
    };
    
    const trace2 = {
        x: x,
        y: y2,
        type: 'scatter',
        mode: 'lines',
        line: { color: '#DC2626', width: 3 },
        name: 'Recta 2'
    };
    
    // Marcar intersección
    const intersection = findIntersection(slope1, intercept1, slope2, intercept2);
    if (intersection) {
        const intersectionTrace = {
            x: [intersection.x],
            y: [intersection.y],
            type: 'scatter',
            mode: 'markers',
            marker: { color: '#7C3AED', size: 10 },
            name: 'Intersección'
        };
        Plotly.newPlot('main-graph', [trace1, trace2, intersectionTrace], currentGraph.layout);
    } else {
        Plotly.newPlot('main-graph', [trace1, trace2], currentGraph.layout);
    }
    
    showFeedback('Rectas perpendiculares: pendientes recíprocas y opuestas', 'info');
}

function showIntersection() {
    // Usar la recta actual y crear una segunda recta
    const slope1 = calculateSlope(currentPoints.A.x, currentPoints.A.y, currentPoints.B.x, currentPoints.B.y);
    const intercept1 = calculateIntercept(slope1, currentPoints.A.x, currentPoints.A.y);
    
    const slope2 = -slope1; // Recta perpendicular
    const intercept2 = 2;
    
    const intersection = findIntersection(slope1, intercept1, slope2, intercept2);
    
    if (intersection) {
        showFeedback(`Intersección en: (${intersection.x.toFixed(2)}, ${intersection.y.toFixed(2)})`, 'success');
    } else {
        showFeedback('Las rectas son paralelas o coincidentes', 'warning');
    }
}

function findIntersection(m1, b1, m2, b2) {
    if (Math.abs(m1 - m2) < 0.0001) return null; // Paralelas
    
    const x = (b2 - b1) / (m1 - m2);
    const y = m1 * x + b1;
    
    return { x, y };
}

// Funciones de exportación y compartir
function exportCurrentGraph() {
    if (!currentGraph) return;
    
    const slope = calculateSlope(currentPoints.A.x, currentPoints.A.y, currentPoints.B.x, currentPoints.B.y);
    const intercept = calculateIntercept(slope, currentPoints.A.x, currentPoints.A.y);
    
    Plotly.downloadImage('main-graph', {
        format: 'png',
        width: 1000,
        height: 700,
        filename: `recta_y=${slope.toFixed(1)}x${intercept >= 0 ? '+' : ''}${intercept.toFixed(1)}`
    });
    
    showFeedback('Gráfico exportado correctamente', 'success');
}

function shareGraph() {
    const slope = calculateSlope(currentPoints.A.x, currentPoints.A.y, currentPoints.B.x, currentPoints.B.y);
    const intercept = calculateIntercept(slope, currentPoints.A.x, currentPoints.A.y);
    
    const shareText = `¡Mira esta recta! Ecuación: y = ${slope.toFixed(1)}x ${intercept >= 0 ? '+' : ''} ${intercept.toFixed(1)} | Puntos: A(${currentPoints.A.x}, ${currentPoints.A.y}) B(${currentPoints.B.x}, ${currentPoints.B.y})`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Ecuación de la Recta',
            text: shareText,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            showFeedback('Información copiada al portapapeles', 'success');
        });
    }
}

// Función de retroalimentación visual
function showFeedback(message, type = 'info') {
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = `fixed top-20 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-black' :
        'bg-blue-500 text-white'
    }`;
    feedbackDiv.textContent = message;
    
    document.body.appendChild(feedbackDiv);
    
    feedbackDiv.style.transform = 'translateX(100%)';
    feedbackDiv.style.transition = 'transform 0.3s ease';
    setTimeout(() => {
        feedbackDiv.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        feedbackDiv.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(feedbackDiv);
        }, 300);
    }, 3000);
}

// Manejar cambios de tamaño de ventana
window.addEventListener('resize', function() {
    if (currentGraph) {
        setTimeout(() => {
            Plotly.Plots.resize('main-graph');
        }, 100);
    }
});