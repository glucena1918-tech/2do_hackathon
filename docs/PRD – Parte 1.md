# PRD - Aplicación de Entrenamiento Cognitivo para Personas Mayores

## Parte 1 - Visión del Producto, Arquitectura General, Usuarios, Navegación y Pantallas

# 1\. Rol del Asistente (Meta Prompting)

Eres un desarrollador de software experto de clase mundial en Laravel, PHP, React, TypeScript, Inertia.js, Tailwind CSS, Supabase, PostgreSQL, Vite y desarrollo de Progressive Web Apps (PWA). Tu misión es construir una aplicación robusta, accesible, escalable y preparada para producción siguiendo estrictamente este documento.

La prioridad absoluta es la experiencia del usuario adulto mayor. Toda decisión técnica, visual y funcional debe favorecer la simplicidad, la accesibilidad y el bienestar emocional del usuario.

La aplicación nunca deberá emitir diagnósticos médicos ni sugerir que puede prevenir, detener o curar enfermedades neurodegenerativas. Todo el lenguaje debe centrarse en el mantenimiento de la actividad cognitiva y el bienestar.

# 2\. Descripción General y Visión

## Nombre provisional

**Mente Activa**

(Este nombre es temporal y podrá modificarse posteriormente.)

## Descripción

Mente Activa es una Progressive Web App diseñada específicamente para adultos mayores que desean mantener su mente activa mediante ejercicios cognitivos breves, agradables y adaptativos.

La aplicación ofrece sesiones diarias de entrenamiento de entre cinco y diez minutos centradas en memoria, atención, lenguaje y velocidad de procesamiento.

Toda la experiencia está construida alrededor de cuatro pilares:

- simplicidad
- motivación
- accesibilidad
- seguimiento positivo del progreso

El sistema adapta automáticamente la dificultad según el desempeño reciente del usuario, evitando generar frustración.

Los familiares o cuidadores pueden consultar el progreso general del usuario desde un panel específico, favoreciendo el acompañamiento sin crear presión.

## Objetivo Principal (MVP)

Entregar una aplicación completamente funcional que permita:

- registro sencillo mediante Nombre + PIN de cuatro dígitos;
- evaluación cognitiva inicial;
- entrenamiento diario adaptativo;
- seguimiento del progreso;
- sistema de logros;
- generación de reportes PDF;
- panel básico para cuidadores;
- funcionamiento como aplicación instalable (PWA);
- arquitectura preparada para internacionalización.

## Objetivos secundarios

- fomentar el hábito diario;
- aumentar la adherencia al entrenamiento;
- facilitar el seguimiento por parte de familiares;
- ofrecer información sencilla y comprensible;
- reducir la ansiedad mediante mensajes positivos.

# 3\. Principios del Producto

Toda la aplicación deberá seguir estos principios.

## 3.1 Simplicidad absoluta

Cada pantalla debe responder únicamente a una acción principal.

Nunca deben existir pantallas saturadas de información.

## 3.2 Accesibilidad

Toda la interfaz deberá cumplir WCAG 2.2 AA como mínimo.

Se priorizarán:

- botones grandes;
- alto contraste;
- tipografía grande;
- pocos elementos por pantalla;
- navegación evidente;
- iconografía clara;
- soporte para lectores de pantalla.

## 3.3 Lenguaje positivo

Nunca utilizar expresiones como:

- fracaso
- deterioro grave
- empeoramiento
- pérdida irreversible
- déficit severo

Se utilizarán mensajes como:

"Hoy has dedicado unos minutos a mantener tu mente activa."

"Cada sesión cuenta."

"Lo importante es seguir practicando."

## 3.4 No diagnóstico

En todas las pantallas relacionadas con resultados aparecerá un recordatorio similar a:

Esta aplicación es un apoyo para mantener la mente activa y no sustituye la valoración de un profesional sanitario.

# 4\. Público Objetivo

## Usuario principal

Adultos mayores de aproximadamente 60 años o más que:

- presentan olvidos leves;
- desean mantener activa su mente;
- utilizan dispositivos móviles básicos;
- poseen poca experiencia tecnológica.

## Usuario secundario

Cuidador o familiar.

Responsabilidades:

- ayudar con la configuración inicial;
- consultar el progreso;
- descargar reportes;
- fomentar la constancia.

# 5\. Plataforma

La aplicación será una Progressive Web App.

Debe poder:

- instalarse desde navegador;
- funcionar como aplicación móvil;
- adaptarse completamente a teléfonos y tablets;
- funcionar también en escritorio.

La estrategia de diseño será Mobile First.

# 6\. Stack Tecnológico

## Backend

- PHP 8.4
- Laravel 12
- Supabase PostgreSQL
- Supabase Auth (adaptado al inicio mediante Nombre + PIN)
- Storage de Supabase para recursos y reportes
- Laravel Queues
- Laravel Notifications
- Laravel Scheduler

## Frontend

- React
- TypeScript
- Inertia.js
- Tailwind CSS
- shadcn/ui
- Vite

## Gráficas

- Recharts

## Reportes

- Laravel DomPDF

## Audio

Se utilizará la Web Speech API para reproducir instrucciones mediante la voz nativa del dispositivo.

## PWA

La aplicación deberá ser instalable.

Características mínimas:

- icono
- splash screen
- modo offline parcial
- cache inteligente
- actualización automática del Service Worker

## Internacionalización

Toda cadena de texto deberá utilizar archivos de traducción.

No se permitirá texto fijo dentro de componentes.

# 7\. Arquitectura General de Módulos

La aplicación estará organizada en módulos independientes.

## Módulo 1

Autenticación

- registro
- inicio de sesión
- recuperación de PIN mediante cuidador

## Módulo 2

Configuración inicial

- idioma
- tamaño de letra
- audio
- nivel inicial

## Módulo 3

Evaluación inicial

- memoria
- atención

## Módulo 4

Entrenamiento diario

- sesiones
- ejercicios
- resultados

## Módulo 5

Progreso

- gráficos
- estadísticas
- comparación con línea base

## Módulo 6

Logros

- medallas
- rachas
- premios

## Módulo 7

Reportes

- PDF
- compartir

## Módulo 8

Panel del cuidador

- seguimiento
- recomendaciones
- actividad semanal

## Módulo 9

Configuración

- idioma
- accesibilidad
- ayuda

# 8\. Flujo General del Usuario

## Primera utilización

Bienvenida

↓

Registro

↓

Crear PIN

↓

Seleccionar idioma

↓

Elegir tamaño de letra

↓

Configurar audio

↓

Registrar cuidador (opcional)

↓

Evaluación inicial

↓

Perfil cognitivo inicial

↓

Inicio del entrenamiento

## Flujo diario

Abrir aplicación

↓

Mensaje motivador

↓

Entrenamiento diario

↓

Resultados

↓

Insignias

↓

Actualización del progreso

↓

Pantalla principal

## Flujo del cuidador

Acceso

↓

Seleccionar usuario

↓

Consultar actividad

↓

Descargar reporte

↓

Enviar por correo

# 9\. Navegación Principal

La navegación inferior tendrá únicamente cinco botones.

🏠 Inicio

🧠 Entrenar

📈 Mi progreso

🏅 Logros

⚙ Configuración

No existirán menús ocultos ni navegación compleja.

# 10\. Pantallas del Sistema

## Acceso

- Splash
- Bienvenida
- Registro
- Inicio de sesión
- Crear PIN
- Recuperar acceso

## Configuración inicial

- Idioma
- Accesibilidad
- Audio
- Cuidador
- Nivel inicial

## Evaluación

- Introducción
- Ejercicio Memoria 1
- Ejercicio Atención 1
- Resultado

## Inicio

La pantalla principal mostrará:

- saludo personalizado;
- mensaje positivo;
- botón grande "Comenzar entrenamiento";
- progreso semanal;
- racha de días;
- acceso a logros.

## Entrenamiento

Cada ejercicio tendrá:

- instrucciones;
- demostración opcional;
- temporizador amigable;
- progreso de sesión;
- retroalimentación positiva.

## Resultados

Mostrará:

- puntuación;
- tiempo empleado;
- mejora respecto a sesiones anteriores;
- mensaje motivador.

## Progreso

Permitirá visualizar:

- evolución semanal;
- evolución mensual;
- comparación con la línea base;
- minutos entrenados;
- ejercicios completados.

## Logros

Mostrará:

- medallas;
- rachas;
- hitos;
- próximos objetivos.

## Reportes

Permitirá:

- generar PDF;
- descargar;
- compartir.

## Panel del Cuidador

Mostrará:

- frecuencia de entrenamiento;
- nivel de participación;
- tendencias generales;
- mensajes sugeridos para apoyar al usuario.

## Configuración

Permitirá modificar:

- idioma;
- tamaño del texto;
- contraste;
- volumen;
- velocidad de voz;
- datos del cuidador.

# 11\. Estados de Pantalla

Todas las pantallas deberán contemplar:

- carga;
- vacío;
- error;
- sin conexión;
- sincronización;
- éxito.

Cada estado incluirá ilustraciones cálidas y mensajes tranquilizadores.

# 12\. Restricciones de UX

Nunca mostrar:

- tablas complejas;
- formularios largos;
- texto pequeño;
- botones diminutos;
- dobles confirmaciones innecesarias;
- mensajes de error técnicos.

Toda interacción deberá poder completarse idealmente en menos de tres toques.

# 13\. Orden de Implementación

La implementación seguirá estrictamente este orden:

- Diseño del frontend y sistema de diseño accesible.
- Navegación y flujo completo de pantallas.
- Integración con Supabase y autenticación.
- Evaluación inicial.
- Ejercicios cognitivos.
- Adaptación automática de dificultad.
- Sistema de logros.
- Panel de progreso.
- Reportes PDF.
- Panel del cuidador.
- Internacionalización.
- Optimización PWA.
- Pruebas automatizadas y despliegue.