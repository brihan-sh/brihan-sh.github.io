// Content of the project pages (Spanish copy shown on the site).
// Every fact here comes from the project's own code or README.
// Fields marked `todo: true` are placeholders only the author can fill in.
//
// After editing, regenerate the pages with:  node scripts/generar-proyectos.mjs

const ROL = { label: 'Mi rol', value: '[Tu rol: p. ej. diseño y desarrollo completo]', todo: true };
const PERIODO = { label: 'Periodo', value: '[Fechas]', todo: true };

export const PROYECTOS = [
  {
    slug: 'agente-reclutamiento',
    nombre: 'Agente de reclutamiento',
    tipo: 'Agente de WhatsApp',
    resumen:
      'Un agente de WhatsApp que conduce la primera etapa de selección de personal de una cadena de supermercados, y una consola para que RR. HH. siga cada conversación e intervenga cuando hace falta criterio humano.',
    ficha: [
      ROL,
      PERIODO,
      { label: 'Canal', value: 'WhatsApp' },
      { label: 'Despliegue', value: 'Contenedor en Azure · GitHub Actions' },
    ],
    stack: [
      ['whatsapp', 'WhatsApp · Baileys'],
      ['typescript', 'TypeScript'],
      ['next-js', 'Next.js'],
      ['prisma', 'Prisma'],
      ['postgresql', 'PostgreSQL'],
      ['openrouter', 'OpenRouter'],
      ['docker', 'Docker'],
      ['cloud', 'Azure'],
      ['github-actions', 'GitHub Actions'],
    ],
    problema: {
      kicker: 'El problema',
      titulo: 'Conversaciones repetitivas, muchos candidatos y datos personales',
      texto:
        'Cada proceso de selección empieza igual: pedir consentimiento, puesto y turno, recibir CV y DNI, validar requisitos y agendar una entrevista presencial. Hay que hacerlo con muchos candidatos a la vez y sin descuidar sus datos.',
    },
    solucion: {
      titulo: 'Un agente predecible que deja a las personas lo que necesita criterio',
      texto:
        'El agente conduce la primera etapa de principio a fin por WhatsApp. Lo que no encaja en el flujo pasa a revisión manual, y RR. HH. lo sigue desde una consola web.',
    },
    arquitectura:
      'Una máquina de estados determinista conduce la conversación; el LLM, vía OpenRouter, solo interpreta lo que escribe el candidato. Los textos aprobados vienen siempre de PostgreSQL, y un único contenedor en Azure aloja el agente y la consola.',
    flujo: {
      titulo: 'Del primer mensaje a la cita',
      pasos: ['Nuevo', 'Consentimiento', 'Puesto', 'Turno', 'Documentos', 'Validación', 'Agenda', 'Cita programada'],
      nota: 'Desde cualquier paso, un caso dudoso pasa a revisión manual o se deriva a una persona de RR. HH.',
    },
    decisiones: [
      ['El modelo interpreta, nunca redacta', 'El LLM solo clasifica lo que escribe el candidato. Cada respuesta sale de textos aprobados por RR. HH., así nadie recibe información inventada.'],
      ['Una máquina de estados manda', 'Cada conversación avanza por estados explícitos. Es fácil de auditar, de probar y de explicar a quien no programa.'],
      ['Degradar en vez de fallar', 'Si la API del modelo falla o tarda, el agente pasa a menús numerados y la conversación sigue.'],
      ['Datos de negocio fuera del código', 'Salarios, turnos y cupos de entrevista viven en la base de datos: RR. HH. los cambia sin un nuevo despliegue.'],
    ],
    cifras: [
      ['28', 'modelos de datos'],
      ['30', 'escenarios de prueba'],
      ['3', 'tareas acotadas del LLM'],
    ],
    capturas: ['[Captura: consola de RR. HH. con datos de prueba]', '[Captura: conversación en WhatsApp, sin datos reales]'],
  },
  {
    slug: 'kortex',
    nombre: 'Kortex',
    tipo: 'App de escritorio',
    resumen:
      'Una aplicación de notas de escritorio sobre una bóveda de archivos Markdown, con vistas tipo base de datos, diagramas con Excalidraw, un servidor MCP y un chat con Claude integrado.',
    ficha: [
      ROL,
      PERIODO,
      { label: 'Plataforma', value: 'Escritorio · Electron' },
      { label: 'Integración IA', value: 'Servidor MCP · Claude' },
    ],
    stack: [
      ['window', 'Electron'],
      ['react', 'React'],
      ['typescript', 'TypeScript'],
      ['plug', 'MCP'],
      ['claude', 'Claude Agent SDK'],
      ['check', 'Vitest'],
    ],
    problema: {
      kicker: 'El problema',
      titulo: 'Las notas viven en una app y los agentes de IA no pueden trabajar con ellas',
      texto:
        'Notas, tareas y diagramas suelen quedar encerrados en una aplicación, y los asistentes de IA no tienen una forma ordenada de leerlos, consultarlos ni editarlos.',
    },
    solucion: {
      titulo: 'Archivos Markdown abiertos y un servidor MCP sobre el mismo núcleo',
      texto:
        'Las notas son archivos Markdown en disco. La app ofrece vistas de tablero, calendario, galería y gráficos, y un servidor MCP deja que los agentes de IA trabajen sobre las mismas notas.',
    },
    arquitectura:
      'El renderer aislado solo habla con el proceso principal a través del preload. El núcleo opera sobre la bóveda de archivos Markdown, y el servidor MCP reutiliza ese mismo núcleo para que agentes externos lean y escriban notas sin la app abierta.',
    decisiones: [
      ['Las notas son archivos, no una base de datos', 'La bóveda es una carpeta de Markdown con propiedades: se puede leer, versionar y respaldar sin la app.'],
      ['Un solo núcleo para la app y para MCP', 'El dominio vive en un módulo compartido; la app y el servidor MCP usan el mismo código, así no divergen.'],
      ['El renderer no toca el sistema', 'La interfaz React solo se comunica con el proceso principal a través del preload, que expone lo justo.'],
    ],
    cifras: [
      ['15', 'herramientas MCP'],
    ],
    capturas: ['[Captura: vista de tablero o calendario]', '[Captura: chat con Claude o diagrama de Excalidraw]'],
  },
  {
    slug: 'dataflow',
    nombre: 'DataFlow',
    tipo: 'Herramienta de datos',
    resumen:
      'Una aplicación web que convierte exportaciones contables de Excel en archivos CSV para procesos tributarios peruanos (PLE, retenciones SUNAT, planillas), sin guardar ningún dato.',
    ficha: [
      ROL,
      PERIODO,
      { label: 'Contexto', value: 'Hecho en Terranova Trading' },
      { label: 'Despliegue', value: 'Contenedor Docker' },
    ],
    stack: [
      ['python', 'Python'],
      ['fastapi', 'FastAPI'],
      ['table', 'pandas'],
      ['docker', 'Docker'],
    ],
    problema: {
      kicker: 'El problema',
      titulo: 'Reportes contables que dependían de programas de escritorio',
      texto:
        'Los reportes exportados en Excel debían convertirse a los formatos CSV que piden los procesos tributarios, con reglas que vivían en programas de escritorio.',
    },
    solucion: {
      titulo: 'Las mismas reglas, desde el navegador y sin guardar datos',
      texto:
        'Una aplicación web aplica esas reglas en cinco conversores. El archivo se borra al procesarlo y el resultado caduca a los 30 minutos.',
    },
    arquitectura:
      'Una app FastAPI en un contenedor recibe el Excel, lo procesa en memoria con los conversores y borra el archivo temporal. El CSV vive 30 minutos en memoria y se descarga con un token, sin base de datos.',
    flujo: {
      titulo: 'Del Excel al CSV',
      pasos: ['Subir el Excel', 'Procesar en memoria', 'Borrar el archivo', 'Descargar el CSV'],
      nota: 'El CSV resultante solo existe 30 minutos en memoria.',
    },
    decisiones: [
      ['Privada por diseño', 'Sin base de datos: el archivo subido se borra al procesarlo y el resultado caduca a los 30 minutos.'],
      ['Reglas probadas, no reinventadas', 'Los conversores replican las reglas de los programas de escritorio de los que se migraron.'],
      ['Límites claros', 'Cada archivo tiene un tope de 100 MB y el contenedor corre con un usuario sin privilegios.'],
    ],
    cifras: [
      ['5', 'conversores'],
      ['30', 'minutos de vida del CSV'],
      ['0', 'bases de datos'],
    ],
    capturas: ['[Captura: pantalla de carga y conversión]'],
  },
  {
    slug: 'huaraz-adventure',
    nombre: 'Huaraz Adventure',
    tipo: 'Aplicación web',
    resumen:
      'Una web de reservas de tours, guías de montaña y alojamiento en la Cordillera Blanca, con pagos en línea y un panel de administración.',
    ficha: [
      ROL,
      PERIODO,
      { label: 'Pagos', value: 'Stripe y Culqi' },
      { label: 'Datos', value: 'Supabase · Postgres y Storage' },
    ],
    stack: [
      ['next-js', 'Next.js'],
      ['typescript', 'TypeScript'],
      ['supabase', 'Supabase'],
      ['stripe', 'Stripe'],
      ['card', 'Culqi'],
      ['waves', 'Tailwind CSS'],
    ],
    problema: {
      kicker: 'El problema',
      titulo: 'Reservar un tour de montaña y pagarlo en línea, también con medios locales',
      texto:
        'Quien busca tours en la Cordillera Blanca necesita ver opciones, guías y alojamiento, reservar y pagar en línea, incluso con medios de pago peruanos.',
    },
    solucion: {
      titulo: 'Un catálogo con reservas, dos pasarelas de pago y un panel propio',
      texto:
        'El sitio muestra tours, guías y alojamientos, recibe reservas y cobra con Stripe o Culqi. Un panel de administración gestiona el catálogo, las fotos y las reservas.',
    },
    arquitectura:
      'Next.js concentra las páginas públicas, el panel de administración y la API, y guarda todo en Supabase (Postgres y Storage). El pago con Stripe se confirma por webhook; el de Culqi, en la misma llamada de cobro.',
    flujo: {
      titulo: 'De la búsqueda al pago',
      pasos: ['Explorar tours', 'Reservar', 'Pagar', 'Confirmación'],
      nota: 'Con Stripe la confirmación llega por webhook; con Culqi, en la misma llamada.',
    },
    decisiones: [
      ['Un solo proyecto Next.js', 'Páginas públicas, panel y API viven juntos, con un único despliegue.'],
      ['Dos pasarelas de pago', 'El visitante puede pagar con Stripe o con Culqi, una pasarela peruana.'],
      ['Supabase para datos e imágenes', 'Postgres guarda tours, guías, alojamientos y reservas; Storage guarda las fotos.'],
      ['Panel con sesión propia', 'El acceso de administración usa una sesión JWT en cookie httpOnly.'],
    ],
    cifras: [
      ['6', 'tablas en Supabase'],
      ['2', 'pasarelas de pago'],
    ],
    capturas: ['[Captura: página de tours]', '[Captura: panel de administración]'],
  },
  {
    slug: 'nucleo-agente',
    nombre: 'Núcleo de agente de WhatsApp',
    tipo: 'Framework de agentes',
    resumen:
      'Un agente de WhatsApp construido desde cero, en el que el núcleo solo conoce dos interfaces: un canal y un modelo. Todo lo demás son adaptadores intercambiables.',
    ficha: [
      ROL,
      PERIODO,
      { label: 'Canal', value: 'WhatsApp · Baileys o simulador' },
      { label: 'Datos', value: 'SQLite' },
    ],
    stack: [
      ['typescript', 'TypeScript'],
      ['node-js', 'Node.js'],
      ['whatsapp', 'Baileys'],
      ['sqlite', 'SQLite'],
      ['claude', 'Claude'],
      ['check', 'Vitest'],
    ],
    problema: {
      kicker: 'El problema',
      titulo: 'Agentes atados a una librería de mensajería y a un proveedor de IA',
      texto:
        'Cuando el agente depende directamente de WhatsApp y de un modelo concreto, cambiar cualquiera de los dos obliga a tocar el núcleo.',
    },
    solucion: {
      titulo: 'Puertos y adaptadores, con un simulador para probar sin teléfono',
      texto:
        'El núcleo solo conoce las interfaces de canal y de modelo. WhatsApp, el simulador y cada proveedor de IA se conectan como adaptadores, y un panel local permite administrar el agente.',
    },
    arquitectura:
      'El núcleo solo conoce los puertos Channel y LanguageModel. WhatsApp (Baileys o memoria) y el modelo (Claude, compatible con OpenAI o eco) son adaptadores intercambiables; el estado vive en SQLite y en una carpeta de adjuntos.',
    decisiones: [
      ['Dos puertos, nada más', 'El núcleo solo conoce las interfaces de canal y de modelo: cambiar de canal o de modelo es escribir un adaptador.'],
      ['Una cola por remitente', 'Los mensajes de una misma persona se procesan en orden, y los de personas distintas en paralelo.'],
      ['Solo contactos autorizados', 'Un número desconocido no recibe respuesta y genera un aviso al administrador.'],
      ['Panel local protegido', 'Login, token CSRF y bloqueo tras intentos fallidos, accesible solo desde el equipo.'],
    ],
    cifras: [
      ['17', 'archivos de prueba'],
      ['2', 'puertos: canal y modelo'],
      ['3', 'adaptadores de modelo'],
    ],
    capturas: ['[Captura: panel local de administración]'],
  },
  {
    slug: 'espectro-audio',
    nombre: 'Espectro de Audio',
    tipo: 'Experimento web',
    resumen:
      'Un visualizador de audio en tiempo real que lee un archivo, el micrófono o el audio del sistema y dibuja su espectro en varios estilos. Sin dependencias.',
    ficha: [
      ROL,
      PERIODO,
      { label: 'Plataforma', value: 'Navegador' },
      { label: 'Dependencias', value: 'Ninguna' },
    ],
    stack: [
      ['javascript', 'JavaScript'],
      ['audio', 'Web Audio API'],
      ['easel', 'Canvas'],
    ],
    problema: {
      kicker: 'El reto',
      titulo: 'Ver el sonido en tiempo real, venga de donde venga',
      texto: 'Mostrar el espectro de un archivo, del micrófono o del audio del sistema, cuadro a cuadro y en varios estilos visuales.',
    },
    solucion: {
      titulo: 'Un solo analizador y un bucle de dibujo',
      texto:
        'Las tres fuentes se conectan a un único analizador de Web Audio, y un bucle de animación dibuja el espectro en Canvas con el estilo elegido.',
    },
    arquitectura:
      'Tres fuentes de audio —archivo, micrófono y audio del sistema— llegan a un único AnalyserNode (fftSize 256, 128 bandas). Un bucle requestAnimationFrame lo lee en cada cuadro y un switch reparte el dibujo entre las funciones de cada estilo.',
    flujo: {
      titulo: 'Del sonido a la imagen',
      pasos: ['Fuente de audio', 'AnalyserNode', 'requestAnimationFrame', 'Estilo de dibujo', 'Canvas'],
    },
    decisiones: [
      ['Sin dependencias', 'Solo APIs del navegador: Web Audio para analizar y Canvas 2D para dibujar.'],
      ['Un analizador para todo', 'Archivo, micrófono y audio del sistema pasan por el mismo AnalyserNode.'],
      ['Nítido en cualquier pantalla', 'El Canvas se ajusta a la densidad de píxeles del dispositivo.'],
    ],
    cifras: [
      ['128', 'bandas de frecuencia'],
      ['3', 'fuentes de audio'],
      ['0', 'dependencias'],
    ],
    capturas: ['[Captura o GIF: el visualizador en funcionamiento]'],
  },
];
