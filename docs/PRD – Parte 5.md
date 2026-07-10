# PRD - Aplicación de Entrenamiento Cognitivo para Personas Mayores

## Parte 5 - Decisiones Finales de Producto, Operación, Despliegue, Analítica y Evolución

# 20\. Identidad Definitiva del Producto

## Nombre del producto

### Español

# Recuerdo Activo

### Inglés

# Active Recall

## Concepto de marca

Recuerdo Activo representa una herramienta de acompañamiento diario para ayudar a mantener la mente activa mediante ejercicios sencillos, agradables y personalizados.

La marca debe transmitir:

- cercanía;
- confianza;
- acompañamiento;
- progreso;
- bienestar.

## Mensaje principal

"Pequeños ejercicios diarios para mantener tu mente activa."

## Mensajes secundarios

"Cada día es una oportunidad para seguir practicando."

"Tu constancia es tu mayor logro."

# 21\. Flujo Definitivo del Cuidador

## Modelo aprobado

El cuidador inicia la configuración del usuario adulto mayor.

## Flujo

### Paso 1

El cuidador crea su cuenta.

Datos:

- nombre;
- correo;
- PIN o contraseña.

### Paso 2

Crea el perfil del adulto mayor.

Datos:

- nombre;
- alias opcional;
- edad aproximada;
- idioma;
- preferencias iniciales.

### Paso 3

Define:

- PIN de acceso de cuatro dígitos;
- nivel inicial recomendado;
- configuración de accesibilidad.

### Paso 4

El adulto mayor accede mediante:

Nombre + PIN.

## Ventajas

Este flujo reduce:

- dificultad tecnológica;
- errores de registro;
- frustración inicial.

# 22\. Recuperación del PIN

## Modelo aprobado

Sistema combinado:

A + B.

## Opción A

El cuidador puede:

- acceder al panel;
- generar un nuevo PIN;
- entregarlo al usuario.

## Opción B

Enviar recuperación mediante correo electrónico del cuidador.

## Reglas

Nunca enviar PIN en texto plano almacenado.

El sistema deberá:

- generar nuevo PIN;
- almacenar hash;
- invalidar el anterior.

# 23\. Catálogo Inicial de Ejercicios MVP

## Total inicial

20 ejercicios base.

Cada ejercicio tendrá cientos de variantes.

## Memoria

5 ejercicios:

- secuencia de imágenes;
- parejas tipo Memory;
- recordar palabras;
- recordar ubicaciones;
- asociación imagen-concepto.

## Atención

5 ejercicios:

- encontrar símbolos;
- diferencias visuales;
- búsqueda de elementos;
- selección por categoría;
- atención sostenida.

## Lenguaje

5 ejercicios:

- imagen-palabra;
- completar frases;
- categorías;
- asociaciones;
- recordar nombres.

## Velocidad de Procesamiento

5 ejercicios:

- comparación visual;
- decisiones simples;
- ordenar secuencias;
- clasificación rápida;
- elección entre opciones.

# 24\. Evaluación Inicial Definitiva

## Objetivo

Personalizar la experiencia.

No representa diagnóstico médico.

## Duración

5-10 minutos.

## Ejercicios incluidos

6 ejercicios:

Memoria:

- 2 ejercicios.

Atención:

- 2 ejercicios.

Lenguaje:

- 1 ejercicio.

Velocidad:

- 1 ejercicio.

## Resultado mostrado

Ejemplo:

"Tu nivel inicial nos ayuda a preparar ejercicios adecuados para ti."

Nunca mostrar:

- aprobado;
- suspendido;
- diagnóstico.

# 25\. Frecuencia de Entrenamiento

## Configuración recomendada

Entrenamiento diario.

## Flexibilidad

El usuario puede descansar.

La aplicación nunca penalizará días sin actividad.

## Mensaje

Correcto:

"Cuando estés preparado, continuamos juntos."

Incorrecto:

"Has perdido tu rutina."

# 26\. Sistema de Recordatorios

## Modelo aprobado

Horario configurable.

Configuración:

Usuario o cuidador puede seleccionar:

- hora;
- días;
- activar/desactivar.

Ejemplo:

10:00 AM

Mensaje:

"Buenos días. ¿Quieres dedicar unos minutos a activar tu mente?"

# 27\. Privacidad y Cumplimiento Legal

## Implementación posterior

Se añadirá después de construir la aplicación funcional.

Elementos previstos:

- política de privacidad;
- términos de uso;
- consentimiento informado;
- gestión de datos personales;
- eliminación de cuenta;
- exportación de datos.

Principio:

Recoger únicamente información necesaria.

# 28\. Panel Administrador Interno

## Fuera del MVP inicial

Será desarrollado posteriormente.

Funciones previstas:

Gestión de ejercicios:

- crear ejercicios;
- modificar variantes;
- activar/desactivar contenido.

Gestión de usuarios:

- métricas generales;
- soporte;
- mantenimiento.

Gestión de idiomas:

- traducciones;
- textos.

# 29\. Diseño de Base de Datos Final

Además del modelo inicial, se incorporan tablas adicionales recomendadas.

## audit_logs

Registro interno de acciones importantes.

Ejemplos:

- cambio de PIN;
- generación de reportes;
- cambios de configuración.

## user_devices

Gestión de dispositivos.

Campos:

- usuario;
- navegador;
- sistema operativo;
- fecha última conexión.

## notification_preferences

Preferencias de recordatorios.

Campos:

- horario;
- días activos;
- tipo de mensajes.

## exercise_attempts

Registro detallado de intentos.

Campos:

- ejercicio;
- respuesta;
- tiempo;
- resultado.

## consent_records

Preparación para cumplimiento legal.

Campos:

- usuario;
- tipo de consentimiento;
- fecha;
- versión.

# 30\. Estrategia de Despliegue Recomendada

## Arquitectura MVP

Usuario  
<br/>↓  
<br/>PWA Recuerdo Activo  
<br/>↓  
<br/>Laravel + Inertia + React  
<br/>↓  
<br/>Servidor VPS  
<br/>↓  
<br/>Supabase PostgreSQL + Storage

# Backend Hosting recomendado

## Laravel Forge + DigitalOcean

Ventajas:

- despliegues sencillos;
- SSL automático;
- backups;
- monitorización;
- bajo mantenimiento.

# Base de datos

## Supabase Cloud PostgreSQL

Responsabilidades:

- base de datos;
- almacenamiento;
- backups;
- escalabilidad.

# Entornos

Crear tres ambientes:

## Desarrollo

Para programación.

## Staging

Para pruebas.

## Producción

Aplicación real.

# 31\. Analítica del Producto

## Objetivo

Mejorar la experiencia sin invadir privacidad.

## Métricas MVP

### Sesiones completadas

Medir:

- cantidad;
- frecuencia;
- duración.

### Ejercicios más utilizados

Analizar:

- categorías favoritas;
- ejercicios con mayor participación.

### Abandono

Medir:

- ejercicios abandonados;
- pantallas donde se pierde interacción;
- sesiones incompletas.

### Dificultad promedio

Analizar:

- nivel utilizado;
- cambios automáticos;
- adaptación del sistema.

## No medir inicialmente

No recopilar:

- datos clínicos;
- diagnósticos;
- información médica sensible.

# 32\. Decisiones Finales de Producto Confirmadas

## Producto

Recuerdo Activo / Active Recall.

## Plataforma

PWA instalable.

## Usuarios

Usuario adulto mayor.

Cuidador/familiar.

## Acceso

Nombre + PIN.

## Entrenamiento

Diario con descanso flexible.

## Ejercicios

20 iniciales con generación dinámica.

## Audio

Web Speech API.

## Diseño

Cálido, amigable e ilustrado.

## Datos

Laravel + Supabase PostgreSQL.

## Futuro

Preparado para:

- IA;
- más ejercicios;
- idiomas;
- administración avanzada;
- integraciones externas.

# 33\. Estado del PRD

Documento listo para iniciar la fase de construcción.

Antes de generar código, el equipo de desarrollo deberá:

- Revisar todas las partes del PRD.
- Confirmar comprensión.
- Crear arquitectura inicial del proyecto.
- Validar modelo de datos.
- Iniciar implementación por fases.

La aplicación debe mantenerse siempre alineada con la misión principal:

Crear una experiencia amable y accesible que ayude a las personas mayores a mantener su mente activa mediante pequeños hábitos diarios.