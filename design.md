# Diseño Visual - Ecuación de la Recta

## Filosofía de Diseño

### Enfoque Educativo Moderno
- **Claridad conceptual sobre complejidad visual**: Priorizar la comprensión matemática por encima de efectos decorativos
- **Progresión visual lógica**: Guiar al estudiante desde lo simple hacia lo complejo mediante jerarquía visual
- **Interactividad significativa**: Cada elemento interactivo debe tener propósito pedagógico claro

### Principios de Accesibilidad
- **Contraste alto**: Asegurar legibilidad para todos los estudiantes
- **Navegación intuitiva**: Reducir la carga cognitiva al mínimo
- **Retroalimentación inmediata**: Respuesta visual clara a todas las interacciones

## Paleta de Colores

### Colores Primarios
- **Azul Educativo**: `#2563EB` - Color principal para elementos interactivos y énfasis
- **Gris Académico**: `#374151` - Texto principal y elementos serios
- **Blanco Puro**: `#FFFFFF` - Fondo principal y espacios en blanco

### Colores Secundarios
- **Verde Éxito**: `#059669` - Respuestas correctas, logros
- **Rojo Error**: `#DC2626` - Errores, advertencias suaves
- **Ámbar Advertencia**: `#D97706` - Indicadores de atención

### Colores de Apoyo
- **Gris Claro**: `#F3F4F6` - Fondos secundarios, áreas de ejercicios
- **Gris Medio**: `#9CA3AF` - Texto secundario, bordes
- **Morado Suave**: `#7C3AED` - Elementos especiales, fórmulas matemáticas

## Tipografía

### Fuente Principal
- **Títulos**: `Inter` - Sans-serif moderna, alta legibilidad
  - H1: 48px, peso 700
  - H2: 36px, peso 600
  - H3: 24px, peso 600

### Fuente Secundaria
- **Cuerpo**: `Source Sans Pro` - Optimizada para lectura extendida
  - Texto normal: 16px, peso 400
  - Texto pequeño: 14px, peso 400
  - Énfasis: 16px, peso 600

### Fuentes para Matemáticas
- **Ecuaciones**: `JetBrains Mono` - Monospace para fórmulas y código
  - Fórmulas: 18px, peso 500
  - Variables: 16px, peso 400

## Sistema de Espaciado

### Escala de Espaciado
- **xs**: 4px - Espacios mínimos
- **sm**: 8px - Elementos relacionados
- **md**: 16px - Espaciado estándar
- **lg**: 24px - Secciones separadas
- **xl**: 32px - Bloques principales
- **2xl**: 48px - Separaciones de página

## Efectos Visuales

### Animaciones Principales
- **Transiciones suaves**: 300ms ease-out para cambios de estado
- **Escritura de fórmulas**: Animación tipo máquina de escribir para ecuaciones
- **Aparecer gradual**: Fade-in suave para contenido nuevo

### Efectos de Profundidad
- **Sombra suave**: `box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)`
- **Elevación hover**: Incremento sutil de sombra en elementos interactivos
- **Borde luminoso**: Efecto de resaltado en elementos activos

### Fondos y Gradientes
- **Fondo principal**: Blanco sólido para máxima claridad
- **Gradiente sutil**: Degradado azul muy suave para áreas especiales
- **Patrón de rejilla**: Fondo de cuadrícula tenue para el plano cartesiano

## Componentes Visuales

### Botones Interactivos
- **Primario**: Azul educativo con texto blanco, bordes redondeados 8px
- **Secundario**: Borde azul con texto azul, fondo blanco
- **Hover**: Ligera elevación y cambio de tonalidad

### Paneles de Ejercicios
- **Fondo**: Gris claro con borde sutil
- **Encabezado**: Azul educativo con texto blanco
- **Contenido**: Padding generoso para claridad

### Gráficos y Visualizaciones
- **Líneas principales**: Azul educativo, 3px de grosor
- **Puntos interactivos**: Círculos azules con borde blanco
- **Ejes coordenados**: Gris oscuro, 2px de grosor

## Responsive Design

### Breakpoints
- **Móvil**: < 768px - Diseño vertical, controles amplios
- **Tablet**: 768px - 1024px - Diseño adaptativo
- **Desktop**: > 1024px - Diseño completo con sidebar opcional

### Adaptaciones
- **Móvil**: Controles apilados verticalmente, texto más grande
- **Tablet**: Diseño de dos columnas para ejercicios
- **Desktop**: Tres columnas para máxima eficiencia espacial

## Accesibilidad Visual

### Contraste
- **Texto normal**: 4.5:1 mínimo (supera estándar WCAG AA)
- **Texto grande**: 3:1 mínimo
- **Elementos interactivos**: Claridad máxima en todos los estados

### Indicadores Visuales
- **Estado activo**: Borde azul brillante de 2px
- **Estado hover**: Sombra aumentada y ligera escala (1.02x)
- **Estado focus**: Anillo de enfoque azul para navegación por teclado

## Consistencia de Marca

### Elementos Recurrentes
- **Logo matemático**: Icono de gráfico de líneas como favicon
- **Esquema de color**: Azul educativo consistente en toda la experiencia
- **Tipografía**: Inter/Source Sans Pro en todos los textos
- **Espaciado**: Sistema de 8px base para toda la interfaz