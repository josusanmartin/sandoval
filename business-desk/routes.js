export const labels = {
  destination: {mexico:'México',espana:'España'},
  stage: {explorar:'Exploración',preparar:'Preparación de entrada',crecer:'Consolidación'},
  sector: {servicios:'Servicios profesionales o creativos',tecnologia:'Tecnología e innovación',industria:'Industria y fabricación',consumo:'Alimentación y productos de consumo',franquicia:'Franquicias y modelos de licencia',otra:'Actividad por definir'},
  priority: {comercial:'Encontrar clientes y socios comerciales',estructura:'Preparar la implantación',marca:'Proteger mi marca y negociar contratos'}
};
const sectorNotes = {
  servicios:{mexico:'Delimitar el servicio, su contratación y la forma de prestarlo en México. Coordinar la revisión fiscal de los pagos transfronterizos y de las obligaciones que pueda generar la actividad.',espana:'Definir cómo se prestará el servicio en España y coordinar con especialistas la revisión fiscal, profesional y de protección de datos que corresponda.'},
  tecnologia:{mexico:'Revisar la titularidad del software y de los desarrollos, las licencias, la confidencialidad y el tratamiento de datos antes de una prueba comercial o tecnológica.',espana:'Revisar la titularidad tecnológica, las licencias y el tratamiento de datos en el entorno de la UE; contrastar si la actividad requiere revisión normativa específica.'},
  industria:{mexico:'Antes de calcular el coste de entrada, coordinar la revisión de producto, importación, certificaciones, ubicación y cadena de suministro con especialistas técnicos y aduaneros.',espana:'Contrastar necesidades de suelo, instalaciones, permisos y certificaciones con especialistas locales antes de comprometer inversión productiva.'},
  consumo:{mexico:'Verificar requisitos sanitarios, de etiquetado, importación y distribución según el producto. El país de origen no determina por sí solo su acceso al mercado.',espana:'Verificar requisitos sanitarios, de etiquetado y comercialización aplicables en España y la UE según el producto y el canal de venta.'},
  franquicia:{mexico:'Revisar la protección de la marca, el modelo de licencia o franquicia, la información previa exigible y los contratos de operación antes de ofrecer la red.',espana:'Revisar la marca, el modelo de expansión, las obligaciones de información y los contratos según la normativa aplicable en España.'},
  otra:{mexico:'Precisar la actividad, el producto o servicio y el canal de entrada. Ese diagnóstico permite identificar restricciones, permisos y especialistas necesarios.',espana:'Precisar la actividad y la forma de operar en España para identificar qué reglas, permisos y apoyos pueden ser relevantes.'}
};
const phases = {
  mexico:[
    {id:'comercial',title:'Contrastar la oportunidad',service:'Análisis de las opciones para acceder al mercado mexicano y búsqueda de posibles clientes y socios comerciales.',deliverable:'Opciones comerciales y criterios para priorizar clientes, distribuidores o socios.'},
    {id:'marca',title:'Proteger antes de compartir',service:'Revisión de marca y activos de propiedad intelectual, confidencialidad y acuerdos iniciales.',deliverable:'Inventario de activos, riesgos de los contratos y medidas de protección en México.'},
    {id:'estructura',title:'Diseñar la forma de operar',service:'Comparar distribución, licencia, colaboración o implantación; coordinar la revisión societaria, fiscal y de los requisitos aplicables.',deliverable:'Alternativas de entrada, responsables y documentación por validar.'},
    {id:'activar',title:'Negociar y hacer seguimiento',service:'Preparar negociaciones y contratos con posibles clientes y socios comerciales, y hacer seguimiento de los compromisos.',deliverable:'Plan de ejecución con pasos, plazos orientativos y revisión de resultados.'}
  ],
  espana:[
    {id:'comercial',title:'Analizar las opciones en España',service:'Análisis de las opciones para acceder al mercado español y de posibles clientes y socios comerciales.',deliverable:'Opciones para entrar en España y criterios para buscar clientes o socios.'},
    {id:'marca',title:'Ordenar activos y acuerdos',service:'Revisión de marca, licencias, confidencialidad y contratación; coordinación de la protección necesaria en España o la UE.',deliverable:'Mapa de activos y contratos que requieren adaptación al destino.'},
    {id:'estructura',title:'Preparar la implantación',service:'Comparar formas de operar y coordinar profesionales locales en derecho mercantil, fiscalidad, derecho laboral y requisitos administrativos.',deliverable:'Necesidades de establecimiento y documentación por validar en España.'},
    {id:'activar',title:'Conectar y consolidar',service:'Preparar reuniones con posibles socios y organismos, los contratos y el seguimiento del proyecto.',deliverable:'Reuniones prioritarias, responsables y plan de seguimiento.'}
  ]
};
const resources = {
  mexico:[
    {name:'Ventanilla Única para Inversionistas',type:'Orientación pública · México',text:'Guía de la Secretaría de Economía sobre establecimiento, migración, servicios tributarios y marcas. El trámite concreto depende de la actividad y del modelo de presencia.',url:'https://ventanillaunica.economia.gob.mx/'},
    {name:'ICEX · Internacionalización',type:'Orientación y servicios · España',text:'Información sobre mercados exteriores, búsqueda de socios y consultoría para preparar la expansión internacional de una empresa española. Revisar el alcance y las condiciones de cada servicio o programa; consultar estos servicios no garantiza que puedas acceder a una ayuda.',url:'https://www.icex.es/es/servicios'},
    {name:'ICEX Next',type:'Referencia · convocatoria 2026 cerrada',text:'Programa para pymes españolas con requisitos de producto o servicio, marca y capacidad. La convocatoria 2026 cerró el 30 de octubre. Una filial de empresa extranjera está excluida según sus bases. Revisar futuras convocatorias, sin presuponer acceso.',url:'https://www.icex.es/es/servicios/consultoria-estrategica/pymes/icex-next/documentacion-convocatorias'}
  ],
  espana:[
    {name:'ICEX Invest in Spain',type:'Orientación institucional · inversión',text:'Asesoramiento para valorar y establecer una inversión en España, buscar localizaciones y socios, e identificar posibles ayudas según el proyecto y la ubicación elegida.',url:'https://www.investinspain.org/es/te-ayudamos/servicios-al-inversor'},
    {name:'Plataforma PYME · Ayudas e incentivos',type:'Buscador oficial · verificar condiciones',text:'Consultar ayudas de distintos ámbitos territoriales y revisar su convocatoria, beneficiarios, sectores, gastos y plazo. Una empresa mexicana debe comprobar los requisitos específicos de cada ayuda.',url:'https://plataformapyme.es/es-es/AyudasPublicas/Paginas/info-ayudas-incentivos.aspx'}
  ]
};
export function buildRoute(input) {
  const selection = {};
  for (const key of Object.keys(labels)) {
    if (!Object.hasOwn(labels[key],input[key])) throw new Error('Selección no válida: '+key);
    selection[key]=input[key];
  }
  const {destination,stage,sector,priority}=selection;
  const target=labels.destination[destination];
  let routePhases=phases[destination].map(x=>({...x}));
  // Change the starting service, while retaining all four workstreams.
  const first=routePhases.findIndex(x=>x.id===priority);
  routePhases=[routePhases[first],...routePhases.filter((_,i)=>i!==first)];
  if(stage==='crecer') {
    routePhases=routePhases.map(x=>x.id==='comercial'?{...x,title:'Revisar el crecimiento actual',service:`Revisar los canales de venta, socios comerciales y compromisos existentes en ${target} antes de ampliar la operación.`,deliverable:'Diagnóstico de la operación actual y oportunidades de consolidación.'}:x.id==='estructura'?{...x,title:'Revisar la estructura existente',service:'Examinar la estructura y los acuerdos actuales, y coordinar la revisión de obligaciones y ajustes necesarios.',deliverable:'Lista de ajustes societarios, contractuales y operativos por orden de prioridad.'}:x);
  }
  const focus={explorar:`Empieza por validar la oportunidad. La ruta prioriza “${labels.priority[priority].toLowerCase()}” sin dar por necesaria una implantación.`,preparar:`Convierte tu proyecto en un plan de entrada a ${target}. Prioriza “${labels.priority[priority].toLowerCase()}” y comprueba qué necesitas resolver antes de comprometer gastos.`,crecer:`Parte de tu operación actual en ${target}. Prioriza “${labels.priority[priority].toLowerCase()}” y revisa qué debes ajustar para consolidarte.`}[stage];
  const checklist=[
    stage==='crecer'?`Mapa de la operación actual en ${target}, acuerdos vigentes y dificultad principal.`:`Descripción del producto o servicio y del cliente objetivo en ${target}.`,
    priority==='marca'?'Inventario de marcas, desarrollos y contratos; situación de titularidad por revisar.':priority==='estructura'?'Modelo de operación deseado, equipo previsto y necesidades de establecimiento.':'Opciones de canal de venta y criterios para seleccionar socios comerciales.',
    stage==='explorar'?'Objetivo de la exploración y presupuesto aproximado para validarla.':'Objetivos, presupuesto orientativo y fechas internas del proyecto.',
    destination==='mexico'?'País de constitución, establecimiento en España y gastos previstos, para valorar posibles ayudas.':'Necesidades de ubicación en España y perfil de la inversión, para preparar consultas a organismos públicos.'
  ];
  return {selection,target,title:`Tu ruta hacia ${target}`,profile:[labels.stage[stage],labels.sector[sector],labels.priority[priority]].join(' · '),focus,phases:routePhases,sectorNote:sectorNotes[sector][destination],resources:resources[destination].map(x=>({...x})),checklist};
}
export function routeText(route,checked=[]) {
  return [
    'BUSINESS DESK ESPAÑA–MÉXICO',route.title,route.profile,'',route.focus,'',
    'SERVICIOS Y SIGUIENTES PASOS',...route.phases.map((p,i)=>`${i+1}. ${p.title}\n${p.service}\nResultado propuesto: ${p.deliverable}`),'',
    'ASPECTOS ESPECÍFICOS DE TU ACTIVIDAD',route.sectorNote,'','AYUDAS Y RECURSOS',...route.resources.map(r=>`${r.name} — ${r.type}\n${r.text}\n${r.url}`),'',
    'PREPARAR LA PRIMERA CONSULTA',...route.checklist.map((x,i)=>`${checked.includes(i)?'[x]':'[ ]'} ${x}`),'',
    'Fuentes oficiales consultadas el 22 de diciembre de 2026. Comprobar condiciones vigentes.',
    'Orientación inicial: no es un dictamen ni confirma financiación, cumplimiento de requisitos o plazos. Alcance y honorarios sujetos a revisión del proyecto.',
    'Iniciativa independiente de Sandoval Abogados. Los enlaces no implican convenio o aval institucional.',
    'Contacto: contacto@sandovalabogados.mx. No se ha enviado ninguna solicitud ni reservado una cita.'
  ].join('\n\n');
}
