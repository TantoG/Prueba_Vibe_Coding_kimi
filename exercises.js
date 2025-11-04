// Sistema de ejercicios interactivos para ecuación de la recta

// Variables globales
let currentLevel = 'basico';
let exercises = [];
let currentExerciseId = 0;
let statistics = {
    completed: 0,
    correct: 0,
    streak: 0,
    score: 0,
    level: 1
};
let achievements = [];

// Tipos de ejercicios por nivel
const exerciseTypes = {
    basico: [
        'calculate_slope',
        'find_intercept',
        'simple_equation',
        'point_coordinates'
    ],
    intermedio: [
        'equation_from_points',
        'parallel_lines',
        'perpendicular_lines',
        'real_world_problem'
    ],
    avanzado: [
        'system_of_equations',
        'distance_point_line',
        'angle_between_lines',
        'optimization_problem'
    ]
};

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    loadStatistics();
    updateDisplay();
    selectLevel('basico');
});

// Seleccionar nivelunction selectLevel(level) {
    // Verificar si el nivel está desbloqueado
    if (level === 'intermedio' && statistics.level < 2) {
        showFeedback('Necesitas completar el nivel básico para desbloquear el intermedio', 'warning');
        return;
    }
    
    if (level === 'avanzado' && statistics.level < 3) {
        showFeedback('Necesitas completar el nivel intermedio para desbloquear el avanzado', 'warning');
        return;
    }
    
    currentLevel = level;
    
    // Actualizar UI de niveles
    document.querySelectorAll('.level-card').forEach(card => {
        card.classList.remove('ring-2', 'ring-edu-blue');
    });
    
    document.querySelector(`[data-level="${level}"]`).classList.add('ring-2', 'ring-edu-blue');
    
    // Limpiar ejercicios anteriores
    exercises = [];
    updateExercisesDisplay();
    
    // Generar nuevos ejercicios
    generateNewExercise();
    
    showFeedback(`Nivel ${level} seleccionado`, 'info');
}

// Generar nuevo ejercicio
function generateNewExercise() {
    const availableTypes = exerciseTypes[currentLevel];
    const randomType = availableTypes[Math.floor(Math.random() * availableTypes.length)];
    
    const exercise = createExercise(randomType);
    exercise.id = currentExerciseId++;
    exercises.push(exercise);
    
    updateExercisesDisplay();
    document.getElementById('no-exercises').style.display = 'none';
}

// Crear ejercicio según tipo
function createExercise(type) {
    switch (type) {
        case 'calculate_slope':
            return createCalculateSlopeExercise();
        case 'find_intercept':
            return createFindInterceptExercise();
        case 'simple_equation':
            return createSimpleEquationExercise();
        case 'point_coordinates':
            return createPointCoordinatesExercise();
        case 'equation_from_points':
            return createEquationFromPointsExercise();
        case 'parallel_lines':
            return createParallelLinesExercise();
        case 'perpendicular_lines':
            return createPerpendicularLinesExercise();
        case 'real_world_problem':
            return createRealWorldProblemExercise();
        default:
            return createCalculateSlopeExercise();
    }
}

// Ejercicios por tipo
function createCalculateSlopeExercise() {
    const x1 = Math.floor(Math.random() * 10) - 5;
    const y1 = Math.floor(Math.random() * 10) - 5;
    const x2 = x1 + Math.floor(Math.random() * 6) + 1;
    const y2 = y1 + Math.floor(Math.random() * 6) + 1;
    
    const correctSlope = (y2 - y1) / (x2 - x1);
    
    return {
        type: 'calculate_slope',
        title: 'Calcula la Pendiente',
        question: `Encuentra la pendiente de la recta que pasa por los puntos P₁(${x1}, ${y1}) y P₂(${x2}, ${y2}).`,
        formula: 'm = (y₂ - y₁) / (x₂ - x₁)',
        correctAnswer: correctSlope.toFixed(2),
        points: 10,
        variables: { x1, y1, x2, y2 },
        hint: 'Recuerda que la pendiente es el cambio en y dividido por el cambio en x.'
    };
}

function createFindInterceptExercise() {
    const slope = (Math.random() * 4 + 1) * (Math.random() > 0.5 ? 1 : -1);
    const x = Math.floor(Math.random() * 8) - 4;
    const y = Math.floor(Math.random() * 8) - 4;
    
    const intercept = y - slope * x;
    
    return {
        type: 'find_intercept',
        title: 'Encuentra la Ordenada',
        question: `Si una recta tiene pendiente ${slope.toFixed(1)} y pasa por el punto (${x}, ${y}), ¿cuál es su ordenada al origen (b)?`,
        formula: 'b = y - mx',
        correctAnswer: intercept.toFixed(2),
        points: 15,
        variables: { slope, x, y },
        hint: 'Usa la fórmula y = mx + b y despeja b.'
    };
}

function createSimpleEquationExercise() {
    const slope = Math.floor(Math.random() * 5) + 1;
    const intercept = Math.floor(Math.random() * 6) - 3;
    
    return {
        type: 'simple_equation',
        title: 'Ecuación de la Recta',
        question: `Escribe la ecuación de la recta con pendiente ${slope} y ordenada ${intercept}.`,
        formula: 'y = mx + b',
        correctAnswer: `y = ${slope}x ${intercept >= 0 ? '+' : ''} ${intercept}`,
        points: 10,
        variables: { slope, intercept },
        hint: 'Sustituye m y b en la fórmula y = mx + b.'
    };
}

function createPointCoordinatesExercise() {
    const slope = (Math.random() * 3 + 1) * (Math.random() > 0.5 ? 1 : -1);
    const intercept = Math.floor(Math.random() * 4) - 2;
    const x = Math.floor(Math.random() * 6) - 3;
    
    const y = slope * x + intercept;
    
    return {
        type: 'point_coordinates',
        title: 'Coordenadas en la Recta',
        question: `Para la recta y = ${slope.toFixed(1)}x ${intercept >= 0 ? '+' : ''} ${intercept}, ¿cuál es el valor de y cuando x = ${x}?`,
        formula: 'y = mx + b',
        correctAnswer: y.toFixed(2),
        points: 12,
        variables: { slope, intercept, x },
        hint: 'Sustituye x en la ecuación y calcula y.'
    };
}

function createEquationFromPointsExercise() {
    const x1 = Math.floor(Math.random() * 6) - 3;
    const y1 = Math.floor(Math.random() * 6) - 3;
    const x2 = x1 + Math.floor(Math.random() * 4) + 2;
    const y2 = y1 + Math.floor(Math.random() * 4) + 2;
    
    const slope = (y2 - y1) / (x2 - x1);
    const intercept = y1 - slope * x1;
    
    return {
        type: 'equation_from_points',
        title: 'Ecuación desde Puntos',
        question: `Encuentra la ecuación de la recta que pasa por los puntos (${x1}, ${y1}) y (${x2}, ${y2}).`,
        formula: 'Primero m = (y₂ - y₁)/(x₂ - x₁), luego b = y - mx',
        correctAnswer: `y = ${slope.toFixed(1)}x ${intercept >= 0 ? '+' : ''} ${intercept.toFixed(1)}`,
        points: 20,
        variables: { x1, y1, x2, y2 },
        hint: 'Primero calcula la pendiente, luego usa un punto para encontrar b.'
    };
}

function createParallelLinesExercise() {
    const slope = (Math.random() * 3 + 1) * (Math.random() > 0.5 ? 1 : -1);
    const intercept1 = Math.floor(Math.random() * 4) - 2;
    const intercept2 = intercept1 + (Math.random() > 0.5 ? 2 : -2);
    
    return {
        type: 'parallel_lines',
        title: 'Rectas Paralelas',
        question: `Si una recta tiene ecuación y = ${slope.toFixed(1)}x ${intercept1 >= 0 ? '+' : ''} ${intercept1}, ¿cuál es la ecuación de una recta paralela que pasa por el eje Y en ${intercept2}?`,
        formula: 'Rectas paralelas tienen la misma pendiente',
        correctAnswer: `y = ${slope.toFixed(1)}x ${intercept2 >= 0 ? '+' : ''} ${intercept2}`,
        points: 15,
        variables: { slope, intercept1, intercept2 },
        hint: 'Las rectas paralelas tienen la misma pendiente (m) pero diferente ordenada (b).'
    };
}

function createPerpendicularLinesExercise() {
    const slope1 = (Math.random() * 3 + 1) * (Math.random() > 0.5 ? 1 : -1);
    const slope2 = -1 / slope1;
    const intercept = Math.floor(Math.random() * 4) - 2;
    
    return {
        type: 'perpendicular_lines',
        title: 'Rectas Perpendiculares',
        question: `Si una recta tiene pendiente ${slope1.toFixed(1)}, ¿cuál es la pendiente de una recta perpendicular a ella?`,
        formula: 'm₂ = -1/m₁',
        correctAnswer: slope2.toFixed(2),
        points: 18,
        variables: { slope1, slope2, intercept },
        hint: 'Las pendientes de rectas perpendiculares son recíprocas y opuestas.'
    };
}

function createRealWorldProblemExercise() {
    const scenarios = [
        {
            situation: 'Un taxi cobra $3 por kilómetro recorrido más una tarifa base de $5.',
            question: '¿Cuál es la ecuación que representa el costo total (y) en función de los kilómetros (x)?',
            variables: { slope: 3, intercept: 5 },
            correctAnswer: 'y = 3x + 5'
        },
        {
            situation: 'Un estanque de agua se está llenando a razón de 2 litros por minuto. Inicialmente contiene 10 litros.',
            question: '¿Cuál es la ecuación que representa la cantidad de agua (y) en función del tiempo (x)?',
            variables: { slope: 2, intercept: 10 },
            correctAnswer: 'y = 2x + 10'
        }
    ];
    
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    
    return {
        type: 'real_world_problem',
        title: 'Problema del Mundo Real',
        question: `${scenario.situation}<br><br>${scenario.question}`,
        formula: 'Identifica la tasa de cambio (pendiente) y el valor inicial (ordenada)',
        correctAnswer: scenario.correctAnswer,
        points: 25,
        variables: scenario.variables,
        hint: 'La tasa de cambio es la pendiente (m) y el valor inicial es la ordenada (b).'
    };
}

// Actualizar display de ejercicios
function updateExercisesDisplay() {
    const container = document.getElementById('exercises-container');
    container.innerHTML = '';
    
    exercises.forEach(exercise => {
        const exerciseElement = createExerciseElement(exercise);
        container.appendChild(exerciseElement);
    });
}

// Crear elemento HTML para ejercicio
function createExerciseElement(exercise) {
    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.id = `exercise-${exercise.id}`;
    
    card.innerHTML = `
        <div class="flex justify-between items-start mb-4">
            <div>
                <h4 class="text-lg font-heading font-semibold text-edu-gray">${exercise.title}</h4>
                <div class="flex items-center mt-1">
                    <span class="badge info">${exercise.points} puntos</span>
                    <span class="ml-2 text-sm text-gray-500">${exercise.type.replace('_', ' ')}</span>
                </div>
            </div>
            <div class="flex space-x-2">
                <button onclick="showHint(${exercise.id})" class="text-edu-blue hover:text-blue-700">
                    <i class="fas fa-lightbulb"></i>
                </button>
                <button onclick="skipExercise(${exercise.id})" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-forward"></i>
                </button>
            </div>
        </div>
        
        <div class="mb-4">
            <p class="text-gray-700 mb-3">${exercise.question}</p>
            <div class="bg-blue-50 p-3 rounded-lg">
                <strong class="text-sm text-edu-blue">Fórmula:</strong>
                <div class="math-input text-sm mt-1">${exercise.formula}</div>
            </div>
        </div>
        
        <div class="flex items-center space-x-4">
            <input type="text" 
                   id="answer-${exercise.id}" 
                   placeholder="Escribe tu respuesta aquí..."
                   class="math-input flex-1"
                   onkeypress="handleKeyPress(event, ${exercise.id})">
            <button onclick="checkAnswer(${exercise.id})" 
                    class="bg-edu-success text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                Verificar
            </button>
        </div>
        
        <div id="feedback-${exercise.id}" class="mt-4 hidden"></div>
    `;
    
    return card;
}

// Manejar tecla Enter en inputs
function handleKeyPress(event, exerciseId) {
    if (event.key === 'Enter') {
        checkAnswer(exerciseId);
    }
}

// Verificar respuesta
function checkAnswer(exerciseId) {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    const input = document.getElementById(`answer-${exerciseId}`);
    const feedback = document.getElementById(`feedback-${exerciseId}`);
    const card = document.getElementById(`exercise-${exerciseId}`);
    
    const userAnswer = input.value.trim();
    const correctAnswer = exercise.correctAnswer.toString();
    
    // Limpiar clases anteriores
    input.classList.remove('correct', 'incorrect');
    
    let isCorrect = false;
    
    // Manejar diferentes tipos de respuestas
    if (exercise.type === 'simple_equation' || exercise.type === 'equation_from_points') {
        // Para ecuaciones, verificar formato más flexible
        isCorrect = compareEquations(userAnswer, correctAnswer);
    } else {
        // Para números, verificar valor numérico
        const userNum = parseFloat(userAnswer);
        const correctNum = parseFloat(correctAnswer);
        isCorrect = Math.abs(userNum - correctNum) < 0.01;
    }
    
    if (isCorrect) {
        // Respuesta correcta
        input.classList.add('correct');
        card.classList.add('correct');
        feedback.innerHTML = `
            <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                <div class="flex items-center mb-2">
                    <i class="fas fa-check-circle text-green-500 mr-2"></i>
                    <strong class="text-green-800">¡Correcto!</strong>
                </div>
                <p class="text-green-700">Has ganado ${exercise.points} puntos.</p>
            </div>
        `;
        
        // Actualizar estadísticas
        statistics.correct++;
        statistics.streak++;
        statistics.score += exercise.points;
        statistics.completed++;
        
        // Deshabilitar input
        input.disabled = true;
        
        // Marcar ejercicio como completado
        exercise.completed = true;
        exercise.correct = true;
        
        // Verificar logros
        checkAchievements();
        
        // Generar nuevo ejercicio después de un breve retraso
        setTimeout(() => {
            generateNewExercise();
        }, 2000);
        
        showFeedback('¡Respuesta correcta!', 'success');
        
    } else {
        // Respuesta incorrecta
        input.classList.add('incorrect');
        card.classList.add('incorrect');
        feedback.innerHTML = `
            <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                <div class="flex items-center mb-2">
                    <i class="fas fa-times-circle text-red-500 mr-2"></i>
                    <strong class="text-red-800">Respuesta incorrecta</strong>
                </div>
                <p class="text-red-700">La respuesta correcta es: <strong>${correctAnswer}</strong></p>
                <button onclick="showExplanation(${exerciseId})" class="text-edu-blue hover:text-blue-700 text-sm mt-2">
                    <i class="fas fa-info-circle mr-1"></i>Ver explicación
                </button>
            </div>
        `;
        
        // Resetear racha
        statistics.streak = 0;
        statistics.completed++;
        
        // Marcar ejercicio como completado pero incorrecto
        exercise.completed = true;
        exercise.correct = false;
        
        showFeedback('Respuesta incorrecta. Intenta de nuevo.', 'error');
    }
    
    feedback.classList.remove('hidden');
    updateDisplay();
}

// Comparar ecuaciones (manejo flexible)
function compareEquations(userEq, correctEq) {
    // Normalizar espacios y mayúsculas
    const normalize = (eq) => eq.toLowerCase().replace(/\s+/g, '').replace(/\+/g, ' + ').replace(/-/g, ' - ').trim();
    
    const userNormalized = normalize(userEq);
    const correctNormalized = normalize(correctEq);
    
    // Comparación exacta
    if (userNormalized === correctNormalized) return true;
    
    // Verificar si contiene los elementos correctos
    const userTerms = userNormalized.split(/\s+/);
    const correctTerms = correctNormalized.split(/\s+/);
    
    // Verificar que tenga y, =, x
    return userTerms.includes('y') && userTerms.includes('=') && userTerms.some(term => term.includes('x'));
}

// Mostrar explicación
function showExplanation(exerciseId) {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    const feedback = document.getElementById(`feedback-${exerciseId}`);
    
    let explanation = '';
    
    switch (exercise.type) {
        case 'calculate_slope':
            explanation = `
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                    <h5 class="font-semibold text-blue-800 mb-2">Explicación paso a paso:</h5>
                    <ol class="list-decimal list-inside text-blue-700 space-y-1 text-sm">
                        <li>Identifica las coordenadas: P₁(${exercise.variables.x1}, ${exercise.variables.y1}) y P₂(${exercise.variables.x2}, ${exercise.variables.y2})</li>
                        <li>Aplica la fórmula: m = (y₂ - y₁) / (x₂ - x₁)</li>
                        <li>Sustituye: m = (${exercise.variables.y2} - ${exercise.variables.y1}) / (${exercise.variables.x2} - ${exercise.variables.x1})</li>
                        <li>Calcula: m = ${(exercise.variables.y2 - exercise.variables.y1)} / ${(exercise.variables.x2 - exercise.variables.x1)} = ${exercise.correctAnswer}</li>
                    </ol>
                </div>
            `;
            break;
        case 'find_intercept':
            explanation = `
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                    <h5 class="font-semibold text-blue-800 mb-2">Explicación paso a paso:</h5>
                    <ol class="list-decimal list-inside text-blue-700 space-y-1 text-sm">
                        <li>Usa la fórmula: b = y - mx</li>
                        <li>Sustituye los valores conocidos</li>
                        <li>Resuelve para b</li>
                    </ol>
                </div>
            `;
            break;
        default:
            explanation = `
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                    <p class="text-blue-700 text-sm">${exercise.hint}</p>
                </div>
            `;
    }
    
    feedback.innerHTML += explanation;
}

// Mostrar pista
function showHint(exerciseId) {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    showFeedback(exercise.hint, 'info');
}

// Saltar ejercicio
function skipExercise(exerciseId) {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    if (exercise && !exercise.completed) {
        exercise.skipped = true;
        
        const card = document.getElementById(`exercise-${exerciseId}`);
        card.style.opacity = '0.5';
        
        showFeedback('Ejercicio saltado', 'warning');
        
        // Generar nuevo ejercicio
        setTimeout(() => {
            generateNewExercise();
        }, 1000);
    }
}

// Resetear ejercicios
function resetExercises() {
    exercises = [];
    updateExercisesDisplay();
    document.getElementById('no-exercises').style.display = 'block';
    showFeedback('Todos los ejercicios han sido reseteados', 'info');
}

// Verificar logros
function checkAchievements() {
    const newAchievements = [];
    
    // Primera respuesta correcta
    if (statistics.correct === 1 && !achievements.includes('first_correct')) {
        newAchievements.push('first_correct');
        showAchievement('¡Primera respuesta correcta!', 'fas fa-trophy text-yellow-400');
    }
    
    // Racha de 5
    if (statistics.streak === 5 && !achievements.includes('streak_5')) {
        newAchievements.push('streak_5');
        showAchievement('¡Racha de 5 respuestas correctas!', 'fas fa-fire text-orange-400');
    }
    
    // Desbloquear nivel intermedio
    if (statistics.correct >= 10 && statistics.level < 2) {
        statistics.level = 2;
        newAchievements.push('level_2_unlocked');
        showAchievement('¡Nivel Intermedio desbloqueado!', 'fas fa-star text-blue-400');
        unlockLevel('intermedio');
    }
    
    // Desbloquear nivel avanzado
    if (statistics.correct >= 25 && statistics.level < 3) {
        statistics.level = 3;
        newAchievements.push('level_3_unlocked');
        showAchievement('¡Nivel Avanzado desbloqueado!', 'fas fa-rocket text-purple-400');
        unlockLevel('avanzado');
    }
    
    achievements.push(...newAchievements);
    updateAchievementsDisplay();
}

// Mostrar logro
function showAchievement(message, iconClass) {
    const achievementDiv = document.createElement('div');
    achievementDiv.className = 'fixed top-32 right-4 bg-white border-l-4 border-yellow-400 shadow-lg rounded-lg p-4 z-50 max-w-sm';
    achievementDiv.innerHTML = `
        <div class="flex items-center">
            <i class="${iconClass} text-2xl mr-3"></i>
            <div>
                <strong class="text-gray-800">¡Logro Desbloqueado!</strong>
                <p class="text-gray-600 text-sm">${message}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(achievementDiv);
    
    setTimeout(() => {
        achievementDiv.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(achievementDiv);
        }, 300);
    }, 4000);
}

// Desbloquear nivel
function unlockLevel(level) {
    const card = document.querySelector(`[data-level="${level}"]`);
    if (card) {
        card.classList.remove('opacity-50');
        const badge = card.querySelector('.badge');
        badge.textContent = 'Disponible';
        badge.className = 'badge success';
    }
}

// Actualizar display de logros
function updateAchievementsDisplay() {
    const container = document.getElementById('achievements-container');
    const achievementItems = container.querySelectorAll('.achievement-item');
    
    achievementItems.forEach((item, index) => {
        const achievementsList = ['first_correct', 'streak_5', 'level_2_unlocked'];
        if (achievements.includes(achievementsList[index])) {
            item.classList.remove('opacity-50');
            item.classList.add('text-edu-success');
        }
    });
}

// Actualizar display principal
function updateDisplay() {
    document.getElementById('score-display').textContent = statistics.score;
    document.getElementById('streak-display').textContent = statistics.streak;
    document.getElementById('level-display').textContent = statistics.level;
    document.getElementById('completed-count').textContent = statistics.completed;
    document.getElementById('correct-count').textContent = statistics.correct;
    
    const accuracy = statistics.completed > 0 ? (statistics.correct / statistics.completed * 100).toFixed(1) : 0;
    document.getElementById('accuracy-display').textContent = accuracy + '%';
    
    const progress = Math.min(statistics.completed * 2, 100); // Máximo 100%
    document.getElementById('progress-percentage').textContent = progress.toFixed(0) + '%';
    document.getElementById('progress-fill').style.width = progress + '%';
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

// Guardar y cargar estadísticas
function saveStatistics() {
    const data = {
        statistics,
        achievements,
        timestamp: Date.now()
    };
    localStorage.setItem('lineEquationStats', JSON.stringify(data));
}

function loadStatistics() {
    const saved = localStorage.getItem('lineEquationStats');
    if (saved) {
        const data = JSON.parse(saved);
        
        // Verificar si los datos no son muy antiguos (máximo 7 días)
        const weekInMs = 7 * 24 * 60 * 60 * 1000;
        if (Date.now() - data.timestamp < weekInMs) {
            statistics = { ...statistics, ...data.statistics };
            achievements = data.achievements || [];
        }
    }
}

// Guardar estadísticas periódicamente
setInterval(saveStatistics, 30000); // Cada 30 segundos

// Guardar al salir de la página
window.addEventListener('beforeunload', saveStatistics);