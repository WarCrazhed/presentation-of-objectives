// Tareas de noviembre–diciembre 2026 apoyadas con IA (tarjetas terminadas en Trello, tablero de accountability, al 3 dic).
// Horas: estimaciones comparativas (manual vs. asistido con IA).
export const periodoIA = { etiqueta: "noviembre y diciembre 2026", anterior: "septiembre y octubre 2026" };

/*
 * Resumen del periodo anterior, para comparar. Sale de la versión de este archivo del
 * reporte de sep–oct (commit 020f3a4). Al cargar un periodo nuevo: calcula este resumen
 * con la lista que vas a reemplazar, pégalo aquí y actualiza periodoIA.
 */
export const resumenIAAnterior = {
    tareas: 77,
    manualHoras: 668,
    iaHoras: 213,
    porPlataforma: {
        "SuiteDO": { tareas: 26, manualHoras: 250, iaHoras: 80 },
        "Humana11": { tareas: 14, manualHoras: 94, iaHoras: 32 },
        "Talento": { tareas: 11, manualHoras: 73, iaHoras: 24 },
        "UHE": { tareas: 13, manualHoras: 130, iaHoras: 39 },
        "Criba-Mentores": { tareas: 7, manualHoras: 62, iaHoras: 19 },
        "Otros": { tareas: 6, manualHoras: 59, iaHoras: 19 }
    }
};

export const tareasIA = [
    // SuiteDO
    { plataforma: "SuiteDO", tarea: "Componentizar el frontend en React: componentes base, bundles de participante, migración del admin, accesibilidad y colores estandarizados", cat: "Deuda Técnica", manualHoras: 40, iaHoras: 12 },
    { plataforma: "SuiteDO", tarea: "Gestión de diagnósticos por cliente: cuáles puede usar y cuántos puede aplicar", cat: "Funcionalidad", manualHoras: 16, iaHoras: 5 },
    { plataforma: "SuiteDO", tarea: "Topar el número de diagnósticos", cat: "Funcionalidad", manualHoras: 6, iaHoras: 2 },
    { plataforma: "SuiteDO", tarea: "Topar el uso de IA", cat: "IA / Chatbot", manualHoras: 6, iaHoras: 2 },
    { plataforma: "SuiteDO", tarea: "Elegir el modelo de Gemini según el uso (potente en reportes, económico en Humi)", cat: "IA / Chatbot", manualHoras: 6, iaHoras: 2 },
    { plataforma: "SuiteDO", tarea: "Mandar los reportes de IA y los Excel pesados a la cola de trabajos (costo de IA 5 veces menor)", cat: "Infraestructura", manualHoras: 12, iaHoras: 4 },
    { plataforma: "SuiteDO", tarea: "Vigencia de accesos (inicio y fin) para clientes autenticables", cat: "Seguridad", manualHoras: 8, iaHoras: 3 },
    { plataforma: "SuiteDO", tarea: "Reporte de usuarios, vigencia y diagnósticos disponibles en el dashboard de clientes", cat: "Funcionalidad", manualHoras: 8, iaHoras: 3 },
    { plataforma: "SuiteDO", tarea: "Reacomodar el dashboard para no saturar la información visible", cat: "Frontend / UX", manualHoras: 6, iaHoras: 2 },
    { plataforma: "SuiteDO", tarea: "Optimizar las 2 pantallas más lentas (lista de aplicados 7.6 s y tablero NOM-035 8.3 s) a menos de 1 s", cat: "Infraestructura", manualHoras: 16, iaHoras: 5 },
    { plataforma: "SuiteDO", tarea: "Guardar respuestas por pantalla, con llave de seguridad, para que el participante no pierda su avance", cat: "Funcionalidad", manualHoras: 12, iaHoras: 4 },
    { plataforma: "SuiteDO", tarea: "Guardar en caché el cuestionario al entrar, para abaratar las entradas masivas", cat: "Infraestructura", manualHoras: 6, iaHoras: 2 },
    { plataforma: "SuiteDO", tarea: "Ajustes de servidor: nginx worker_connections de 768 a 4096 y 20 procesos PHP con www.conf propio", cat: "Infraestructura", manualHoras: 6, iaHoras: 2 },
    { plataforma: "SuiteDO", tarea: "Límite de peticiones propio para las rutas públicas del participante", cat: "Seguridad", manualHoras: 4, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Destrabar los correos de invitación atorados en una fila sin atender en producción", cat: "Infraestructura", manualHoras: 8, iaHoras: 3 },
    { plataforma: "SuiteDO", tarea: "Usar solo variables de entorno obligatorias, no opcionales", cat: "Deuda Técnica", manualHoras: 4, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Parchear vulnerabilidad de PHP", cat: "Seguridad", manualHoras: 3, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Cambiar la BD de MySQL a MariaDB, como en producción", cat: "Base de Datos", manualHoras: 4, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Vista general del progreso de los participantes", cat: "Funcionalidad", manualHoras: 8, iaHoras: 3 },
    { plataforma: "SuiteDO", tarea: "Reportes de desempeño 360 por persona (participante, pregunta y resultado)", cat: "Funcionalidad", manualHoras: 8, iaHoras: 3 },
    { plataforma: "SuiteDO", tarea: "Reportes por perspectiva para cada autoevaluado", cat: "Funcionalidad", manualHoras: 6, iaHoras: 2 },
    { plataforma: "SuiteDO", tarea: "Un solo diagnóstico 360 para varias perspectivas", cat: "Funcionalidad", manualHoras: 4, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Mostrar lo que contestó cada participante en el diagnóstico NOM-035 (Segadi)", cat: "Funcionalidad", manualHoras: 6, iaHoras: 2 },
    { plataforma: "SuiteDO", tarea: "Tomar en cuenta a los participantes en los reportes de un diagnóstico", cat: "Funcionalidad", manualHoras: 4, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Resolver por qué no aparecían los diagnósticos NineBox", cat: "Funcionalidad", manualHoras: 4, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Distintas presentaciones para las preguntas de escala y sus textos en diagnósticos personalizados", cat: "Frontend / UX", manualHoras: 8, iaHoras: 3 },
    { plataforma: "SuiteDO", tarea: "Mini tutorial en infografía para añadir participantes a un diagnóstico", cat: "Frontend / UX", manualHoras: 4, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Descripción de cada diagnóstico y nuevo orden de opciones al aplicarlo", cat: "Frontend / UX", manualHoras: 4, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Ocultar la descarga del cuestionario PDF si el participante ya terminó", cat: "Frontend / UX", manualHoras: 2, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Evitar «null» en el nombre del PDF cuando el participante no registró apellido", cat: "Calidad", manualHoras: 2, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Corregir el diseño del buscador en Mostrar Plantillas", cat: "Frontend / UX", manualHoras: 2, iaHoras: 1 },
    { plataforma: "SuiteDO", tarea: "Revisar por qué algunos correos se atoraban", cat: "Calidad", manualHoras: 4, iaHoras: 1 },

    // Humana11 (sitio público, web, admin y comunidad)
    { plataforma: "Humana11", tarea: "Actualizar la información de EGAFI para febrero 2027", cat: "Frontend / UX", manualHoras: 3, iaHoras: 1 },
    { plataforma: "Humana11", tarea: "Ocultar EGAFI temporalmente y quitar del modal inicial las fechas ya transcurridas", cat: "Frontend / UX", manualHoras: 4, iaHoras: 1 },
    { plataforma: "Humana11", tarea: "Filtro backdrop-blur en la barra de navegación", cat: "Frontend / UX", manualHoras: 2, iaHoras: 1 },

    { plataforma: "Humana11", tarea: "Corregir las capas de las notificaciones y algunas barras de búsqueda", cat: "Frontend / UX", manualHoras: 4, iaHoras: 1 },
    { plataforma: "Humana11", tarea: "Al cambiar el estatus de una tarea en el tablero, marcarla como ganada en lugar de borrarla", cat: "Funcionalidad", manualHoras: 4, iaHoras: 1 },
    { plataforma: "Humana11", tarea: "Plazo de pago de 6 meses en «A meses»", cat: "Funcionalidad", manualHoras: 3, iaHoras: 1 },
    { plataforma: "Humana11", tarea: "Todas las áreas en el formulario de facturas", cat: "Funcionalidad", manualHoras: 3, iaHoras: 1 },
    { plataforma: "Humana11", tarea: "Describir la línea de negocio para evitar que se capture «servicios profesionales»", cat: "Funcionalidad", manualHoras: 3, iaHoras: 1 },
    { plataforma: "Humana11", tarea: "Comunidad: corregir el diseño responsivo de la parte superior", cat: "Frontend / UX", manualHoras: 3, iaHoras: 1 },
    { plataforma: "Humana11", tarea: "Comunidad: notificaciones no leídas primero y botón «Ver más»", cat: "Frontend / UX", manualHoras: 4, iaHoras: 1 },

    { plataforma: "Humana11", tarea: "Módulo de coordinadores", cat: "Funcionalidad", manualHoras: 16, iaHoras: 5 },
    { plataforma: "Humana11", tarea: "Cambiar el estado de los usuarios", cat: "Funcionalidad", manualHoras: 6, iaHoras: 2 },
    { plataforma: "Humana11", tarea: "Planeación del módulo de Registro Laboral", cat: "Funcionalidad", manualHoras: 8, iaHoras: 3 },
    { plataforma: "Humana11", tarea: "Parchear vulnerabilidad de PHP", cat: "Seguridad", manualHoras: 3, iaHoras: 1 },
    { plataforma: "Humana11", tarea: "Cambiar la BD de MySQL a MariaDB, como en producción", cat: "Base de Datos", manualHoras: 4, iaHoras: 1 },

    // Talento
    { plataforma: "Talento", tarea: "Parchear vulnerabilidad de PHP", cat: "Seguridad", manualHoras: 3, iaHoras: 1 },
    { plataforma: "Talento", tarea: "Cambiar la BD de MySQL a MariaDB, como en producción", cat: "Base de Datos", manualHoras: 4, iaHoras: 1 },

    // UHE
    { plataforma: "UHE", tarea: "Parchear vulnerabilidad de PHP", cat: "Seguridad", manualHoras: 3, iaHoras: 1 },
    { plataforma: "UHE", tarea: "Cambiar la BD de MySQL a MariaDB, como en producción", cat: "Base de Datos", manualHoras: 4, iaHoras: 1 },
    { plataforma: "UHE", tarea: "Cambiar el correo de contacto a contacto@humana11.com", cat: "Funcionalidad", manualHoras: 1, iaHoras: 1 },

    // Criba-Mentores
    { plataforma: "Criba-Mentores", tarea: "Cambiar la BD de MySQL a MariaDB, como en producción", cat: "Base de Datos", manualHoras: 4, iaHoras: 1 },
];
