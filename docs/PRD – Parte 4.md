# PRD - Aplicación de Entrenamiento Cognitivo para Personas Mayores

## Parte 4 - Diseño UI/UX, Accesibilidad, PWA, Reportes, Pruebas y Prompt Final para Lovable

# 8\. Lineamientos de Diseño UI/UX

## Objetivo del diseño

Crear una experiencia digital cálida, cercana y tranquilizadora que transmita:

- confianza;
- acompañamiento;
- sencillez;
- progreso personal;
- bienestar.

La aplicación debe sentirse más parecida a un acompañante diario que a una herramienta médica.

# 8.1 Estilo Visual General

## Dirección visual

Estilo:

**Cálido + amigable + accesible + moderno**

Inspiración:

- aplicaciones de bienestar;
- productos digitales para salud preventiva;
- interfaces diseñadas para adultos mayores.

## Características visuales

Utilizar:

- fondos claros;
- espacios amplios;
- tarjetas grandes;
- ilustraciones suaves;
- iconos reconocibles;
- animaciones discretas.

Evitar:

- interfaces saturadas;
- colores agresivos;
- exceso de información;
- estética hospitalaria fría.

# 8.2 Paleta de Colores

Paleta recomendada:

## Principal

Azul suave:

Representa:

- confianza;
- calma;
- seguridad.

## Secundario

Verde cálido:

Representa:

- progreso;
- crecimiento;
- bienestar.

## Complementarios

Amarillo suave:

Para:

- logros;
- celebraciones.

Coral suave:

Para:

- botones importantes;
- llamadas positivas a la acción.

## Estados

Éxito:

Verde suave.

Información:

Azul.

Advertencia:

Ámbar suave.

Nunca utilizar rojo intenso para resultados cognitivos.

# 8.3 Tipografía

Requisitos:

- alta legibilidad;
- tamaño grande;
- buen contraste.

Configuración inicial:

Texto normal:

18px mínimo.

Botones:

20px mínimo.

Títulos:

28px-36px.

Permitir:

- tamaño estándar;
- tamaño grande;
- tamaño extra grande.

# 8.4 Componentes Principales

## Botón principal

Características:

- grande;
- ancho;
- bordes redondeados;
- texto claro.

Ejemplo:

"Comenzar entrenamiento"

## Tarjeta de progreso

Mostrar:

- icono;
- número grande;
- explicación sencilla.

Ejemplo:

"5 días activos"

"Has creado una buena rutina."

## Tarjeta de ejercicio

Debe incluir:

- ilustración;
- instrucciones;
- botón iniciar.

## Mensaje motivacional

Componente reutilizable.

Ejemplo:

"Cada pequeño paso cuenta."

## Indicador de progreso

Nunca utilizar barras con sensación negativa.

Ejemplo:

"Ejercicio 2 de 5"

# 8.5 Navegación

La navegación principal será inferior.

Cinco elementos máximo:

Inicio

Entrenar

Progreso

Logros

Configuración

Características:

- icono grande;
- texto visible;
- área táctil amplia.

# 8.6 Diseño Mobile First

Prioridad:

- móvil;
- tablet;
- escritorio.

Breakpoints:

Tailwind estándar:

sm

md

lg

xl

No diseñar primero para escritorio.

# 9\. Accesibilidad

La aplicación deberá cumplir WCAG 2.2 AA.

# 9.1 Accesibilidad Visual

Implementar:

- contraste mínimo AA;
- texto ampliable;
- colores no dependientes únicamente del color;
- iconos con etiquetas.

# 9.2 Accesibilidad Motora

Todos los elementos táctiles:

mínimo 48x48 px.

Preferencia:

64 px para botones principales.

Evitar:

- gestos complejos;
- arrastrar elementos;
- doble toque.

# 9.3 Accesibilidad Cognitiva

Las pantallas deberán:

- mostrar una tarea cada vez;
- utilizar frases cortas;
- evitar instrucciones largas.

Ejemplo:

Incorrecto:

"Seleccione las diferentes combinaciones visuales considerando los patrones mostrados anteriormente."

Correcto:

"Encuentra las imágenes que viste antes."

# 9.4 Audio

Implementación MVP:

Web Speech API.

Funciones:

- leer instrucciones;
- repetir explicación;
- controlar velocidad.

Configuración:

- activar/desactivar;
- velocidad lenta/media.

# 10\. Arquitectura Frontend

## Estructura recomendada

resources/  
├── js/  
│ ├── Components/  
│ ├── Pages/  
│ ├── Layouts/  
│ ├── Exercises/  
│ ├── Hooks/  
│ ├── Services/  
│ └── i18n/

# Componentes principales

## Layouts

- ElderLayout
- CaregiverLayout

## Componentes globales

- LargeButton
- ProgressCard
- MotivationMessage
- AudioButton
- ExerciseContainer
- AchievementBadge
- AccessibilityToolbar

## Ejercicios

Cada ejercicio será independiente.

Ejemplo:

Exercises/  
<br/>MemorySequence.tsx  
<br/>MemoryPairs.tsx  
<br/>AttentionSymbols.tsx  
<br/>LanguageMatch.tsx  
<br/>SpeedChoice.tsx

# 11\. Progressive Web App (PWA)

## Objetivo

Que el usuario pueda instalar la aplicación como si fuera una app móvil.

Características:

- manifest.json;
- iconos;
- splash screen;
- service worker;
- caché.

# Funcionamiento offline parcial

Disponible sin conexión:

- interfaz;
- configuración;
- ejercicios previamente descargados.

Requiere conexión:

- sincronización;
- reportes;
- estadísticas globales.

# 12\. Reportes PDF

## Objetivo

Crear documentos fáciles de leer y compartir.

# Estructura del reporte

## Portada

Incluye:

- nombre o alias;
- periodo;
- fecha.

## Resumen

Ejemplo:

"Durante este periodo has realizado 12 sesiones de entrenamiento."

## Actividad

Mostrar:

- ejercicios realizados;
- categorías trabajadas;
- minutos acumulados.

## Evolución

Incluir:

- gráficos simples;
- tendencias.

Ejemplos:

"Has mantenido una práctica constante."

"Tu atención muestra una evolución positiva respecto al inicio."

## Nota legal

Siempre incluir:

"Este reporte es orientativo y refleja actividad dentro de la aplicación. No constituye una evaluación médica ni sustituye la valoración de profesionales sanitarios."

# 13\. Compartir Reportes

Opciones:

- descargar PDF;
- compartir;
- enviar por correo.

# 14\. Pruebas

## Pruebas automáticas

Implementar:

- pruebas Laravel Feature;
- pruebas de servicios;
- pruebas de componentes React.

# Casos críticos

## Registro

Debe permitir:

- crear usuario;
- establecer PIN;
- iniciar sesión.

## Ejercicios

Verificar:

- generación correcta;
- puntuación;
- almacenamiento.

## Adaptación

Verificar:

- subida de nivel;
- mantenimiento;
- reducción.

## Reportes

Verificar:

- generación;
- descarga;
- datos correctos.

# 15\. Pruebas de Usuario

Realizar pruebas con usuarios representativos.

Evaluar:

- facilidad de uso;
- comprensión;
- tamaño de textos;
- navegación;
- confianza.

# 16\. Seguridad y Privacidad

Principios:

- mínima recopilación de datos;
- privacidad por defecto;
- acceso limitado;
- transparencia.

No almacenar:

- diagnósticos médicos;
- historial clínico;
- información innecesaria.

Permitir:

- alias;
- eliminación de cuenta;
- exportación de datos.

# 17\. Fuera de Alcance del MVP

No incluir inicialmente:

- diagnóstico cognitivo;
- recomendaciones médicas;
- integración hospitalaria;
- recetas;
- tratamientos;
- comparación entre usuarios;
- ranking competitivo.

# 18\. Roadmap Futuro

## Fase 2

Posibles mejoras:

- más ejercicios;
- perfiles familiares múltiples;
- recordatorios inteligentes;
- personalización avanzada.

## Fase 3

Funciones avanzadas:

- IA para personalización;
- análisis predictivo;
- ejercicios mediante voz;
- integración con wearables.

# 19\. Prompt Final para Lovable

Construye una Progressive Web App de entrenamiento cognitivo para adultos mayores siguiendo estrictamente este PRD.

La prioridad principal es crear una experiencia sencilla, cálida, accesible y motivadora.

Tecnologías:

- Laravel
- PHP
- Inertia.js
- React
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- PWA

Implementa:

- usuarios mediante Nombre + PIN;
- roles Usuario y Cuidador;
- ejercicios cognitivos adaptativos;
- memoria;
- atención;
- lenguaje;
- velocidad de procesamiento;
- sistema de puntuación no competitivo;
- logros;
- progreso;
- reportes PDF;
- panel cuidador;
- audio mediante Web Speech API.

Todas las decisiones deben respetar:

- accesibilidad WCAG 2.2 AA;
- lenguaje positivo;
- privacidad;
- diseño para personas mayores.

Antes de generar código:

- Lee completamente este documento.
- Confirma comprensión del alcance.
- Propón estructura inicial del proyecto.
- Espera confirmación antes de implementar.

Nunca añadas funcionalidades médicas no solicitadas. Nunca uses lenguaje de diagnóstico. Nunca diseñes una experiencia competitiva o generadora de ansiedad.

La aplicación debe sentirse como un compañero amable que ayuda a mantener la mente activa mediante pequeños hábitos diarios.