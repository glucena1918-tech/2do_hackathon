# PRD - Aplicación de Entrenamiento Cognitivo para Personas Mayores

## Parte 2 - Arquitectura de Datos, Supabase/PostgreSQL, Backend, Seguridad y Lógica de Negocio

# 4\. Arquitectura de Datos y Flujo

La arquitectura seguirá una separación clara entre:

- Frontend (React + Inertia)
- Backend (Laravel)
- Base de datos (Supabase PostgreSQL)
- Almacenamiento de archivos (Supabase Storage)
- Servicios internos (Laravel Services)
- Jobs y Colas (Laravel Queues)

Toda la lógica de negocio deberá residir en Laravel. El frontend nunca realizará cálculos de puntuación, adaptación de dificultad o progreso.

# Arquitectura General

React + Inertia  
<br/>│  
<br/>Laravel Controllers  
<br/>│  
<br/>Laravel Services  
<br/>│  
<br/>Repositories  
<br/>│  
<br/>Supabase PostgreSQL  
<br/>│  
<br/>Supabase Storage

Toda la comunicación será mediante Controllers → Services → Repositories.

Nunca acceder directamente a la base de datos desde los Controllers.

# Modelo de Datos

## Tabla: users

Información principal del usuario.

Campos:

- id
- uuid
- first_name
- nickname (opcional)
- pin_hash
- preferred_language
- font_size
- voice_enabled
- speech_speed
- difficulty_level
- birth_year
- avatar
- last_login_at
- created_at
- updated_at

## Tabla: caregivers

Datos del cuidador.

Campos:

- id
- uuid
- user_id
- name
- email
- relationship
- notifications_enabled

Un usuario puede tener varios cuidadores.

## Tabla: cognitive_assessments

Resultado de la evaluación inicial.

Campos:

- id
- user_id
- memory_score
- attention_score
- language_score
- processing_speed_score
- overall_score
- difficulty_recommended
- completed_at

Esta tabla nunca será modificada.

Representa la línea base.

## Tabla: exercise_categories

Tipos de entrenamiento.

Ejemplos:

- Memoria
- Atención
- Lenguaje
- Velocidad
- Mixto

## Tabla: exercises

Catálogo completo.

Campos:

- id
- category_id
- title
- description
- instructions
- estimated_duration
- minimum_level
- maximum_level
- active

## Tabla: exercise_variants

Cada ejercicio podrá generar cientos de variantes.

Campos:

- id
- exercise_id
- difficulty
- payload_json
- estimated_seconds

El campo payload_json almacenará la configuración necesaria para construir el ejercicio dinámicamente.

Ejemplo:

{  
"images":\[...\],  
"correct_sequence":\[...\],  
"decoys":\[...\]  
}

## Tabla: training_sessions

Cada sesión diaria.

Campos:

- id
- user_id
- started_at
- finished_at
- duration_seconds
- score
- completed
- adaptive_level_used

## Tabla: session_exercises

Ejercicios realizados dentro de una sesión.

Campos:

- id
- session_id
- exercise_variant_id
- score
- mistakes
- hints_used
- response_time

## Tabla: achievements

Catálogo de insignias.

Ejemplos:

- Primera sesión
- Primera semana
- Primer mes
- 100 ejercicios
- Constancia

## Tabla: user_achievements

Relación usuario-logros.

Campos:

- user_id
- achievement_id
- unlocked_at

## Tabla: weekly_statistics

Resumen semanal.

Campos:

- week
- year
- user_id
- average_score
- average_time
- completed_sessions
- memory_average
- attention_average
- language_average

## Tabla: monthly_statistics

Resumen mensual.

## Tabla: reports

Historial de PDFs generados.

Campos:

- user_id
- filename
- storage_path
- generated_at

## Tabla: notifications

Recordatorios.

Tipos:

- Entrenamiento
- Felicitación
- Logro
- Recordatorio

## Tabla: settings

Configuraciones globales.

## Tabla: translations

Preparación para múltiples idiomas.

# Relaciones

User

↓

Caregivers

↓

Training Sessions

↓

Session Exercises

↓

Exercise Variants

↓

Exercises

↓

Categories

User

↓

Achievements

↓

UserAchievements

User

↓

Weekly Statistics

↓

Monthly Statistics

User

↓

Reports

# Reglas de Integridad

Nunca eliminar sesiones.

Nunca eliminar resultados.

Nunca sobrescribir la evaluación inicial.

Todos los cambios importantes deberán quedar registrados.

# Almacenamiento (Supabase Storage)

Buckets:

avatars/

reports/

illustrations/

exercise-images/

audio-cache/

No almacenar archivos dentro de la base de datos.

# Seguridad

## PIN

Nunca guardar el PIN en texto plano.

Siempre utilizar:

Laravel Hash::make()

Verificación mediante Hash::check().

## Acceso

Usuario

↓

Nombre

↓

PIN

↓

Laravel Session

↓

Acceso

# Roles

## Usuario

Puede:

- entrenar
- consultar progreso
- descargar reportes
- modificar preferencias

No puede:

- editar resultados históricos
- eliminar sesiones

## Cuidador

Puede:

- consultar estadísticas
- descargar reportes
- compartir PDFs
- modificar datos básicos del usuario
- administrar configuraciones

No puede alterar resultados de ejercicios.

# Políticas de Acceso

Cada consulta deberá validar:

UserID == SessionUser

No se permitirá consultar datos de otros usuarios.

# Services de Laravel

## AuthenticationService

Responsabilidades

- login
- logout
- validar PIN
- crear usuario

## AssessmentService

Responsable de:

- evaluación inicial
- cálculo de línea base

## TrainingService

Responsable de:

- iniciar sesión
- finalizar sesión
- almacenar resultados

## AdaptiveDifficultyService

Responsable de:

- analizar últimas sesiones
- recomendar nivel
- detectar frustración
- detectar mejora

## ExerciseGeneratorService

Generará ejercicios dinámicamente.

Nunca repetirá variantes recientes.

## ProgressService

Calcula:

- medias
- tendencias
- estabilidad
- comparación con línea base

## AchievementService

Gestiona:

- medallas
- hitos
- desbloqueos

## ReportService

Genera PDFs.

## NotificationService

Envía:

- recordatorios
- felicitaciones
- mensajes positivos

# Repositories

Cada entidad tendrá su propio Repository.

Ejemplo:

UserRepository

TrainingRepository

ExerciseRepository

StatisticsRepository

AchievementRepository

ReportRepository

NotificationRepository

# Jobs

Los procesos pesados se ejecutarán mediante colas.

Ejemplos:

GeneratePdfJob

CalculateStatisticsJob

GenerateWeeklySummaryJob

GenerateMonthlySummaryJob

AwardAchievementsJob

GenerateExerciseVariantsJob

# Eventos

Eventos principales:

TrainingCompleted

AssessmentCompleted

AchievementUnlocked

ReportGenerated

DifficultyChanged

# Listeners

Ejemplos:

Actualizar estadísticas

Generar medallas

Enviar felicitaciones

Crear reporte automático

# Algoritmo de Persistencia

Cada respuesta del usuario se almacenará inmediatamente.

No esperar al final de la sesión.

Esto evita pérdida de información si la aplicación se cierra.

# Caché

Laravel Cache almacenará:

- ejercicios recientes
- estadísticas frecuentes
- configuración

Reduciendo consultas repetitivas.

# API Interna

Aunque se utilice Inertia, toda la lógica deberá diseñarse como si existiera una API REST preparada para futuras aplicaciones móviles nativas.

# Preparación para Escalabilidad

La arquitectura deberá permitir incorporar posteriormente:

- nuevos tipos de ejercicios
- inteligencia artificial
- recomendaciones personalizadas
- múltiples cuidadores
- sincronización entre dispositivos
- nuevos idiomas
- exportación clínica
- integración con wearables
- telemedicina

Sin necesidad de modificar el modelo de datos existente.

# Restricciones Técnicas

Nunca realizar cálculos de progreso en React.

Nunca almacenar puntuaciones únicamente en el navegador.

Toda decisión relacionada con:

- dificultad,
- estadísticas,
- tendencias,
- logros,
- reportes,

deberá calcularse exclusivamente en Laravel para garantizar consistencia y seguridad.