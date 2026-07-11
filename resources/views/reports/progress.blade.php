<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Reporte de Progreso Cognitivo</title>
    <style>
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            color: #334155;
            margin: 0;
            padding: 0;
            line-height: 1.5;
        }
        .header {
            border-bottom: 3px solid #4f46e5;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .logo-title {
            font-size: 26px;
            font-weight: bold;
            color: #1e1b4b;
        }
        .sub-logo {
            font-size: 12px;
            font-weight: bold;
            color: #4f46e5;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .meta-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }
        .meta-table td {
            padding: 6px 0;
            vertical-align: top;
            font-size: 14px;
        }
        .meta-title {
            font-weight: bold;
            color: #64748b;
            width: 35%;
        }
        .meta-value {
            color: #1e293b;
        }
        .section-title {
            font-size: 18px;
            font-weight: bold;
            color: #1e293b;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 6px;
            margin-top: 30px;
            margin-bottom: 15px;
        }
        .stats-grid {
            width: 100%;
            margin-bottom: 25px;
        }
        .stats-card {
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 15px;
            text-align: center;
            width: 30%;
        }
        .stats-val {
            font-size: 24px;
            font-weight: bold;
            color: #4f46e5;
            margin-top: 5px;
        }
        .stats-lbl {
            font-size: 11px;
            font-weight: bold;
            color: #64748b;
            text-transform: uppercase;
        }
        .data-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
            margin-bottom: 30px;
        }
        .data-table th {
            background-color: #f1f5f9;
            color: #475569;
            font-weight: bold;
            text-align: left;
            padding: 10px 12px;
            font-size: 13px;
            border-bottom: 2px solid #cbd5e1;
        }
        .data-table td {
            padding: 10px 12px;
            font-size: 13px;
            border-bottom: 1px solid #e2e8f0;
        }
        .footer {
            margin-top: 50px;
            border-top: 1px solid #e2e8f0;
            padding-top: 15px;
            font-size: 11px;
            color: #94a3b8;
            text-align: center;
        }
    </style>
</head>
<body>
    <div className="header">
        <table style="width: 100%;">
            <tr>
                <td>
                    <div className="logo-title">Recuerdo Activo</div>
                    <div className="sub-logo">Reporte de Desempeño Cognitivo</div>
                </td>
                <td style="text-align: right; font-size: 12px; color: #64748b; vertical-align: bottom;">
                    Generado el: {{ $generated_at }}
                </td>
            </tr>
        </table>
    </div>

    <table className="meta-table">
        <tr>
            <td className="meta-title">Adulto Mayor:</td>
            <td className="meta-value">{{ $user->nickname ?: $user->first_name }}</td>
            <td className="meta-title">Cuidador / Familiar:</td>
            <td className="meta-value">{{ $caregiver->name }}</td>
        </tr>
        <tr>
            <td className="meta-title">Año de Nacimiento:</td>
            <td className="meta-value">{{ $user->birth_year ?: 'No registrado' }}</td>
            <td className="meta-title">Relación:</td>
            <td className="meta-value">{{ $caregiver->relationship ?: 'Cuidador' }}</td>
        </tr>
        <tr>
            <td className="meta-title">Nivel de Dificultad actual:</td>
            <td className="meta-value">Nivel {{ $user->difficulty_level }}</td>
            <td className="meta-title">Correo de contacto:</td>
            <td className="meta-value">{{ $caregiver->email }}</td>
        </tr>
    </table>

    <div className="section-title">Resumen de Actividad</div>
    <table className="stats-grid" style="width: 100%;">
        <tr>
            <td className="stats-card">
                <div className="stats-lbl">Sesiones Realizadas</div>
                <div className="stats-val">{{ $total_sessions }}</div>
            </td>
            <td style="width: 5%;"></td>
            <td className="stats-card">
                <div className="stats-lbl">Puntuación Promedio</div>
                <div className="stats-val">{{ round($avg_score) }} pts</div>
            </td>
            <td style="width: 5%;"></td>
            <td className="stats-card">
                <div className="stats-lbl">Racha de Constancia</div>
                <div className="stats-val">{{ $streak }} días</div>
            </td>
        </tr>
    </table>

    <div className="section-title">Historial de Sesiones Recientes</div>
    <table className="data-table">
        <thead>
            <tr>
                <th>Fecha y Hora</th>
                <th>Área Cognitiva principal</th>
                <th>Dificultad</th>
                <th>Puntuación</th>
                <th>Duración</th>
                <th>Estado</th>
            </tr>
        </thead>
        <tbody>
            @forelse($sessions as $sess)
                <tr>
                    <td>{{ $sess->finished_at ? $sess->finished_at->format('d/m/Y H:i') : $sess->started_at->format('d/m/Y H:i') }}</td>
                    <td>Multidisciplinar</td>
                    <td>Nivel {{ $sess->adaptive_level_used }}</td>
                    <td><strong>{{ round($sess->score) }} pts</strong></td>
                    <td>{{ floor($sess->duration_seconds / 60) }}m {{ $sess->duration_seconds % 60 }}s</td>
                    <td>{{ $sess->completed ? 'Completado' : 'Incompleto' }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="6" style="text-align: center; color: #94a3b8;">No se registran entrenamientos completados en este periodo.</td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <div className="footer">
        <p>Recuerdo Activo - Plataforma de estimulación cognitiva diaria.</p>
        <p>Este reporte se genera con fines informativos de estimulación cerebral y no tiene validez como diagnóstico médico formal.</p>
    </div>
</body>
</html>
