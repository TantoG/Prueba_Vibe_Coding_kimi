// Funciones principales para la calculadora interactiva de ecuación de la recta

// Variables globales
let currentSlope = 1;
let currentIntercept = 0;
let graphInitialized = false;

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    initializeSliders();
    initializeGraph();
    updateEquation();
});

// Función para desplazamiento suave a la calculadora
function scrollToCalculator() {
    const calculatorSection = document.querySelector('.py-16.bg-gray-50');
    calculatorSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Inicializar los controles deslizantes
function initializeSliders() {
    const slopeSlider = document.getElementById('slope-slider');
    const interceptSlider = document.getElementById('intercept-slider');
    
    if (slopeSlider && interceptSlider) {
        // Event listener para el slider de pendiente
        slopeSlider.addEventListener('input', function() {
            currentSlope = parseFloat(this.value);
            document.getElementById('slope-value').textContent = currentSlope.toFixed(1);
            updateEquation();
            updateGraph();
        });
        
        // Event listener para el slider de ordenada
        interceptSlider.addEventListener('input', function() {
            currentIntercept = parseFloat(this.value);
            document.getElementById('intercept-value').textContent = currentIntercept.toFixed(1);
            updateEquation();
            updateGraph();
        });
    }
}

// Actualizar la ecuación mostrada
function updateEquation() {
    const equationElement = document.getElementById('current-equation');
    const slopeDisplay = document.getElementById('slope-value');
    const interceptDisplay = document.getElementById('intercept-value');
    const angleDisplay = document.getElementById('angle-display');
    const yInterceptDisplay = document.getElementById('y-intercept-display');
    
    if (equationElement) {
        // Formatear la ecuación y = mx + b
        let slopeTerm = currentSlope === 1 ? '' : currentSlope === -1 ? '-' : currentSlope.toFixed(1);
        let interceptTerm = currentIntercept >= 0 ? ` + ${currentIntercept.toFixed(1)}` : ` - ${Math.abs(currentIntercept).toFixed(1)}`;
        
        // Manejar casos especiales
        if (currentSlope === 0) {
            equationElement.textContent = `y = ${currentIntercept.toFixed(1)}`;
        } else if (currentIntercept === 0) {
            equationElement.textContent = `y = ${slopeTerm}x`;
        } else {
            equationElement.textContent = `y = ${slopeTerm}x${interceptTerm}`;
        }
        
        // Actualizar displays adicionales
        if (slopeDisplay) slopeDisplay.textContent = currentSlope.toFixed(1);
        if (interceptDisplay) interceptDisplay.textContent = currentIntercept.toFixed(1);
        
        // Calcular y mostrar el ángulo
        const angle = Math.atan(currentSlope) * 180 / Math.PI;
        if (angleDisplay) angleDisplay.textContent = `${angle.toFixed(1)}°`;
        
        // Mostrar intersección con el eje Y
        if (yInterceptDisplay) yInterceptDisplay.textContent = `(0, ${currentIntercept.toFixed(1)})`;
    }
}

// Inicializar el gráfico
function initializeGraph() {
    const graphContainer = document.getElementById('graph-container');
    if (!graphContainer || graphInitialized) return;
    
    // Configuración del gráfico
    const layout = {
        title: {
            text: 'Gráfico de la Recta',
            font: { size: 16, color: '#374151' }
        },
        xaxis: {
            title: 'Eje X',
            range: [-10, 10],
            gridcolor: '#e5e7eb',
            zerolinecolor: '#6b7280',
            zerolinewidth: 2
        },
        yaxis: {
            title: 'Eje Y',
            range: [-10, 10],
            gridcolor: '#e5e7eb',
            zerolinecolor: '#6b7280',
            zerolinewidth: 2
        },
        plot_bgcolor: 'white',
        paper_bgcolor: 'white',
        margin: { t: 50, r: 50, b: 50, l: 50 },
        showlegend: false
    };
    
    const config = {
        displayModeBar: false,
        responsive: true
    };
    
    // Crear el gráfico inicial
    Plotly.newPlot('graph-container', generateTrace(), layout, config);
    graphInitialized = true;
}

// Generar los datos para el gráfico
function generateTrace() {
    const x = [];
    const y = [];
    
    // Generar puntos para la recta
    for (let i = -10; i <= 10; i += 0.1) {
        x.push(i);
        y.push(currentSlope * i + currentIntercept);
    }
    
    // Crear traza principal
    const lineTrace = {
        x: x,
        y: y,
        type: 'scatter',
        mode: 'lines',
        line: {
            color: '#2563EB',
            width: 3
        },
        name: 'Recta'
    };
    
    // Marcar la intersección con el eje Y
    const interceptTrace = {
        x: [0],
        y: [currentIntercept],
        type: 'scatter',
        mode: 'markers',
        marker: {
            color: '#059669',
            size: 10,
            symbol: 'circle'
        },
        name: 'Intersección Y'
    };
    
    return [lineTrace, interceptTrace];
}

// Actualizar el gráfico
function updateGraph() {
    if (!graphInitialized) return;
    
    try {
        Plotly.redraw('graph-container');
        
        // Actualizar los datos del gráfico
        const newTrace = generateTrace();
        Plotly.react('graph-container', newTrace, {
            title: {
                text: `y = ${currentSlope === 1 ? '' : currentSlope === -1 ? '-' : currentSlope.toFixed(1)}x${currentIntercept >= 0 ? ' + ' : ' - '}${Math.abs(currentIntercept).toFixed(1)}`,
                font: { size: 16, color: '#374151' }
            },
            xaxis: {
                title: 'Eje X',
                range: [-10, 10],
                gridcolor: '#e5e7eb',
                zerolinecolor: '#6b7280',
                zerolinewidth: 2
            },
            yaxis: {
                title: 'Eje Y',
                range: [-10, 10],
                gridcolor: '#e5e7eb',
                zerolinecolor: '#6b7280',
                zerolinewidth: 2
            },
            plot_bgcolor: 'white',
            paper_bgcolor: 'white',
            margin: { t: 50, r: 50, b: 50, l: 50 },
            showlegend: false
        });
    } catch (error) {
        console.error('Error al actualizar el gráfico:', error);
    }
}

// Funciones auxiliares para cálculos matemáticos

// Calcular la distancia entre dos puntos
function calculateDistance(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

// Calcular la pendiente dados dos puntos
function calculateSlope(x1, y1, x2, y2) {
    if (x2 - x1 === 0) return Infinity; // Recta vertical
    return (y2 - y1) / (x2 - x1);
}

// Convertir de forma pendiente-ordenada a forma general
function slopeInterceptToGeneral(m, b) {
    // y = mx + b → mx - y + b = 0
    return {
        A: m,
        B: -1,
        C: b
    };
}

// Convertir de forma general a pendiente-ordenada
function generalToSlopeIntercept(A, B, C) {
    if (B === 0) return null; // Recta vertical
    return {
        m: -A / B,
        b: -C / B
    };
}

// Encontrar la intersección de dos rectas
function findIntersection(m1, b1, m2, b2) {
    if (Math.abs(m1 - m2) < 0.0001) return null; // Rectas paralelas
    
    const x = (b2 - b1) / (m1 - m2);
    const y = m1 * x + b1;
    
    return { x, y };
}

// Funciones para animaciones y efectos visuales

// Animar la transición de la recta
function animateLineTransition(newSlope, newIntercept, duration = 1000) {
    const startSlope = currentSlope;
    const startIntercept = currentIntercept;
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Función de easing suave
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        currentSlope = startSlope + (newSlope - startSlope) * easeProgress;
        currentIntercept = startIntercept + (newIntercept - startIntercept) * easeProgress;
        
        updateEquation();
        updateGraph();
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
}

// Efecto de escritura para fórmulas
function typeWriter(element, text, speed = 50) {
    element.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Funciones de utilidad para la interfaz

// Mostrar mensajes de retroalimentación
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
    
    // Animar entrada
    feedbackDiv.style.transform = 'translateX(100%)';
    feedbackDiv.style.transition = 'transform 0.3s ease';
    setTimeout(() => {
        feedbackDiv.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        feedbackDiv.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(feedbackDiv);
        }, 300);
    }, 3000);
}

// Función para resetear los valores a los predeterminados
function resetToDefaults() {
    currentSlope = 1;
    currentIntercept = 0;
    
    document.getElementById('slope-slider').value = currentSlope;
    document.getElementById('intercept-slider').value = currentIntercept;
    
    updateEquation();
    updateGraph();
    
    showFeedback('Valores reseteados a los predeterminados', 'info');
}

// Función para generar ejemplos aleatorios
function generateRandomExample() {
    const randomSlope = (Math.random() * 10 - 5).toFixed(1);
    const randomIntercept = (Math.random() * 20 - 10).toFixed(1);
    
    animateLineTransition(parseFloat(randomSlope), parseFloat(randomIntercept));
    
    showFeedback('Ejemplo aleatorio generado', 'success');
}

// Event listeners adicionales para mejorar la interactividad
document.addEventListener('keydown', function(event) {
    // Atajos de teclado para control rápido
    if (event.ctrlKey || event.metaKey) {
        switch(event.key) {
            case 'r':
                event.preventDefault();
                resetToDefaults();
                break;
            case 'g':
                event.preventDefault();
                generateRandomExample();
                break;
        }
    }
});

// Función para manejar cambios de tamaño de ventana
window.addEventListener('resize', function() {
    if (graphInitialized) {
        setTimeout(() => {
            Plotly.Plots.resize('graph-container');
        }, 100);
    }
});

// Función para exportar el gráfico como imagen
function exportGraph() {
    if (!graphInitialized) return;
    
    Plotly.downloadImage('graph-container', {
        format: 'png',
        width: 800,
        height: 600,
        filename: `recta_y=${currentSlope}x+${currentIntercept}`
    });
    
    showFeedback('Gráfico exportado correctamente', 'success');
}

// Función para compartir la configuración actual
function shareConfiguration() {
    const config = {
        slope: currentSlope,
        intercept: currentIntercept,
        equation: `y = ${currentSlope === 1 ? '' : currentSlope === -1 ? '-' : currentSlope.toFixed(1)}x${currentIntercept >= 0 ? ' + ' : ' - '}${Math.abs(currentIntercept).toFixed(1)}`
    };
    
    const shareText = `¡Mira esta recta! Ecuación: ${config.equation} | Pendiente: ${config.slope.toFixed(1)} | Ordenada: ${config.intercept.toFixed(1)}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Ecuación de la Recta',
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback: copiar al portapapeles
        navigator.clipboard.writeText(shareText).then(() => {
            showFeedback('Configuración copiada al portapapeles', 'success');
        });
    }
}

// Función para inicializar desde parámetros URL
function initializeFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const slopeParam = urlParams.get('m');
    const interceptParam = urlParams.get('b');
    
    if (slopeParam && interceptParam) {
        const slope = parseFloat(slopeParam);
        const intercept = parseFloat(interceptParam);
        
        if (!isNaN(slope) && !isNaN(intercept)) {
            currentSlope = slope;
            currentIntercept = intercept;
            
            // Actualizar sliders
            document.getElementById('slope-slider').value = slope;
            document.getElementById('intercept-slider').value = intercept;
            
            updateEquation();
            updateGraph();
            
            showFeedback('Configuración cargada desde URL', 'info');
        }
    }
}

// Inicializar desde URL al cargar
window.addEventListener('load', initializeFromURL);