export type Canal = "whatsapp" | "llamada" | "formulario" | "correo";

export type Disparador = {
  id: string;
  etiqueta: string;
  obliga: string;
};

export type Mensaje = {
  de: "sistema" | "cliente";
  texto: string;
  hora: string;
  marcas?: string[];
};

export type Hallazgo = {
  disparador: string;
  cita: string;
  soloConLista: boolean;
  nota: string;
};

export type Cliente = {
  id: string;
  empresa: string;
  contacto: string;
  sector: string;
  servicios: string[];
  responsable: string;
  ciclo: string;
  ultimaRevision: string;
  proxima: string;
  canal: Canal;
  rotuloHilo: string;
  respondio: boolean;
  preguntados: string[];
  conversacion: Mensaje[];
  hallazgos: Hallazgo[];
  resumenAbierto: string;
  resumenLista: string;
  veredictoAbierto: "cerrado" | "consultor";
  notaSinRespuesta?: string;
};

export const DISPARADORES: Disparador[] = [
  {
    id: "personal",
    etiqueta: "Altas o bajas de personal",
    obliga: "Cláusulas firmadas y accesos revisados",
  },
  {
    id: "proveedores",
    etiqueta: "Proveedores con acceso a datos",
    obliga: "Contrato de encargado antes del primer envío",
  },
  {
    id: "tratamientos",
    etiqueta: "Tratamientos nuevos o modificados",
    obliga: "Actualización del registro de actividades",
  },
  {
    id: "camaras",
    etiqueta: "Videovigilancia",
    obliga: "Cartel, plazo de conservación e información a la plantilla",
  },
  {
    id: "web",
    etiqueta: "Cambios en la web o en los formularios",
    obliga: "Base legal, cookies y textos de consentimiento",
  },
  {
    id: "incidentes",
    etiqueta: "Incidentes de seguridad",
    obliga: "Valoración y plazo de 72 horas si procede",
  },
];

export const CANALES: Record<Canal, string> = {
  whatsapp: "WhatsApp",
  llamada: "Llamada de voz",
  formulario: "Formulario web",
  correo: "Correo electrónico",
};

export const CLIENTES: Cliente[] = [
  {
    id: "ordonez",
    empresa: "Talleres Ordóñez",
    contacto: "Marta Ordóñez",
    sector: "Automoción, 14 personas",
    servicios: ["Protección de datos"],
    responsable: "Elena Ruiz",
    ciclo: "Ciclo bimestral 04 de 2026",
    ultimaRevision: "12 de junio",
    proxima: "14 de octubre",
    canal: "whatsapp",
    rotuloHilo: "Conversación de WhatsApp, 11 de agosto",
    respondio: true,
    preguntados: ["personal", "proveedores", "web", "incidentes"],
    conversacion: [
      {
        de: "sistema",
        hora: "09:02",
        texto:
          "Buenos días, Marta. Toca la revisión bimestral de protección de datos de Talleres Ordóñez. Son cuatro preguntas cortas y se contestan por aquí mismo. ¿Ha habido altas o bajas de personal desde la revisión de junio?",
      },
      {
        de: "cliente",
        hora: "09:41",
        texto: "Buenos días. No, seguimos siendo los mismos.",
      },
      {
        de: "sistema",
        hora: "09:41",
        texto:
          "Perfecto. ¿Han empezado a trabajar con algún proveedor nuevo que maneje datos de clientes o de empleados? Gestoría, informática, mensajería, ese tipo de cosas.",
      },
      {
        de: "cliente",
        hora: "09:47",
        texto: "No, todo igual que siempre.",
      },
      {
        de: "sistema",
        hora: "09:47",
        texto:
          "Gracias. ¿Y algún cambio en la web o en los formularios de contacto, o alguna incidencia de seguridad, correos raros, accesos que no cuadren?",
      },
      {
        de: "cliente",
        hora: "10:12",
        texto:
          "Nada de eso. Bueno, pusimos dos cámaras en el almacén el mes pasado, pero eso es cosa del seguro, no tiene que ver con esto.",
        marcas: ["pusimos dos cámaras en el almacén el mes pasado"],
      },
      {
        de: "sistema",
        hora: "10:12",
        texto:
          "Entendido, Marta. Le paso el resumen al consultor y le escribimos si hiciera falta algo por su parte.",
      },
    ],
    hallazgos: [
      {
        disparador: "camaras",
        cita: "pusimos dos cámaras en el almacén el mes pasado",
        soloConLista: true,
        nota:
          "Las cámaras enfocan zona de trabajo, así que hay tratamiento de datos de la plantilla aunque las pidiera el seguro. Faltan cartel informativo, plazo de conservación e información previa a los trabajadores.",
      },
    ],
    resumenAbierto:
      "La clienta confirma que no hay altas ni bajas de personal, que no hay proveedores nuevos y que no ha habido cambios en la web ni incidencias de seguridad. Comenta la instalación de dos cámaras en el almacén por indicación de su compañía de seguros, con finalidad de vigilancia de la mercancía. No se aprecian cambios que afecten al servicio contratado.",
    resumenLista:
      "Sin cambios en personal, proveedores, web ni incidencias. La clienta menciona de pasada la instalación de dos cámaras en el almacén, que encaja en el supuesto de videovigilancia aunque ella no lo relacione con el servicio. El punto de tratamientos nuevos no se ha llegado a preguntar en este ciclo.",
    veredictoAbierto: "cerrado",
  },
  {
    id: "aravaca",
    empresa: "Clínica Dental Aravaca",
    contacto: "Luis Arribas",
    sector: "Sanidad privada, 9 personas",
    servicios: ["Protección de datos", "Prevención de riesgos"],
    responsable: "Javier Sanz",
    ciclo: "Ciclo bimestral 04 de 2026",
    ultimaRevision: "3 de abril",
    proxima: "14 de octubre",
    canal: "whatsapp",
    rotuloHilo: "WhatsApp del 8 de agosto y aviso por correo del 11",
    respondio: false,
    preguntados: [],
    conversacion: [
      {
        de: "sistema",
        hora: "08 ago, 10:00",
        texto:
          "Buenos días, Luis. Toca la revisión bimestral de protección de datos de la clínica. ¿Ha habido altas o bajas, proveedores nuevos, cámaras, cambios en la web o alguna incidencia desde abril?",
      },
      {
        de: "sistema",
        hora: "11 ago, 09:30",
        texto:
          "Buenos días de nuevo, Luis. Le reenvío la revisión por correo por si aquí se le pasó. Con contestar sí o no a cada punto es suficiente.",
      },
    ],
    hallazgos: [],
    resumenAbierto:
      "No se han recibido respuestas en este ciclo tras el mensaje inicial y el recordatorio por correo. No consta información nueva sobre el cliente.",
    resumenLista:
      "Sin respuesta tras el mensaje inicial y el recordatorio por correo. Ninguno de los seis supuestos del servicio queda verificado, así que lo que consta en la ficha sigue siendo lo que se comprobó el 3 de abril.",
    veredictoAbierto: "cerrado",
    notaSinRespuesta:
      "Segundo ciclo consecutivo sin respuesta. La última información verificada de esta clínica es del 3 de abril y desde entonces han pasado cuatro meses.",
  },
  {
    id: "vera",
    empresa: "Grupo Alimentario Vera",
    contacto: "Nuria Vera",
    sector: "Alimentación, 62 personas",
    servicios: ["Protección de datos", "Seguridad alimentaria"],
    responsable: "Elena Ruiz",
    ciclo: "Ciclo bimestral 04 de 2026",
    ultimaRevision: "20 de junio",
    proxima: "14 de octubre",
    canal: "formulario",
    rotuloHilo: "Formulario de revisión, contestado el 9 de agosto",
    respondio: true,
    preguntados: ["personal", "proveedores", "web", "incidentes"],
    conversacion: [
      {
        de: "sistema",
        hora: "Pregunta 1",
        texto: "¿Se han incorporado o han salido personas del equipo desde la última revisión?",
      },
      {
        de: "cliente",
        hora: "Respuesta",
        texto: "Sí, han entrado cinco personas nuevas en producción para la campaña de verano.",
        marcas: ["han entrado cinco personas nuevas en producción"],
      },
      {
        de: "sistema",
        hora: "Pregunta 2",
        texto: "¿Trabajan con algún proveedor nuevo que acceda a datos de clientes o de empleados?",
      },
      {
        de: "cliente",
        hora: "Respuesta",
        texto: "No, los mismos de siempre.",
      },
      {
        de: "sistema",
        hora: "Pregunta 3",
        texto: "¿Han cambiado algo en la página web, en los formularios o en las cookies?",
      },
      {
        de: "cliente",
        hora: "Respuesta",
        texto:
          "Sí, rehicimos la web en julio y añadimos un apartado de trabaja con nosotros donde la gente sube el currículum.",
        marcas: [
          "rehicimos la web en julio",
          "un apartado de trabaja con nosotros donde la gente sube el currículum",
        ],
      },
      {
        de: "sistema",
        hora: "Pregunta 4",
        texto:
          "¿Ha habido alguna incidencia de seguridad, pérdida de información o acceso no autorizado?",
      },
      {
        de: "cliente",
        hora: "Respuesta",
        texto: "No, nada.",
      },
    ],
    hallazgos: [
      {
        disparador: "personal",
        cita: "han entrado cinco personas nuevas en producción",
        soloConLista: false,
        nota:
          "Cinco altas sin cláusula de confidencialidad firmada ni entrega de la información al trabajador.",
      },
      {
        disparador: "web",
        cita: "rehicimos la web en julio",
        soloConLista: false,
        nota:
          "Web nueva, así que hay que revisar el aviso legal, la política de cookies y los textos de consentimiento del formulario de contacto.",
      },
      {
        disparador: "tratamientos",
        cita: "un apartado de trabaja con nosotros donde la gente sube el currículum",
        soloConLista: true,
        nota:
          "Recibir currículos es un tratamiento nuevo que no está en el registro de actividades. Hay que fijar plazo de conservación y decidir qué se hace con los de las personas que no se contratan.",
      },
    ],
    resumenAbierto:
      "La clienta comunica la incorporación de cinco personas al equipo de producción para la campaña de verano y la renovación de la página web en julio. No hay proveedores nuevos ni incidencias de seguridad. Conviene actualizar las cláusulas de los nuevos contratos y revisar los textos legales de la web.",
    resumenLista:
      "Cinco altas en producción y web nueva en julio, los dos supuestos confirmados por la clienta. Dentro de la respuesta sobre la web aparece además un apartado de empleo con subida de currículos, que es un tratamiento nuevo y no consta en el registro de actividades. Sin proveedores nuevos y sin incidencias. El punto de videovigilancia no se ha preguntado en este ciclo.",
    veredictoAbierto: "consultor",
  },
  {
    id: "mendive",
    empresa: "Asesoría Mendive",
    contacto: "Íñigo Mendive",
    sector: "Servicios profesionales, 21 personas",
    servicios: ["Protección de datos", "Compliance"],
    responsable: "Javier Sanz",
    ciclo: "Ciclo bimestral 04 de 2026",
    ultimaRevision: "15 de mayo",
    proxima: "14 de octubre",
    canal: "llamada",
    rotuloHilo: "Transcripción de la llamada, 12 de agosto, 1 minuto 4 segundos",
    respondio: true,
    preguntados: ["personal", "proveedores", "camaras", "web", "incidentes"],
    conversacion: [
      {
        de: "sistema",
        hora: "00:04",
        texto:
          "Buenas tardes, llamo de parte de su consultoría para la revisión bimestral de protección de datos. ¿Le viene bien un minuto?",
      },
      {
        de: "cliente",
        hora: "00:11",
        texto: "Sí, dígame, pero rápido que estoy entrando a una reunión.",
      },
      {
        de: "sistema",
        hora: "00:15",
        texto: "Voy al grano. ¿Ha habido cambios de personal o de proveedores desde mayo?",
      },
      {
        de: "cliente",
        hora: "00:24",
        texto:
          "De personal no. Hemos cambiado de gestoría, ahora las nóminas las lleva otra gente, pero eso es tema nuestro.",
        marcas: ["Hemos cambiado de gestoría, ahora las nóminas las lleva otra gente"],
      },
      {
        de: "sistema",
        hora: "00:38",
        texto: "Entendido. ¿Alguna incidencia de seguridad, cámaras nuevas o cambios en la web?",
      },
      {
        de: "cliente",
        hora: "00:52",
        texto: "No, nada de eso. Le tengo que dejar, gracias.",
      },
    ],
    hallazgos: [
      {
        disparador: "proveedores",
        cita: "Hemos cambiado de gestoría, ahora las nóminas las lleva otra gente",
        soloConLista: true,
        nota:
          "La gestoría nueva trata nóminas, así que es encargada del tratamiento. Hace falta contrato firmado antes de que reciba el primer fichero y baja documentada de la anterior.",
      },
    ],
    resumenAbierto:
      "Llamada breve de poco más de un minuto. El cliente indica que no ha habido cambios de personal, ni cámaras, ni cambios en la web, ni incidencias de seguridad. Comenta un cambio de gestoría por motivos administrativos internos. No se identifican cambios que afecten al servicio contratado.",
    resumenLista:
      "Llamada breve de poco más de un minuto. Sin cambios de personal, cámaras, web ni incidencias. El cambio de gestoría que el cliente da por asunto interno encaja en el supuesto de proveedor con acceso a datos, porque la nueva tratará las nóminas. El punto de tratamientos nuevos no se ha preguntado en este ciclo.",
    veredictoAbierto: "cerrado",
  },
  {
    id: "beltran",
    empresa: "Reformas Beltrán",
    contacto: "Sonia Beltrán",
    sector: "Construcción, 7 personas",
    servicios: ["Protección de datos"],
    responsable: "Elena Ruiz",
    ciclo: "Ciclo bimestral 04 de 2026",
    ultimaRevision: "18 de junio",
    proxima: "14 de octubre",
    canal: "whatsapp",
    rotuloHilo: "Conversación de WhatsApp, 10 de agosto",
    respondio: true,
    preguntados: ["personal", "proveedores", "tratamientos", "camaras", "web", "incidentes"],
    conversacion: [
      {
        de: "sistema",
        hora: "12:05",
        texto:
          "Buenos días, Sonia. Revisión bimestral de protección de datos. ¿Altas o bajas de personal, o algún proveedor nuevo que maneje datos?",
      },
      {
        de: "cliente",
        hora: "12:19",
        texto: "Buenos días. Nada, seguimos los siete y con los proveedores de siempre.",
      },
      {
        de: "sistema",
        hora: "12:19",
        texto:
          "Gracias. ¿Cámaras nuevas, cambios en la web o en los formularios, alguna forma nueva de recoger datos de clientes, o alguna incidencia?",
      },
      {
        de: "cliente",
        hora: "12:26",
        texto:
          "No, este año está siendo tranquilo en eso. La web sigue igual desde que la hicisteis y recogemos lo mismo de siempre.",
      },
      {
        de: "sistema",
        hora: "12:26",
        texto:
          "Estupendo, pues queda cerrada la revisión de agosto. Le avisamos en octubre para la siguiente.",
      },
    ],
    hallazgos: [],
    resumenAbierto:
      "La clienta confirma que no hay cambios de personal ni de proveedores, que no se han instalado cámaras, que la web sigue igual y que no ha habido incidencias. Ciclo sin novedades.",
    resumenLista:
      "Los seis supuestos del servicio quedan cubiertos en la conversación y ninguno registra cambios. Ciclo cerrado sin novedades y sin nada pendiente de revisar.",
    veredictoAbierto: "cerrado",
  },
];
