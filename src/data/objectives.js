export const MONTHS = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

// Objetivos estratégicos 2027, copiados de strategic-planning: 1–9 de src/data/plan.json (importado el 2026-11-28)
// y 10–14, los que pidieron las áreas, de src/data/objetivos-areas-2027.ts. Los de 2026 están en el historial de git (commit 020f3a4).
// Mismo formato que 2026; `detalle` es la descripción de la tarea en el plan.
export const strategicObjectives = [
    {
        id: "1.0",
        name: "CRM",
        description: "Que el CRM sea la herramienta diaria del equipo, con toda la información comercial en un solo lugar",
        initiatives: [
            { id: "1.1", name: "Reportes", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0, 1, 2], detalle: "Definir y publicar los reportes del CRM con los que dirección da seguimiento comercial." },
            { id: "1.2", name: "Evitar clientes duplicados en el CRM", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Detectar y prevenir el registro de clientes duplicados en el CRM para mantener la información limpia y confiable. Lo pidió Desarrollo Organizacional; el CRM es el mismo que usa Vinculación." },
            { id: "1.3", name: "Actualización de clientes vía Excel", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Exportar la información de los clientes a Excel, actualizarla y volver a importarla para verificar que los datos estén completos y correctos. Incluye: exportar a Excel; actualizar la información; importar el archivo actualizado y verificarlo. Lo pidió Desarrollo Organizacional." },
            { id: "1.4", name: "Filtro de etiquetas en Tableros", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Filtro por etiquetas en los Tableros para calcular la venta total de forma precisa según la etiqueta seleccionada. Lo pidió Marketing." },
            { id: "1.5", name: "Importar leads al CRM con IA", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [1], detalle: "Agilizar el registro de leads en el CRM importándolos desde un archivo de Excel con inteligencia artificial, usando un prompt con instrucciones. Lo pidió Vinculación." },
            { id: "1.6", name: "Integración con la API de Meta", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [1, 2], detalle: "Conectar la API de Meta con el tablero de Marketing para consultar en un solo lugar los resultados de campañas y publicaciones. Lo pidió Marketing." },
            { id: "1.7", name: "Retroalimentación trimestral", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [2, 5, 8, 11], detalle: "Una sesión cada trimestre para recoger lo que el equipo opina del CRM y decidir qué ajustar." },
            { id: "1.8", name: "Capacitación trimestral", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [2, 5, 8, 11], detalle: "Una capacitación cada trimestre para usuarios nuevos y funciones nuevas del CRM." }
        ]
    },
    {
        id: "2.0",
        name: "SuiteDO",
        description: "Preparar SuiteDO para operar como SaaS con suscripción",
        initiatives: [
            { id: "2.1", name: "Gestión de Clientes", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: 0.5, meses: [0], detalle: "Módulo para dar de alta y administrar a los clientes (empresas) y a sus colaboradores." },
            { id: "2.2", name: "Gestión de Diagnósticos", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Crear, asignar y dar seguimiento a los diagnósticos que aplica cada cliente." },
            { id: "2.3", name: "Gestión para uso de IA", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Administrar el uso de las funciones de IA por cliente: qué incluye cada plan, límites y consumo." },
            { id: "2.4", name: "Planes de Suscripción", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0, 1], detalle: "Definir los planes del SaaS y el cobro recurrente de cada cliente." },
            { id: "2.5", name: "Realizar Pruebas", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [1], detalle: "Probar de punta a punta antes de publicar y corregir lo que se encuentre." },
            { id: "2.6", name: "Despliegue", meta: "100%", responsable: "Mario Zamora", avance: null, meses: [1], detalle: "Publicar en producción los módulos nuevos de SuiteDO." },
            { id: "2.7", name: "Separar la BD de SuiteDO en su propio servidor", meta: "100%", responsable: "Mario Zamora", avance: null, meses: [2], detalle: "Crear una instancia de base de datos solo para SuiteDO, migrar sus datos desde db-prod con respaldo previo y apuntar la aplicación al nuevo servidor, antes de que crezcan las licencias y membresías." }
        ]
    },
    {
        id: "3.0",
        name: "NPS (Plataforma)",
        description: "Que cada cliente califique la plataforma que usa (SuiteDO, Talento y UHE)",
        initiatives: [
            { id: "3.1", name: "SuiteDO", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [3], detalle: "Notificación dentro de SuiteDO: «¿Cómo calificas nuestra plataforma SuiteDO?». Incluye cuándo aparece, cada cuánto se repite y dónde se ven los resultados." },
            { id: "3.2", name: "Talento", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [4], detalle: "Notificación dentro de Talento: «¿Cómo calificas nuestra plataforma Talento?». Incluye cuándo aparece, cada cuánto se repite y dónde se ven los resultados." },
            { id: "3.3", name: "UHE", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [5], detalle: "Notificación dentro de UHE: «¿Cómo calificas nuestra plataforma UHE?». Incluye cuándo aparece, cada cuánto se repite y dónde se ven los resultados." }
        ]
    },
    {
        id: "4.0",
        name: "App Checador",
        description: "Poner en marcha el registro de la jornada laboral con kiosco en tablet Android",
        initiatives: [
            { id: "4.1", name: "Realizar Pruebas", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Probar el kiosco en sitio: marcas con gafete o PIN, foto de evidencia y funcionamiento sin conexión." },
            { id: "4.2", name: "Reportes", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Reportes de asistencia y exportación para nómina y para la STPS." }
        ]
    },
    {
        id: "5.0",
        name: "Cursos Virtuales UHE",
        description: "Cursos en línea con videos de los mentores dentro de la plataforma de la UHE",
        initiatives: [
            { id: "5.1", name: "Planificación y diseño", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [1], detalle: "Definir cómo sube y organiza el mentor sus videos, y cómo el alumno encuentra el curso, ve las lecciones y lleva su avance." },
            { id: "5.2", name: "Crear bucket de R2 para videos de la UHE", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [1], detalle: "Crear en Cloudflare R2 un bucket solo para los videos de la UHE (p. ej. uhe-videos), en la misma cuenta pero separado de los respaldos, con sus propios permisos, dominio y CORS." },
            { id: "5.3", name: "Desarrollar BD", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [1, 2], detalle: "Modelo de datos de cursos, secciones, lecciones en video, inscripciones y avance del alumno por lección, conectado a los programas, módulos y mentores que ya existen en la UHE." },
            { id: "5.4", name: "Desarrollar Funcionalidad", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [2, 3], detalle: "Panel del mentor para subir videos y armar su curso (secciones, lecciones y materiales), y reproductor para el alumno con avance por lección y evaluación." },
            { id: "5.5", name: "Realizar Pruebas", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [3], detalle: "Probar de punta a punta antes de publicar, incluida la subida de videos grandes y la reproducción en celular y con conexión lenta, y corregir lo que se encuentre." },
            { id: "5.6", name: "Despliegue", meta: "universidadhumanaempresaria.com", responsable: "Mario Zamora", avance: null, meses: [4], detalle: "Publicar los cursos virtuales en universidadhumanaempresaria.com." },
            { id: "5.7", name: "Capacitación a mentores", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [4], detalle: "Enseñar a los mentores activos a subir sus videos, armar su curso y revisar el avance de sus alumnos." }
        ]
    },
    {
        id: "6.0",
        name: "App Móvil UHE",
        description: "App para Android y iPhone para tomar los cursos de la UHE desde el celular",
        initiatives: [
            { id: "6.1", name: "Tomar Curso Kotlin", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [4], detalle: "Capacitar al equipo en Kotlin para desarrollar la versión Android." },
            { id: "6.2", name: "Tomar Curso Swift", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [4], detalle: "Capacitar al equipo en Swift para desarrollar la versión iPhone." },
            { id: "6.3", name: "Cuentas de desarrollador (Google Play y Apple)", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [4], detalle: "Abrir las cuentas de desarrollador de Google Play y Apple a nombre de Humana11." },
            { id: "6.4", name: "Planificación y diseño", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [4, 5], detalle: "Definir las funciones de la app y diseñar sus pantallas." },
            { id: "6.5", name: "Desarrollar Funcionalidad", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [5, 6], detalle: "Construir la app conectada a la plataforma UHE." },
            { id: "6.6", name: "Realizar Pruebas", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [6], detalle: "Probar en teléfonos reales Android y iPhone antes de publicar." },
            { id: "6.7", name: "Despliegue", meta: "PlayStore", responsable: "Mario Zamora", avance: null, meses: [7], detalle: "Publicar la app en Google Play." },
            { id: "6.8", name: "Despliegue", meta: "AppStore", responsable: "Funcionalidad Tecnológica", avance: null, meses: [7, 8], detalle: "Publicar la app en App Store. La revisión de Apple puede tardar varios días." }
        ]
    },
    {
        id: "7.0",
        name: "Inventario",
        description: "Registrar y controlar los activos de la empresa en admin.humana11.com",
        initiatives: [
            { id: "7.1", name: "Planificación y diseño", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [8], detalle: "Definir con los usuarios qué se inventaría y cómo, y diseñar las pantallas." },
            { id: "7.2", name: "Desarrollar BD", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [8, 9], detalle: "Modelo de datos de activos, ubicaciones, responsables y movimientos." },
            { id: "7.3", name: "Desarrollar Funcionalidad", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [8, 9], detalle: "Alta, asignación, movimientos y reportes de activos." },
            { id: "7.4", name: "Realizar Pruebas", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [9], detalle: "Probar de punta a punta antes de publicar y corregir lo que se encuentre." },
            { id: "7.5", name: "Despliegue", meta: "admin.humana11.com", responsable: "Mario Zamora", avance: null, meses: [10], detalle: "Publicar el módulo en admin.humana11.com." },
            { id: "7.6", name: "Capacitación a usuarios", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [10], detalle: "Capacitar a quienes registran y consultan el inventario." }
        ]
    },
    {
        id: "8.0",
        name: "Sustitución de Orderly",
        description: "Reemplazar Orderly con un módulo propio en admin.humana11.com y darlo de baja",
        initiatives: [
            { id: "8.1", name: "Planificación y diseño", meta: null, responsable: "Funcionalidad Tecnológica y Administración", avance: null, meses: [3], detalle: "Revisar con Administración qué se usa hoy de Orderly y diseñar el reemplazo." },
            { id: "8.2", name: "Desarrollar BD", meta: null, responsable: "Funcionalidad Tecnológica", avance: null, meses: [3, 4], detalle: "Modelo de datos del sistema que reemplaza a Orderly." },
            { id: "8.3", name: "Desarrollar Funcionalidad", meta: null, responsable: "Funcionalidad Tecnológica", avance: null, meses: [4, 5], detalle: "Construir las funciones que hoy cubre Orderly." },
            { id: "8.4", name: "Realizar Pruebas", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [6], detalle: "Probar de punta a punta antes de publicar y corregir lo que se encuentre." },
            { id: "8.5", name: "Migración de datos de Orderly", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [6], detalle: "Pasar los datos históricos de Orderly al sistema nuevo y validar que cuadren." },
            { id: "8.6", name: "Despliegue", meta: "admin.humana11.com", responsable: "Mario Zamora", avance: null, meses: [7], detalle: "Publicar el módulo en admin.humana11.com." },
            { id: "8.7", name: "Capacitación y retiro de Orderly", meta: "100%", responsable: "Funcionalidad Tecnológica y Administración", avance: null, meses: [7], detalle: "Capacitar a los usuarios y dar de baja Orderly cuando el sistema nuevo esté estable." }
        ]
    },
    {
        id: "9.0",
        name: "Sistema de Tickets",
        description: "Que los usuarios reporten fallas y solicitudes y el equipo les dé seguimiento",
        initiatives: [
            { id: "9.1", name: "Planificación y diseño", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Definir categorías, flujo de atención y tiempos de respuesta." },
            { id: "9.2", name: "Desarrollar BD", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Modelo de datos de tickets, categorías, prioridades, estados y comentarios." },
            { id: "9.3", name: "Desarrollar Funcionalidad", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0, 1], detalle: "Levantar, asignar y comentar tickets, cambiar su estado y avisar a los involucrados." },
            { id: "9.4", name: "Realizar Pruebas", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [1], detalle: "Probar de punta a punta antes de publicar y corregir lo que se encuentre." },
            { id: "9.5", name: "Despliegue", meta: "admin.humana11.com", responsable: "Mario Zamora", avance: null, meses: [1], detalle: "Publicar el módulo en admin.humana11.com." },
            { id: "9.6", name: "Capacitación a usuarios", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [1], detalle: "Enseñar a los usuarios a levantar tickets y al equipo a atenderlos." }
        ]
    },
    {
        id: "10.0",
        name: "UHE",
        description: "Lo que pidió la UHE: diagnóstico B2C y cursos en tiempo real",
        initiatives: [
            { id: "10.1", name: "Diagnóstico UHE B2C", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [2, 3], detalle: "Diagnóstico en línea para el usuario final que, según sus respuestas, genera un reporte personalizado, le recomienda el curso EGAFI o EGD más adecuado y le muestra las próximas fechas para inscribirse. Incluye: el usuario contesta el diagnóstico; reporte con sus resultados; recomendación de EGAFI o EGD; fechas en que se imparten los cursos." },
            { id: "10.2", name: "Cursos virtuales en tiempo real", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [8, 9], detalle: "Cursos en vivo en la plataforma UHE donde los participantes interactúan con el instructor y el grupo durante la transmisión (preguntas, dinámicas y actividades)." }
        ]
    },
    {
        id: "11.0",
        name: "Vinculación",
        description: "Lo que pidió Vinculación: página web, admin.humana11.com y SuiteDO",
        initiatives: [
            { id: "11.1", name: "Usuario demo para Andrea", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Crear un usuario demo para Andrea, jefa del área de Vinculación, para que pueda mostrar y probar la plataforma." },
            { id: "11.2", name: "Correo de membresía SuiteDO según paquete", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [2], detalle: "Al entregar una membresía de SuiteDO, enviar automáticamente un correo con las características del paquete que eligió el cliente. Incluye: Esencial: 3 usuarios, 50 colaboradores; Profesional: 5 usuarios, 100 colaboradores; Premium: 10 usuarios, 250 colaboradores." },
            { id: "11.3", name: "Carrusel de fotos en Comunidad", meta: "humana11.com", responsable: "Funcionalidad Tecnológica", avance: null, meses: [2], detalle: "Mostrar en la sección Comunidad de la página web un carrusel con las fotos de los eventos y cursos, con opción de descargarlas." },
            { id: "11.4", name: "Filtros de búsqueda en Solicitantes", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [2], detalle: "Filtros en la vista de Solicitantes de admin.humana11.com para encontrar a los solicitantes según el curso de su interés. Incluye: filtro por EGAFI (de Liderazgo, de IA, …); filtro por EGD." }
        ]
    },
    {
        id: "12.0",
        name: "Desarrollo Organizacional",
        description: "Lo que pidió Desarrollo Organizacional: NPS y tablero de proyectos para el cliente",
        initiatives: [
            { id: "12.1", name: "Enviar NPS desde Humana11 y subirlo a SuiteDO", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Enviar la encuesta NPS a los clientes desde Humana11 y subir sus respuestas a SuiteDO, para medir la satisfacción de los clientes y consultarla en su panel." },
            { id: "12.2", name: "Tablero de proyectos presentable al cliente", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0, 1], detalle: "Tablero de proyectos tipo Trello o Project que se pueda presentar al cliente, para que conozca el avance de su proyecto de forma clara y visual. Incluye: tablero de tareas tipo Trello o Project; vista presentable al cliente con su avance." }
        ]
    },
    {
        id: "13.0",
        name: "Talento",
        description: "Lo que pidió Talento: publicidad en su página web e histórico de candidatos",
        initiatives: [
            { id: "13.1", name: "Publicidad en la página web de Talento", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [3], detalle: "Agregar a la página web de Talento publicidad de los servicios de Evaluación, Validación y Panel, para atraer a más clientes. Incluye: Evaluación; Validación; Panel." },
            { id: "13.2", name: "Histórico de candidatos", meta: "100%", responsable: "Funcionalidad Tecnológica", avance: null, meses: [4, 5], detalle: "Histórico de los candidatos para consultar su información y sus procesos anteriores en cualquier momento." }
        ]
    },
    {
        id: "14.0",
        name: "Marketing",
        description: "Lo que pidió Marketing: publicación programada de los programas formativos",
        initiatives: [
            { id: "14.1", name: "Programar la publicación de programas formativos", meta: "humana11.com", responsable: "Funcionalidad Tecnológica", avance: null, meses: [0], detalle: "Programar las fechas en que aparecen los programas formativos (EGD y EGAFI) en la página web, para que se publiquen solos en el momento indicado." },
        ]
    },
];
