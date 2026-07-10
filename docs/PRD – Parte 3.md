# PRD - Aplicación de Entrenamiento Cognitivo para Personas Mayores

## Parte 3 - Ejercicios Cognitivos, Motor Adaptativo, Scoring, Gamificación y Progreso

# 6\. Funcionalidades Clave y Orden de Implementación

La aplicación deberá implementar un sistema completo de entrenamiento cognitivo basado en sesiones breves, agradables y adaptativas.

La prioridad no es competir ni obtener la máxima puntuación, sino fomentar:

- constancia;
- confianza;
- estimulación mental;
- sensación de progreso personal.

El sistema debe evitar generar ansiedad o frustración.

# 6.1 Motor de Entrenamiento Diario

## Objetivo

Crear sesiones personalizadas de 5-10 minutos combinando diferentes áreas cognitivas.

Cada sesión deberá sentirse diferente mediante generación dinámica de variantes.

## Estructura de una sesión

Ejemplo:

Bienvenida positiva  
<br/>↓  
<br/>Ejercicio de memoria  
<br/>↓  
<br/>Ejercicio de atención  
<br/>↓  
<br/>Ejercicio de lenguaje  
<br/>↓  
<br/>Ejercicio de velocidad  
<br/>↓  
<br/>Resumen positivo  
<br/>↓  
<br/>Actualización de progreso

## Características

Cada sesión tendrá:

- duración estimada;
- número de ejercicios;
- dificultad adaptada;
- progreso visual;
- instrucciones por audio opcional;
- mensajes motivadores.

# 6.2 Categorías de Ejercicios

La aplicación tendrá inicialmente cuatro áreas principales.

# A) Memoria

Objetivo:

Estimular recuerdo, asociación y memoria inmediata.

Nunca presentar el ejercicio como prueba médica.

## Ejercicio M1: Secuencia de imágenes

Funcionamiento:

Se muestran varias imágenes durante unos segundos.

Después desaparecen.

El usuario debe recordar el orden.

Ejemplo:

🍎 🏠 🚗 🌳

Después:

Seleccionar el orden correcto.

Niveles:

Nivel 1:

- 3 imágenes

Nivel 2:

- 5 imágenes

Nivel 3:

- 7 imágenes

Variables:

- imágenes utilizadas;
- tiempo de exposición;
- cantidad de elementos;
- posición.

## Ejercicio M2: Parejas de memoria

Juego tipo Memory.

El usuario debe encontrar parejas.

Adaptaciones:

Nivel 1:

4 tarjetas

Nivel 2:

8 tarjetas

Nivel 3:

12 tarjetas

## Ejercicio M3: Recordar palabras

Mostrar palabras sencillas.

Ejemplo:

Casa

Flor

Pan

Sol

Después preguntar:

"¿Cuál de estas palabras viste antes?"

# B) Atención

Objetivo:

Estimular concentración y búsqueda visual.

## Ejercicio A1: Encuentra el símbolo

Mostrar muchos símbolos.

Solicitar encontrar uno específico.

Ejemplo:

"Busca todas las ⭐"

Variables:

- cantidad de símbolos;
- tamaño;
- distractores;
- tiempo.

## Ejercicio A2: Diferencias visuales

Mostrar dos imágenes similares.

El usuario toca las diferencias.

Nivel:

Inicial:

3 diferencias

Intermedio:

5 diferencias

Avanzado:

7 diferencias

## Ejercicio A3: Selección rápida

Mostrar elementos y preguntar:

"Selecciona solamente los animales"

# C) Lenguaje

Objetivo:

Estimular asociación de palabras y comprensión.

## Ejercicio L1: Imagen y palabra

Mostrar imagen.

Seleccionar palabra correcta.

Ejemplo:

Imagen de perro:

🐕

Opciones:

Perro

Mesa

Árbol

## Ejercicio L2: Completar frases

Ejemplo:

"El sol sale por el \_\_\_\_"

Opciones:

Cielo

Zapato

Libro

## Ejercicio L3: Categorías

Clasificar elementos.

Ejemplo:

Frutas:

- manzana
- pera

Animales:

- perro
- gato

# D) Velocidad de Procesamiento

Objetivo:

Trabajar rapidez de decisión sin presión negativa.

## Ejercicio V1: Comparación sencilla

Pregunta:

"¿Cuál es más grande?"

🐘 🐭

## Ejercicio V2: Orden lógico

Ordenar elementos.

Ejemplo:

Mañana → tarde → noche

## Ejercicio V3: Decisión rápida

Elegir entre dos opciones simples.

Ejemplo:

¿Cuál pertenece al grupo de alimentos?

# 6.3 Sistema de Niveles

Existirán tres niveles principales.

# Nivel 1 - Suave

Objetivo:

Crear confianza.

Características:

- pocas opciones;
- mucho apoyo visual;
- más tiempo;
- instrucciones repetidas.

Recomendado para:

- primeros días;
- usuarios principiantes.

# Nivel 2 - Medio

Objetivo:

Mantener desafío equilibrado.

Características:

- más elementos;
- menos ayudas;
- combinaciones nuevas.

# Nivel 3 - Desafiante

Objetivo:

Estimulación avanzada.

Características:

- tareas combinadas;
- más velocidad;
- mayor complejidad.

# 6.4 Motor de Dificultad Adaptativa

## Objetivo

Personalizar la experiencia sin que el usuario tenga que decidir manualmente.

## Datos utilizados

El sistema analizará:

- últimos 10 ejercicios;
- porcentaje de aciertos;
- tiempo medio;
- abandonos;
- ayudas utilizadas;
- frecuencia semanal.

# Reglas iniciales

## Subir dificultad

Si:

- aciertos > 85%;
- completa sesiones;
- pocos errores;

durante varias sesiones:

→ sugerir aumentar nivel.

Mensaje:

"Estás avanzando muy bien. Podemos probar un pequeño reto nuevo."

## Mantener nivel

Si:

- aciertos entre 60%-85%.

Mensaje:

"Este nivel parece adecuado para seguir practicando."

## Reducir dificultad

Si:

- aciertos < 60%;
- muchos abandonos;
- tiempos excesivos.

Mensaje:

"No pasa nada. Volvamos a un nivel más cómodo para seguir disfrutando."

# 6.5 Sistema de Puntuación

La puntuación no será competitiva.

El objetivo es medir evolución personal.

## Fórmula base

Puntuación ejercicio:

Resultado =  
Aciertos

- Tiempo
- Constancia
- Progreso personal

## Factores

Aciertos:

50%

Tiempo:

20%

Constancia:

20%

Mejora personal:

10%

# Nunca mostrar

- ranking;
- comparación con otros usuarios;
- posiciones.

# Mostrar

- "Tu progreso"
- "Tus avances"
- "Tus días activos"

# 6.6 Sistema de Mensajes Motivadores

Todos los mensajes serán generados desde plantillas positivas.

Ejemplos:

Después de completar sesión:

"¡Muy bien! Hoy has dedicado unos minutos a mantener tu mente activa."

Después de varios errores:

"No pasa nada si algún ejercicio cuesta más. Cada práctica ayuda a seguir entrenando."

Después de una racha:

"¡Excelente! Llevas 7 días creando un hábito saludable."

Después de subir nivel:

"Has demostrado constancia. Podemos explorar un nuevo desafío."

# 6.7 Sistema de Premios y Logros

## Objetivo

Crear motivación mediante reconocimiento personal.

# Categorías de logros

## Constancia

Ejemplos:

- Primer día activo
- Primera semana completa
- Primer mes entrenando

## Exploración

Ejemplos:

- Primer ejercicio de memoria
- Primer ejercicio completado de cada categoría

## Progreso

Ejemplos:

- Mejor marca personal
- Más minutos entrenados
- 100 ejercicios realizados

# Insignias

Cada logro tendrá:

- icono grande;
- nombre sencillo;
- descripción positiva;
- fecha conseguida.

# 6.8 Rachas

Sistema de días consecutivos.

Ejemplo:

3 días

7 días

14 días

30 días

Nunca utilizar mensajes negativos si se rompe una racha.

Incorrecto:

"Has perdido tu racha."

Correcto:

"Tu nuevo ciclo comienza hoy. Cada sesión cuenta."

# 6.9 Panel de Progreso

## Objetivo

Mostrar evolución sin generar preocupación.

## Indicadores principales

### Tiempo entrenado

Ejemplo:

"Esta semana has dedicado 35 minutos a activar tu mente."

### Sesiones completadas

Ejemplo:

"Has completado 5 sesiones."

### Tendencias

Ejemplos:

"Tu constancia ha aumentado durante las últimas semanas."

"Tu rendimiento se mantiene estable."

# Gráficas

Tipos:

## Gráfica semanal

Muestra:

- días entrenados;
- minutos.

## Gráfica mensual

Muestra:

- evolución media;
- categorías practicadas.

## Comparación con línea base

Mostrar:

"Comparado con tu primera evaluación"

Nunca:

"Has empeorado."

# 6.10 Panel del Cuidador

## Objetivo

Facilitar acompañamiento.

Información visible:

- última sesión;
- días activos;
- tiempo semanal;
- tendencia general.

Ejemplos:

"Ha mantenido una buena constancia esta semana."

Sugerencias:

"Puedes acompañarle realizando juntos una sesión corta."

No mostrar:

- puntuaciones negativas;
- diagnósticos;
- alertas alarmantes.

# 6.11 Generación de Ejercicios Aleatorios

Los ejercicios deberán generarse dinámicamente.

Sistema:

ExerciseGeneratorService

Funciones:

- seleccionar categoría;
- seleccionar nivel;
- evitar repetición;
- crear variante;
- guardar historial.

## Reglas anti repetición

No repetir:

- mismo conjunto visual;
- misma secuencia;
- misma combinación;

durante las últimas N sesiones.

# 6.12 Preparación para Futuras Mejoras

La arquitectura permitirá añadir:

- ejercicios con inteligencia artificial;
- reconocimiento de voz;
- personalización avanzada;
- ejercicios familiares;
- ejercicios culturales por país;
- recomendaciones personalizadas;
- integración con dispositivos inteligentes.

# Orden de Implementación Funcional

- Crear motor base de ejercicios.
- Implementar memoria.
- Implementar atención.
- Implementar lenguaje.
- Implementar velocidad.
- Crear niveles.
- Implementar scoring.
- Implementar adaptación.
- Crear logros.
- Crear progreso.
- Crear panel cuidador.
- Añadir generación avanzada de variantes.