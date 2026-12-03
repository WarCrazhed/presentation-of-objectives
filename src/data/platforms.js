// Actividad de noviembre y diciembre 2026, comparada con septiembre y octubre 2026 (al 3 oct). Consultada el 2026-12-03
// contra las BD del ecosistema en 216.238.86.245. Solo lectura, métricas agregadas.
//   metrics → cifras de uso del periodo (value) y del periodo anterior (prev)
//   records → elementos con nombre del periodo: diagnósticos, blogs, programas, módulos, vacantes
// Generado por scripts/uso-plataformas.mjs — no editar a mano si vas a regenerarlo.
export const periodo = { etiqueta: "noviembre y diciembre 2026", corte: "al 3 dic", anterior: "septiembre y octubre 2026 (al 3 oct)" };

export const platforms = [
    {
        id: 1,
        name: "Suitedo",
        img: "https://suitedo.com/resources/suitedo-logo.png",
        description: "Plataforma de desarrollo organizacional",
        metrics: [
            { label: "Personas que respondieron", value: 280, prev: 246, destacada: true, personas: true },
            { label: "Cuestionarios terminados", value: 251, prev: 227 },
            { label: "Diagnósticos aplicados", value: 21, prev: 12 }
        ],
        records: [
            {
                "name": "Humana11 - Diagnóstico",
                "date_start": "03 Noviembre 2026",
                "date_end": "11 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "Bachillerato - Lengua y Comunicación I",
                "date_start": "04 Noviembre 2026",
                "date_end": "13 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "EGD003 - 06",
                "date_start": "05 Noviembre 2026",
                "date_end": "03 Abril 2027",
                "status": "En curso"
            },
            {
                "name": "EGAFI Liderazgo - Sesión 1",
                "date_start": "06 Noviembre 2026",
                "date_end": "07 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "Desempeño 360 plantilla H11",
                "date_start": "09 Noviembre 2026",
                "date_end": "16 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "EGD003 - 07",
                "date_start": "12 Noviembre 2026",
                "date_end": "03 Abril 2027",
                "status": "En curso"
            },
            {
                "name": "EGAFI Liderazgo - Sesión 2",
                "date_start": "13 Noviembre 2026",
                "date_end": "14 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "DUBACANO - CLIMA LABORAL - APLICACIÓN 2026",
                "date_start": "17 Noviembre 2026",
                "date_end": "11 Diciembre 2026",
                "status": "En curso"
            },
            {
                "name": "DUBACANO - BACHILLERATO - INGLÉS",
                "date_start": "17 Noviembre 2026",
                "date_end": "21 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "DNC - DUBACANO - APLICACIÓN 2026",
                "date_start": "18 Noviembre 2026",
                "date_end": "11 Diciembre 2026",
                "status": "En curso"
            },
            {
                "name": "ZOKKO - DIAGNÓSTICO INICIAL",
                "date_start": "19 Noviembre 2026",
                "date_end": "30 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "EGD003 - 08",
                "date_start": "19 Noviembre 2026",
                "date_end": "03 Abril 2027",
                "status": "En curso"
            },
            {
                "name": "Evento bimestral: Cata de Vino EGD003",
                "date_start": "20 Noviembre 2026",
                "date_end": "03 Abril 2027",
                "status": "En curso"
            },
            {
                "name": "EGAFI Liderazgo - Sesión 3",
                "date_start": "20 Noviembre 2026",
                "date_end": "21 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "CNG- CLIMA LABORAL - 2026",
                "date_start": "23 Noviembre 2026",
                "date_end": "04 Diciembre 2026",
                "status": "En curso"
            },
            {
                "name": "DE MESAS VACIAS A CLIENTES FRECUENTES | MASTERCLASS",
                "date_start": "23 Noviembre 2026",
                "date_end": "28 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "Vender por valor y no por descuento | Upskilling",
                "date_start": "24 Noviembre 2026",
                "date_end": "28 Noviembre 2026",
                "status": "Completado"
            },
            {
                "name": "Masterclass \"De mesas vacías a clientes frecuentes\" · Chapala",
                "date_start": "26 Noviembre 2026",
                "date_end": "12 Diciembre 2026",
                "status": "En curso"
            },
            {
                "name": "EGD003 - 09",
                "date_start": "26 Noviembre 2026",
                "date_end": "03 Abril 2027",
                "status": "En curso"
            },
            {
                "name": "ENCUESTA DE SATISFACCIÓN - DINÁMICA DE INTEGRACIÓN - BRIGHT MACHINES",
                "date_start": "01 Diciembre 2026",
                "date_end": "03 Diciembre 2026",
                "status": "En curso"
            },
            {
                "name": "EGD003 - 10",
                "date_start": "03 Diciembre 2026",
                "date_end": "03 Abril 2027",
                "status": "En curso"
            },
            {
                "name": "EGD003 - 11",
                "date_start": "10 Diciembre 2026",
                "date_end": "03 Abril 2027",
                "status": "Programado"
            },
            {
                "name": "EGD003 - 12",
                "date_start": "17 Diciembre 2026",
                "date_end": "03 Abril 2027",
                "status": "Programado"
            }
        ]
    },
    {
        id: 2,
        name: "Página Web",
        img: "https://humana11.com/img/logos/humana11.webp",
        description: "Página web y Comunidad de Humana11",
        metrics: [
            { label: "Posts en Comunidad", value: 3, prev: 0, destacada: true, hint: "publicaciones y reconocimientos" },
            { label: "Personas que publicaron", value: 1, prev: 0, personas: true },
            { label: "Comentarios", value: 0, prev: 0 },
            { label: "Reacciones", value: 33, prev: 0 },
            { label: "Blogs publicados", value: 6, prev: 0 }
        ],
        records: [
            {
                "name": "Entrada Blog | El error como principal fuente de aprendizaje: convirtiendo fallas en ventaja competitiva",
                "date_start": "24 de Noviembre 2026",
                "date_end": null,
                "status": "Publicado"
            },
            {
                "name": "Entrada Blog | Tres tiendas al día: el secreto detrás del imperio OXXO",
                "date_start": "24 de Noviembre 2026",
                "date_end": null,
                "status": "Publicado"
            },
            {
                "name": "Entrada Blog | Cultura de aprendizaje: cuando el error deja de ser un castigo",
                "date_start": "24 de Noviembre 2026",
                "date_end": null,
                "status": "Publicado"
            },
            {
                "name": "Entrada Blog | Gamificación ejecutiva: cuando jugar es la decisión más rentable del trimestre",
                "date_start": "10 de Noviembre 2026",
                "date_end": null,
                "status": "Publicado"
            },
            {
                "name": "Entrada Blog | Angélica Fuentes: del fondo al liderazgo que empodera a otras mujeres",
                "date_start": "10 de Noviembre 2026",
                "date_end": null,
                "status": "Publicado"
            },
            {
                "name": "Entrada Blog | Dilemas del Director General en 2026: decidir en el cruce de la presión, la reinvención y el riesgo",
                "date_start": "10 de Noviembre 2026",
                "date_end": null,
                "status": "Publicado"
            }
        ]
    },
    {
        id: 3,
        name: "UHE",
        img: "https://universidadhumanaempresaria.com/UHE/isotipoUHE_Sinfondo.png",
        description: "Universidad Humana Empresaria",
        metrics: [
            { label: "Alumnos activos", value: 45, prev: 62, destacada: true, personas: true, hint: "con actividad, asistencia o avance" },
            { label: "Módulos iniciados", value: 3, prev: 6 },
            { label: "Programas nuevos", value: 0, prev: 0 }
        ],
        records: [
            {
                "name": "Módulo | Eje 7: Gestión de la Tecnología y Transformación Digital",
                "date_start": "06 de Noviembre 2026",
                "date_end": "31 de Diciembre 2026",
                "status": "En curso"
            },
            {
                "name": "Módulo | Marketing estratégico y comercialización: Marketing Estratégico y Gestión Comercial",
                "date_start": "19 de Noviembre 2026",
                "date_end": "10 de Abril 2027",
                "status": "En curso"
            },
            {
                "name": "Módulo | Calidad y productividad Humana: Productividad Organizacional y Gestión por Indicadores",
                "date_start": "03 de Diciembre 2026",
                "date_end": "10 de Abril 2027",
                "status": "En curso"
            },
            {
                "name": "Módulo | Innovacion, Transformacion digital e IA: Innovación y Transformación en Modelos de Negocios",
                "date_start": "17 de Diciembre 2026",
                "date_end": "10 de Abril 2027",
                "status": "Programado"
            }
        ]
    },
    {
        id: 4,
        name: "Talento",
        img: "https://talento11.com/img/talento.png",
        description: "Reclutamiento y assessment psicométrico",
        metrics: [
            { label: "Candidatos nuevos", value: 33, prev: 20, destacada: true, personas: true },
            { label: "Evaluaciones completadas", value: 0, prev: 0, hint: "assessment center" },
            { label: "Encuestas respondidas", value: 0, prev: 0, personas: true },
            { label: "Vacantes abiertas", value: 4, prev: 3 }
        ],
        records: [
            {
                "name": "Vacante | Contralor",
                "date_start": "30 de Noviembre 2026",
                "date_end": null,
                "status": "Activo"
            },
            {
                "name": "Vacante | Planeador de la Demanda",
                "date_start": "02 de Diciembre 2026",
                "date_end": null,
                "status": "Activo"
            },
            {
                "name": "Vacante | Especialista Capacitación y Aprendizaje",
                "date_start": "02 de Diciembre 2026",
                "date_end": null,
                "status": "Activo"
            },
            {
                "name": "Vacante | Gerente RH",
                "date_start": "02 de Diciembre 2026",
                "date_end": null,
                "status": "Activo"
            }
        ]
    },
    {
        id: 5,
        name: "Criba de Mentores",
        img: "https://humana11.com/img/logos/humana11.webp",
        description: "Padrón y evaluación de mentores",
        metrics: [
            { label: "Mentores nuevos", value: 0, prev: 13, personas: true },
            { label: "Evaluaciones a mentores", value: 0, prev: 0 },
            { label: "Cuentas creadas", value: 0, prev: 2, hint: "en SuiteDO y UHE" }
        ],
        records: [

        ]
    }
];
