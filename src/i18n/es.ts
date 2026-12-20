import type { Translations } from './config';

export const es: Translations = {
  language: {
    flag: "🇪🇨",
    name: "Español",
  },
  errors: {
    needMoreParticipants: "¡Se necesitan al menos 2 participantes!",
    invalidPairs: "No se pudieron generar parejas válidas con las reglas actuales. Revisa las reglas e inténtalo de nuevo.",
    multipleMustRules: "Se encontraron varias reglas OBLIGATORIAS",
    conflictingRules: "Hay una regla obligatoria y una prohibida en conflicto",
    emptyName: "Nombre vacío",
    duplicateName: "Nombre duplicado: {{name}}",
    invalidRuleFormat: "Formato de regla inválido: {{rule}}",
    unknownParticipant: "Participante desconocido en la regla: {{name}}",
    noValidReceivers: "No quedan receptores válidos para este participante",
    line: "Línea {{number}}"
  },
  home: {
    vanity: "Proyecto iniciado en el invierno de 2015 por Maël",
    sponsor: "Apóyalo en GitHub",
    title: "Sorteo de Amigo Secreto",
    explanation: [
      "¡Bienvenido! Esta herramienta te ayuda a organizar el intercambio de regalos. Solo escribe la lista de participantes y asignaremos las parejas al azar según las reglas que definas.",
      "Recibirás un enlace único para cada participante, que deberás enviar tú mismo (por WhatsApp, correo, etc.). [<exampleLink>Enlace de ejemplo</exampleLink>]",
      "Sin cuentas, sin correos, sin complicaciones, y todo alojado en <githubLink>GitHub Pages</githubLink> sin servidor.",
    ].map(line => `<p>${line}</p>`).join(''),
    exampleLink: "Enlace de ejemplo",
  },
  pairing: {
    title: "Tu Amigo Secreto",
    assignment: "¡Hola, <name/>! Te tocó hacer un regalo a:",
    loading: "Cargando...",
    error: "No se pudo descifrar el mensaje. Es posible que el enlace no sea válido.",
    startYourOwn: "¡Organiza tu propio amigo secreto!"
  },
  participants: {
    title: "Participantes",
    generationWarning: "Importante: cualquier cambio en la lista de participantes o en la configuración requiere generar nuevas parejas. Los enlaces ya creados no se modifican.",
    addPerson: "Agregar persona",
    generatePairs: "Generar sorteo",
    enterName: "Escribe el nombre del participante",
    editRules: "Editar reglas",
    removeParticipant: "Quitar participante",
    rulesCount_one: "{{count}} regla definida",
    rulesCount_other: "{{count}} reglas definidas",
    switchToFormView: "Cambiar a vista de formulario",
    switchToTextView: "Cambiar a vista de texto"
  },
  rules: {
    title: "Reglas para {{name}}",
    mustBePairedWith: "Debe tocarle",
    mustNotBePairedWith: "No debe tocarle",
    selectParticipant: "Elige otro participante",
    removeRule: "Quitar regla",
    addMustRule: "Forzar una pareja",
    addMustNotRule: "Evitar una pareja",
    cancel: "Cancelar",
    saveRules: "Guardar reglas",
    hintLabel: 'Pista de regalo',
    hintPlaceholder: 'Escribe una pista sobre sus gustos (opcional)',
  },
  links: {
    title: "Enlaces para compartir",
    warningParticipantsChanged: "Atención: los participantes o las reglas cambiaron desde que se generaron estos enlaces.",
    resetAssignments: "Volver a sortear",
    shareInstructions: "Envía cada enlace solo a la persona que le corresponde",
    exportCSV: "Exportar como CSV",
    copySecretLink: "Copiar enlace secreto",
    linkCopied: "¡Copiado!",
    for: "para"
  },
  settings: {
    title: "Configuración",
    instructions: "Instrucciones adicionales",
    instructionsPlaceholder: "p. ej., presupuesto, fecha, lugar...",
    instructionsHelp: "Se mostrarán a todos en su página de asignación. Mantenlas cortas: alargan los enlaces."
  },
};
