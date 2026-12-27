/* andol.dev — traducciones ES / EN / IT
   Cada texto visible lleva data-i18n="clave"; aria-label y alt usan
   data-i18n-aria y data-i18n-alt. Este archivo es la fuente de verdad:
   el HTML solo trae el texto en español por defecto. */
(function () {
  "use strict";

  const SUPPORTED = ["es", "en", "it"];

  const T = {
    es: {
      meta_title: "Sergio Andolcetti | Desarrollo de software, IA aplicada y automatización",
      meta_desc: "Sergio Andolcetti, Analista en Informática y estudiante de Ingeniería en Informática en UADE. Desarrollo de software, IA aplicada y automatización de procesos, con más de diez años de experiencia en operaciones, planificación y análisis de datos.",
      og_locale: "es_AR",

      skip_link: "Saltar al contenido",
      brand_label: "andol.dev, inicio",
      nav_open: "Abrir menú",
      nav_close: "Cerrar menú",
      nav_label: "Secciones",
      nav_projects: "Proyectos",
      nav_experience: "Experiencia",
      nav_skills: "Competencias",
      nav_education: "Formación",
      nav_contact: "Contacto",
      lang_label: "Idioma",

      hero_status: "Disponible para nuevas oportunidades",
      hero_role: "Desarrollo de software | IA aplicada | Automatización y datos",
      hero_lede: "Analista en Informática, Técnico Mecánico en Máquinas y Herramientas y estudiante de Ingeniería en Informática en UADE. Combino más de diez años de experiencia profesional en operaciones, planificación y análisis de datos con el desarrollo de software, la inteligencia artificial aplicada y la automatización de procesos.",
      hero_cta_projects: "Ver proyectos",
      hero_cta_cv: "Descargar CV",
      hero_photo_alt: "Retrato de Sergio Andolcetti",
      hero_location: "Buenos Aires, Argentina",

      path_title: "Trayectoria",
      path_intro: "Empecé en la industria, en producción, almacén y programación de la producción. Entre 2018 y 2019 tuve un emprendimiento propio de cartelería en madera, y después pasé seis años en Supply Chain en Galileo Technologies, donde terminé como Master Planner, planificando demanda y abastecimiento y automatizando reportes. Desde 2026, como Analista en Informática y estudiante de Ingeniería en Informática en UADE, trabajo como profesional independiente en desarrollo de software, IA aplicada, automatización y análisis de datos, y colaboro como técnico mecánico en un taller.",
      lane_industry: "Industria: producción y almacén",
      lane_scm: "Supply Chain en Galileo Technologies",
      seg_scm_lead: "Responsable",
      seg_scm_admin: "Administrativo",
      lane_uade: "Ingeniería en Informática, UADE",
      lane_since_2022: "2022 – hoy",
      lane_projects: "Proyectos de software propios",
      lane_since_2023: "2023 – hoy",

      lane_freelance: "Freelance: tecnología y e-commerce",

      lane_workshop: "Taller mecánico",

      lane_since_2026: "2026 – hoy",

      projects_title: "Proyectos",
      projects_intro: "Proyectos propios y colaborativos orientados a resolver problemas reales mediante tecnología, desarrollo de software, datos y automatización.",
      filter_label: "Filtrar proyectos por área",
      filter_all: "Todos",
      filter_web: "Desarrollo web",
      filter_data: "Datos",
      filter_auto: "Automatización",
      filter_iot: "IoT",
      filter_desktop: "Escritorio",
      filter_result_all: "Se muestran los {n} proyectos.",
      filter_result: "{n} proyectos en {cat}.",
      filter_result_one: "1 proyecto en {cat}.",

      fact_problem: "Problema",
      fact_solution: "Solución",
      fact_state: "Estado",
      fact_role: "Mi participación",
      stack_label: "Tecnologías",
      repo_private: "Repositorio privado.",
      repo_private_demo: "Repositorio privado. La captura muestra el panel con datos de demostración.",

      kind_iot: "IoT y hardware",
      kind_fullstack: "Aplicación web full-stack",
      kind_desktop: "Aplicación de escritorio",
      kind_agent: "Agente en Python",
      kind_prototype: "Prototipo web",
      kind_personal: "Proyecto personal",
      kind_site: "Sitio web",

      btn_demo: "Ver demo",
      btn_code: "Ver código",
      btn_download: "Descargar para Windows",
      btn_screens: "Ver capturas",
      btn_docs: "Ver documentación",
      btn_site: "Ver sitio",

      iris_alt: "Diagrama de IRIS: fuentes científicas públicas, unificación, resumen y biblioteca",
      iris_status: "En desarrollo",
      iris_summary: "Plataforma documental científica para buscar, organizar y seguir publicaciones, pensada para que profesionales de la salud se mantengan al día con la literatura de su especialidad.",
      iris_problem: "Mantenerse al día con la literatura de una especialidad implica buscar a mano en varias fuentes, encontrar el mismo trabajo repetido y perder lo que se quería leer.",
      iris_solution: "Reúne en un solo lugar resultados de bases científicas públicas, unifica los duplicados, muestra un resumen de cada publicación para decidir rápido qué leer y guarda una biblioteca personal con estados y notas. El enfoque inicial es la oftalmología, con la idea de ampliarlo a otras áreas.",
      iris_state: "En desarrollo, con acceso privado por invitación. Cuenta con tests automatizados unitarios, de integración y end-to-end.",

      mt_gallery: "Ampliar captura del panel de MICRO TRACK UADE",
      mt_alt: "Panel de MICRO TRACK UADE con datos de demostración",
      mt_status: "Proyecto académico en equipo",
      mt_summary: "Prototipo académico desarrollado en equipo en UADE para ubicar por habitación a los gatos del campus, con Wi-Fi y ESP32.",
      mt_problem: "Saber en qué zona del campus están Otto, Luigi y Nala, los gatos de UADE, con un dispositivo pequeño que pueda llevar un collar. La seguridad y el bienestar de los gatos tienen prioridad sobre cualquier otro requisito.",
      mt_solution: "La tecnología principal es el fingerprinting de RSSI por Wi-Fi: el dispositivo escanea las redes cercanas y envía la intensidad de cada señal por MQTT. Un backend en Python guarda las lecturas y estima la habitación comparándolas con muestras de calibración. Un panel web muestra la ubicación sobre el plano, el historial y la exportación a CSV, con cuentas por rol. Las pruebas se realizan con una placa ESP32-C3; el dispositivo previsto para el collar es una XIAO ESP32-C6.",

      nexo_gallery: "Ampliar capturas de NEXO Salud",
      nexo_alt: "Página de inicio de NEXO Salud",
      nexo_status: "Entregado, con demo pública",
      nexo_summary: "Sistema de turnos médicos para el Proyecto Integrador de Testing de Aplicaciones de UADE.",
      nexo_problem: "Los pacientes tienen que poder reservar y cancelar turnos sin superponerse entre sí ni con la agenda de cada profesional, aunque dos personas reserven al mismo tiempo.",
      nexo_solution: "Registro e inicio de sesión con JWT, profesionales y especialidades, disponibilidad real, y reserva y cancelación controladas por diez reglas de negocio. Para evitar turnos duplicados combina transacciones Serializable con exclusion constraints de PostgreSQL, y se valida con tests unitarios y de integración.",
      nexo_role: "Desarrollé la aplicación con asistencia de herramientas de IA y participé en la etapa final de testing, en la que también colaboró el equipo.",

      gen_gallery: "Ampliar capturas de Agente Laboral Gen",
      gen_alt: "Pantalla principal de Agente Laboral Gen",
      gen_status: "Funcional, versión local y alojada",
      gen_summary: "Del CV a una lista de ofertas reales, clasificadas y listas para exportar.",
      gen_problem: "Buscar trabajo en varios portales lleva tiempo: hay que convertir el CV en búsquedas, revisar avisos repetidos y decidir cuáles conviene mirar.",
      gen_solution: "Analiza el CV en PDF o Word, detecta habilidades y categorías laborales y propone búsquedas. Consulta ofertas reales en Computrabajo y Bumeran, elimina duplicados, clasifica las oportunidades y exporta los resultados a Excel, desde una interfaz en Streamlit.",
      gen_state: "Tiene una versión local, con un modo demo sin conexión, y una instancia alojada en infraestructura propia con acceso restringido. Clasifica por reglas, sin IA externa ni APIs pagas.",

      meta_alt: "Diagrama de Metadata Tool: archivo, inspección de metadatos y copia limpia",
      meta_status: "Versión 1.0.0 publicada",
      meta_summary: "Revisa y limpia los metadatos de fotos y archivos antes de compartirlos.",
      meta_problem: "Las fotos guardan metadatos, como coordenadas GPS o el modelo de cámara, que pueden exponer información privada sin que uno lo note.",
      meta_solution: "Inspecciona los metadatos de imágenes, incluido HEIC, y de otros archivos; detecta coordenadas GPS y calcula SHA-256 y pHash para encontrar duplicados exactos o imágenes visualmente similares. Analiza carpetas completas y crea copias sin GPS o sin metadatos, sin modificar nunca el archivo original.",
      meta_state: "Versión 1.0.0 para Windows, descargable desde GitHub Releases.",

      others_title: "Otros proyectos",
      other_buscador: "Revisa portales de empleo, filtra por fecha, zona y palabras clave, evita avisos repetidos y genera reportes en Excel por mes. La decisión de postular queda en manos del usuario.",
      other_basural: "Prototipo front-end para reportar y gestionar basurales a cielo abierto: mapa público, reporte geolocalizado y panel municipal con indicadores, con datos de demostración.",
      other_mosquito: "Propuesta de sitio web para una parrilla de Almagro, con carta, horarios con estado abierto o cerrado en tiempo real y reservas por WhatsApp. En desarrollo.",
      dash_title: "Dashboard de órdenes de venta",
      other_dashboard: "Seguimiento de órdenes, clientes y métodos de envío, con modelado de datos y KPIs.",
      ig_title: "Automatización de Instagram a WhatsApp",
      other_ig: "Flujo que responde comentarios en Instagram y deriva las consultas a WhatsApp para agilizar el primer contacto.",
      other_terapia: "Sitio institucional de servicios, con foco en una navegación simple.",
      other_eureka: "Plataforma educativa responsive, desarrollada como proyecto final de Diseño Web en UADE.",

      exp_title: "Experiencia",

      org_freelance: "Profesional independiente",

      org_freelance_meta: "Freelance, desde 2026",

      role_freelance: "Freelance, tecnología y e-commerce",

      date_freelance: "Enero 2026 – actualidad",

      fl_1: "Ejecución de proyectos freelance: gestión de requerimientos, planificación, cumplimiento de entregas y resolución de problemas.",

      fl_2: "Desarrollo de software, automatización, análisis de datos e inteligencia artificial, en proyectos propios y en proyectos freelance para clientes.",

      fl_3: "Gestión integral de ventas online en Mercado Libre: publicaciones, atención comercial, stock, costos, comisiones y logística.",

      fl_4: "Administración de mi cartera personal de inversiones, con análisis técnico y fundamental y gestión del riesgo (inversión propia, sin asesoramiento a terceros).",

      org_workshop: "Taller mecánico",

      org_workshop_meta: "Desde 2026",

      role_workshop: "Técnico Mecánico / Asistente de taller",

      date_workshop: "Junio 2026 – actualidad",

      ws_1: "Asistencia técnica en tareas mecánicas.",

      ws_2: "Aplicación de mi formación como Técnico Mecánico en Máquinas y Herramientas.",
      org_galileo_meta: "Supply Chain, de 2019 a 2025",
      date_mp: "Febrero 2024 – diciembre 2025",
      mp_1: "Planificación de demanda y abastecimiento para asegurar la disponibilidad de materiales y reducir el riesgo de quiebres de stock.",
      mp_2: "Análisis de datos de demanda e inventario con información del ERP y Oracle, bases de datos y Excel, para respaldar decisiones operativas.",
      mp_3: "Automatización de reportes e indicadores con SQL y macros, que redujo errores y mejoró la consistencia de la información.",
      mp_4: "Coordinación con compras, logística y operaciones para el seguimiento de desvíos y del cumplimiento.",
      role_admin: "Administrativo de Supply Chain",
      date_admin: "Enero 2022 – enero 2024",
      adm_1: "Seguimiento de órdenes de venta y entregas, con trazabilidad administrativa de punta a punta.",
      adm_2: "Digitalización de procesos y control de calidad de datos en el ERP.",
      adm_3: "Reportes operativos y macros que dieron visibilidad al estado de pedidos, inventarios y abastecimiento.",
      role_lead: "Responsable de Supply Chain",
      date_lead: "Octubre 2019 – diciembre 2021",
      lead_1: "Control de inventarios y niveles de stock para mejorar la disponibilidad y reducir faltantes.",
      lead_2: "Mejora de procesos logísticos, documentación de incidencias y análisis de causa raíz.",
      lead_3: "Coordinación de equipos operativos, alineando prioridades y responsabilidades.",
      earlier_title: "Experiencia industrial anterior",
      cartones_note: "Producción y almacén, con uso de SAP en producción, calidad, compras y almacén.",
      role_supervisor: "Supervisor de producción, con equipos de 10 a 30 personas por turno",
      role_programmer: "Programador de producción",
      role_warehouse: "Jefe de almacén",
      role_assistant: "Asistente de producción",
      date_assistant2: "Sep 2013 – mar 2014",
      role_operator: "Operario de producción",
      date_operator: "Mar 2013 – ago 2013",

      skills_title: "Competencias",
      skills_intro: "Distingo lo que uso en trabajo o proyectos de lo que conozco o estoy aprendiendo.",
      legend_label: "Referencias",
      lvl_p: "Uso en trabajo o proyectos",
      lvl_k: "Conocimiento",
      lvl_f: "En formación",
      sg_dev: "Desarrollo de software",
      sk_func: "Testing funcional",
      sk_int: "Tests de integración",
      sk_unit: "Tests unitarios",
      sk_autotest: "Automatización de pruebas",
      sg_infra: "Infraestructura e IoT",
      sk_git: "Git y GitHub",
      sk_servers: "Administración de servidores Linux",
      sk_networks: "Redes",
      sg_ops: "Gestión y operaciones",
      sk_inventory: "Inventarios",
      sk_ci: "Mejora continua",

      edu_title: "Formación",
      edu_degrees: "Estudios",
      deg_uade: "Ingeniería en Informática",
      deg_uade_dates: "Marzo 2022 – en curso",
      deg_uade_desc: "Programación orientada a objetos con Java, estructuras de datos, bases de datos y SQL, análisis de sistemas y testing de aplicaciones.",
      deg_tech: "Técnico Mecánico en Máquinas y Herramientas",
      deg_tech_school: "Escuela Técnica N.° 23 “Casal Calviño”",
      deg_tech_desc: "Control numérico (CNC), controladores programables (PLC), neumática y diseño técnico con AutoCAD.",
      langs_title: "Idiomas",
      lang_es: "Español",
      lang_native: "Nativo",
      lang_en: "Inglés",
      lang_it: "Italiano",
      certs_title: "Certificaciones",
      cert_cyber: "Introducción a la Ciberseguridad",
      cert_cyber_meta: "EducaciónIT, 18 horas, febrero 2025",
      cert_crime: "Cibercrimen y Evidencia Digital",
      cert_crime_meta: "EducaciónIT, 14 horas, marzo 2025",
      cert_da_meta: "CoderHouse, 46 horas, septiembre 2023",
      cert_py_meta: "CoderHouse, 52 horas, abril 2023",
      cert_web: "Desarrollo Web",
      cert_web_meta: "CoderHouse, 45 horas, abril 2023",
      cert_view: "Ver certificado",

      contact_title: "Contacto",
      contact_lede: "Si tenés una propuesta o querés conversar sobre un proyecto, escribime.",
      copy_email: "Copiar email",
      toast_copied: "Email copiado",
      toast_copy_fail: "No se pudo copiar. Seleccioná la dirección y copiala a mano.",
      footer_source: "Código fuente de este sitio",
      lightbox_label: "Capturas del proyecto",
      close: "Cerrar",

      gal_mt1_t: "Panel de seguimiento",
      gal_mt1_s: "Datos de demostración: habitación estimada de cada gato, estado de la señal y plano.",
      gal_nexo1_t: "Inicio",
      gal_nexo1_s: "Página pública con acceso a la reserva de turnos y al listado de profesionales.",
      gal_nexo2_t: "Profesionales",
      gal_nexo2_s: "Búsqueda por nombre, especialidad y próxima disponibilidad.",
      gal_gen1_t: "Pantalla principal",
      gal_gen1_s: "Pantalla principal de Agente Laboral Gen con modo de búsqueda real y estado de seguridad.",
      gal_gen2_t: "Análisis de CV",
      gal_gen2_s: "Filtros y búsquedas generadas desde el perfil detectado, con métricas de ofertas procesadas.",
      gal_gen3_t: "Resultados reales",
      gal_gen3_s: "Resultados reales de Computrabajo con deduplicación, clasificación y métricas.",
      gal_resumen_t: "Reporte resumen del agente",
      gal_resumen_s: "Totales, veredictos y estado de ejecución.",
      gal_todos_t: "Ofertas clasificadas",
      gal_todos_s: "Vista con categorías, decisión sugerida y datos del aviso.",
      gal_dash_t: "Dashboard de órdenes de venta",
      gal_dash_s: "Órdenes, clientes y métodos de envío en Power BI.",
      flow_iris_merge: "Unifica y elimina duplicados",
      flow_iris_summary: "Resumen para lectura rápida",
      flow_iris_library: "Biblioteca con estados y notas",
      flow_meta_in: "Foto o carpeta",
      flow_meta_inspect: "Metadatos y GPS",
      flow_meta_sha: "SHA-256: duplicados exactos",
      flow_meta_phash: "pHash: imágenes similares",
      flow_meta_out: "Copia sin GPS o sin metadatos",
      flow_meta_orig: "El archivo original no se modifica.",
      gal_basural_t: "Panel municipal",
      gal_basural_s: "Indicadores del prototipo, con datos de demostración.",
      gal_ig_t: "Automatización de Instagram a WhatsApp",
      gal_ig_s: "Pieza de presentación del flujo.",
      gal_terapia_t: "Terapia Animal",
      gal_terapia_s: "Página de inicio del sitio.",
      gal_eureka_t: "Eureka",
      gal_eureka_s: "Página de inicio de la plataforma.",
      extra_note: "Cursos sin certificado publicado en este sitio.",
      extra_uba_meta: "Universidad de Buenos Aires, 2014",
      extra_leadership: "Liderazgo",
      extra_speaking: "Oratoria",
      extra_genai_meta: "Microsoft y LinkedIn, 2025",
      extra_genai: "Productividad con IA Generativa",
      extra_title: "Formación complementaria",
      mt_pending: "Precisión por habitación, frecuencia de reporte, autonomía de la batería, consumo, carcasa para el collar y funcionamiento en el campus. Ninguno de estos puntos está validado todavía.",
      mt_planned: "Dispositivo final con XIAO ESP32-C6. Reporte de ubicación cada cinco minutos como objetivo, con modos de ahorro de 10 a 30 minutos. GPS/GNSS como complemento en exteriores, todavía no implementado. Pruebas en el campus, sujetas al permiso de UADE.",
      mt_wip: "Calibración y validación en una red doméstica, para medir la precisión por habitación. BLE se está evaluando como alternativa.",
      mt_done: "Firmware para la placa ESP32-C3 de pruebas que escanea Wi-Fi y publica por MQTT, backend con estimación por habitación y panel web con plano, historial, exportación a CSV, calibración y cuentas por rol. Incluye simulador y tests.",
      fact_pending: "Pruebas pendientes",
      fact_planned: "Previsto",
      fact_wip: "En desarrollo",
      fact_done: "Implementado",
      flow_iris_note: "Enfoque inicial: literatura médica y oftalmología.",
      flow_iris_src: "Bases científicas públicas",
      kind_docplatform: "Plataforma documental científica",
      lane_venture: "Emprendimiento: cartelería en madera",
      kind_python_app: "Aplicación en Python",
      org_venture: "Emprendimiento independiente",
      org_venture_meta: "Cartelería personalizada en madera",
      role_venture: "Diseño y fabricación de cartelería en madera",
      date_venture: "Septiembre 2018 – septiembre 2019",
      ven_1: "Diseño de carteles a medida a partir del pedido de cada cliente.",
      ven_2: "Fabricación y terminación de las piezas.",
      ven_3: "Compra y gestión de materiales.",
      ven_4: "Presupuestos y atención al cliente, desde la consulta hasta la entrega.",
      cartones_period: "Marzo 2014 – agosto 2018",
      cartones_seq: "Puestos en orden cronológico",
      sg_ai: "Inteligencia artificial y LLMs",
      sg_data: "Datos y Business Intelligence",
      sg_qa: "Testing y QA",
      sk_genai: "IA generativa",
      sk_agents: "Agentes de IA",
      deg_analyst: "Analista en Informática",
      deg_analyst_meta: "Título obtenido",
      hero_goal: "Mi objetivo es transformar problemas reales en soluciones tecnológicas eficientes, escalables y funcionales.",
      filter_infra: "Infraestructura",
      kind_infra: "Infraestructura y administración de sistemas",
      srv_status: "Operativo, en evolución",
      srv_summary: "Infraestructura tecnológica propia basada en Linux para el alojamiento de aplicaciones, administración de servicios, almacenamiento, acceso remoto, automatización y monitorización.",
      srv_problem: "Disponer de una infraestructura propia que permita alojar aplicaciones, administrar servicios, centralizar archivos y automatizar tareas sin depender exclusivamente de plataformas externas.",
      srv_solution: "Implementación y administración de un servidor Linux que integra contenedores, almacenamiento compartido, redes privadas, acceso remoto, publicación de aplicaciones mediante dominios propios, monitorización y automatización de tareas.",
      srv_f1: "Administración de Ubuntu Server.",
      srv_f2: "Despliegue y alojamiento de aplicaciones mediante Docker.",
      srv_f3: "Acceso remoto mediante SSH y Tailscale.",
      srv_f4: "Almacenamiento compartido mediante Samba.",
      srv_f5: "Gestión de firewall con UFW.",
      srv_f6: "Protección y control de accesos.",
      srv_f7: "Publicación de aplicaciones mediante Cloudflare Tunnel.",
      srv_f8: "Automatización de respaldos mediante Bash y systemd.",
      srv_f9: "Monitorización de recursos y servicios mediante Netdata.",
      srv_f10: "Tareas programadas y controles de seguridad.",
      srv_state: "Infraestructura operativa utilizada para alojar proyectos propios y académicos, con mejoras continuas en seguridad, automatización, disponibilidad y administración de servicios.",
      srv_note: "Infraestructura privada: no se publican direcciones, accesos ni configuraciones.",
      srv_alt: "Diagrama conceptual de AndolServer: servidor Ubuntu con Docker, acceso remoto por SSH y Tailscale, publicación con Cloudflare Tunnel, seguridad con UFW, Fail2ban y ClamAV, almacenamiento con Samba, automatización con Bash y systemd y monitorización con Netdata.",
      srv_d_sec: "Seguridad",
      srv_d_remote: "Acceso remoto",
      srv_d_pub: "Publicación",
      srv_d_storage: "Almacenamiento",
      srv_d_auto: "Automatización",
      srv_d_mon: "Monitorización"
    },

    en: {
      meta_title: "Sergio Andolcetti | Software development, applied AI and automation",
      meta_desc: "Sergio Andolcetti, IT Analyst and Computer Engineering student at UADE. Software development, applied AI and process automation, with more than ten years of experience in operations, planning and data analysis.",
      og_locale: "en_US",

      skip_link: "Skip to content",
      brand_label: "andol.dev, home",
      nav_open: "Open menu",
      nav_close: "Close menu",
      nav_label: "Sections",
      nav_projects: "Projects",
      nav_experience: "Experience",
      nav_skills: "Skills",
      nav_education: "Education",
      nav_contact: "Contact",
      lang_label: "Language",

      hero_status: "Open to new opportunities",
      hero_role: "Software development | Applied AI | Automation & data",
      hero_lede: "IT Analyst, Mechanical Technician in Machine Tools and Computer Engineering student at UADE. I combine more than ten years of professional experience in operations, planning and data analysis with software development, applied artificial intelligence and process automation.",
      hero_cta_projects: "View projects",
      hero_cta_cv: "Download CV",
      hero_photo_alt: "Portrait of Sergio Andolcetti",
      hero_location: "Buenos Aires, Argentina",

      path_title: "Career path",
      path_intro: "I started in manufacturing, working in production, warehousing and production scheduling. Between 2018 and 2019 I ran my own custom wooden signage business, and then spent six years in Supply Chain at Galileo Technologies, where I ended up as Master Planner, handling demand and supply planning and automating reports. Since 2026, as an IT Analyst and Computer Engineering student at UADE, I have been working as a freelancer in software development, applied AI, automation and data analysis, and I work as a mechanical technician in a workshop.",
      lane_industry: "Manufacturing: production and warehouse",
      lane_scm: "Supply Chain at Galileo Technologies",
      seg_scm_lead: "Lead",
      seg_scm_admin: "Administrator",
      lane_uade: "Computer Engineering, UADE",
      lane_since_2022: "2022 – today",
      lane_projects: "Personal software projects",
      lane_since_2023: "2023 – today",

      lane_freelance: "Freelance: technology and e-commerce",

      lane_workshop: "Mechanical workshop",

      lane_since_2026: "2026 – today",

      projects_title: "Projects",
      projects_intro: "Personal and collaborative projects that tackle real problems through technology, software development, data and automation.",
      filter_label: "Filter projects by area",
      filter_all: "All",
      filter_web: "Web development",
      filter_data: "Data",
      filter_auto: "Automation",
      filter_iot: "IoT",
      filter_desktop: "Desktop",
      filter_result_all: "Showing all {n} projects.",
      filter_result: "{n} projects in {cat}.",
      filter_result_one: "1 project in {cat}.",

      fact_problem: "Problem",
      fact_solution: "Solution",
      fact_state: "Status",
      fact_role: "My role",
      stack_label: "Technologies",
      repo_private: "Private repository.",
      repo_private_demo: "Private repository. The screenshot shows the dashboard with demo data.",

      kind_iot: "IoT and hardware",
      kind_fullstack: "Full-stack web application",
      kind_desktop: "Desktop application",
      kind_agent: "Python agent",
      kind_prototype: "Web prototype",
      kind_personal: "Personal project",
      kind_site: "Website",

      btn_demo: "Live demo",
      btn_code: "View code",
      btn_download: "Download for Windows",
      btn_screens: "View screenshots",
      btn_docs: "View documentation",
      btn_site: "View site",

      iris_alt: "IRIS diagram: public scientific sources, merging, summary and library",
      iris_status: "In development",
      iris_summary: "A scientific literature platform to search, organize and follow publications, designed to help healthcare professionals keep up with the literature in their specialty.",
      iris_problem: "Keeping up with a specialty's literature means searching several sources by hand, finding the same paper more than once and losing what you meant to read.",
      iris_solution: "It brings results from public scientific databases into one place, merges duplicates, shows a summary of each paper to quickly decide what to read and keeps a personal library with reading states and notes. The initial focus is ophthalmology, with the idea of extending it to other fields.",
      iris_state: "In development, with private, invitation-only access. It has automated unit, integration and end-to-end tests.",

      mt_gallery: "Enlarge the MICRO TRACK UADE dashboard screenshot",
      mt_alt: "MICRO TRACK UADE dashboard with demo data",
      mt_status: "Academic team project",
      mt_summary: "An academic prototype built as a team at UADE to locate the campus cats room by room, using Wi-Fi and ESP32 boards.",
      mt_problem: "Knowing which area of the campus Otto, Luigi and Nala, the UADE cats, are in, with a small device that can fit on a collar. The cats' safety and wellbeing come before any other requirement.",
      mt_solution: "The core technology is Wi-Fi RSSI fingerprinting: the device scans nearby networks and sends the strength of each signal over MQTT. A Python backend stores the readings and estimates the room by comparing them with calibration samples. A web dashboard shows the location on the floor plan, the history and CSV export, with role-based accounts. Testing is done on an ESP32-C3 board; the device planned for the collar is a XIAO ESP32-C6.",

      nexo_gallery: "Enlarge NEXO Salud screenshots",
      nexo_alt: "NEXO Salud home page",
      nexo_status: "Delivered, with a public demo",
      nexo_summary: "A medical appointment system for UADE's Application Testing capstone project.",
      nexo_problem: "Patients must be able to book and cancel appointments without overlapping each other or a professional's schedule, even when two people book at the same time.",
      nexo_solution: "Sign-up and login with JWT, professionals and specialties, real availability, and booking and cancellation governed by ten business rules. To prevent double-booking it combines Serializable transactions with PostgreSQL exclusion constraints, and it is validated with unit and integration tests.",
      nexo_role: "I built the application with the help of AI tools and took part in the final testing phase, where the team also collaborated.",

      gen_gallery: "Enlarge Agente Laboral Gen screenshots",
      gen_alt: "Agente Laboral Gen main screen",
      gen_status: "Working, local and hosted versions",
      gen_summary: "From a CV to a list of real job offers, classified and ready to export.",
      gen_problem: "Job hunting across several portals takes time: you have to turn your CV into searches, go through repeated listings and decide which ones are worth a look.",
      gen_solution: "It analyzes a CV in PDF or Word, detects skills and job categories and suggests searches. It queries real listings on Computrabajo and Bumeran, removes duplicates, classifies the opportunities and exports the results to Excel, from a Streamlit interface.",
      gen_state: "It has a local version, with an offline demo mode, and an instance hosted on my own infrastructure with restricted access. Offers are classified with rules, with no external AI or paid APIs.",

      meta_alt: "Metadata Tool diagram: file, metadata inspection and clean copy",
      meta_status: "Version 1.0.0 released",
      meta_summary: "Checks and cleans the metadata of photos and files before you share them.",
      meta_problem: "Photos carry metadata, such as GPS coordinates or the camera model, that can expose private information without you noticing.",
      meta_solution: "It inspects the metadata of images, including HEIC, and other files; it detects GPS coordinates and computes SHA-256 and pHash to find exact duplicates or visually similar images. It analyzes whole folders and creates copies without GPS or without metadata, never modifying the original file.",
      meta_state: "Version 1.0.0 for Windows, available from GitHub Releases.",

      others_title: "Other projects",
      other_buscador: "Checks job boards, filters by date, area and keywords, skips repeated listings and produces monthly Excel reports. The decision to apply stays with the user.",
      other_basural: "Front-end prototype for reporting and managing open-air dumps: public map, geolocated reports and a municipal dashboard with indicators, using demo data.",
      other_mosquito: "Website proposal for a steakhouse in Almagro, Buenos Aires, with menu, live open or closed hours and WhatsApp bookings. In progress.",
      dash_title: "Sales orders dashboard",
      other_dashboard: "Tracking of orders, customers and shipping methods, with data modeling and KPIs.",
      ig_title: "Instagram to WhatsApp automation",
      other_ig: "A flow that replies to Instagram comments and routes inquiries to WhatsApp to speed up the first contact.",
      other_terapia: "Institutional services website, focused on simple navigation.",
      other_eureka: "Responsive educational platform, built as the final project of the Web Design course at UADE.",

      exp_title: "Experience",

      org_freelance: "Self-employed professional",

      org_freelance_meta: "Freelance, since 2026",

      role_freelance: "Freelance, technology and e-commerce",

      date_freelance: "January 2026 – present",

      fl_1: "Delivery of freelance projects: requirements management, planning, meeting deadlines and problem solving.",

      fl_2: "Software development, automation, data analysis and artificial intelligence, in personal projects and in freelance projects for clients.",

      fl_3: "End-to-end management of online sales on Mercado Libre: listings, customer service, stock, costs, fees and logistics.",

      fl_4: "Management of my personal investment portfolio, with technical and fundamental analysis and risk management (own investments only, no advice to third parties).",

      org_workshop: "Mechanical workshop",

      org_workshop_meta: "Since 2026",

      role_workshop: "Mechanical Technician / Workshop Assistant",

      date_workshop: "June 2026 – present",

      ws_1: "Technical assistance with mechanical work.",

      ws_2: "Applying my training as a Mechanical Technician in Machine Tools.",
      org_galileo_meta: "Supply Chain, 2019 to 2025",
      date_mp: "February 2024 – December 2025",
      mp_1: "Demand and supply planning to ensure material availability and reduce the risk of stockouts.",
      mp_2: "Analysis of demand and inventory data from the ERP and Oracle, databases and Excel, to support operational decisions.",
      mp_3: "Automation of reports and KPIs with SQL and macros, which reduced errors and improved data consistency.",
      mp_4: "Coordination with purchasing, logistics and operations to track deviations and compliance.",
      role_admin: "Supply Chain Administrator",
      date_admin: "January 2022 – January 2024",
      adm_1: "Tracking of sales orders and deliveries, with end-to-end administrative traceability.",
      adm_2: "Process digitalization and data quality control in the ERP.",
      adm_3: "Operational reports and macros that gave visibility into orders, inventory and supply.",
      role_lead: "Supply Chain Lead",
      date_lead: "October 2019 – December 2021",
      lead_1: "Inventory and stock level control to improve availability and reduce shortages.",
      lead_2: "Logistics process improvement, incident documentation and root cause analysis.",
      lead_3: "Coordination of operational teams, aligning priorities and responsibilities.",
      earlier_title: "Earlier manufacturing experience",
      cartones_note: "Production and warehouse, using SAP across production, quality, purchasing and warehouse.",
      role_supervisor: "Production supervisor, leading teams of 10 to 30 people per shift",
      role_programmer: "Production scheduler",
      role_warehouse: "Warehouse manager",
      role_assistant: "Production assistant",
      date_assistant2: "Sep 2013 – Mar 2014",
      role_operator: "Production operator",
      date_operator: "Mar 2013 – Aug 2013",

      skills_title: "Skills",
      skills_intro: "I separate what I use at work or in projects from what I know or am still learning.",
      legend_label: "Legend",
      lvl_p: "Used at work or in projects",
      lvl_k: "Working knowledge",
      lvl_f: "Currently studying",
      sg_dev: "Software development",
      sk_func: "Functional testing",
      sk_int: "Integration tests",
      sk_unit: "Unit tests",
      sk_autotest: "Test automation",
      sg_infra: "Infrastructure and IoT",
      sk_git: "Git and GitHub",
      sk_servers: "Linux server administration",
      sk_networks: "Networking",
      sg_ops: "Management and operations",
      sk_inventory: "Inventory",
      sk_ci: "Continuous improvement",

      edu_title: "Education",
      edu_degrees: "Degrees",
      deg_uade: "Computer Engineering",
      deg_uade_dates: "March 2022 – in progress",
      deg_uade_desc: "Object-oriented programming with Java, data structures, databases and SQL, systems analysis and application testing.",
      deg_tech: "Mechanical Technician, Machine Tools",
      deg_tech_school: "Technical School No. 23 “Casal Calviño”",
      deg_tech_desc: "Computer numerical control (CNC), programmable logic controllers (PLC), pneumatics and technical drawing with AutoCAD.",
      langs_title: "Languages",
      lang_es: "Spanish",
      lang_native: "Native",
      lang_en: "English",
      lang_it: "Italian",
      certs_title: "Certifications",
      cert_cyber: "Introduction to Cybersecurity",
      cert_cyber_meta: "EducaciónIT, 18 hours, February 2025",
      cert_crime: "Cybercrime and Digital Evidence",
      cert_crime_meta: "EducaciónIT, 14 hours, March 2025",
      cert_da_meta: "CoderHouse, 46 hours, September 2023",
      cert_py_meta: "CoderHouse, 52 hours, April 2023",
      cert_web: "Web Development",
      cert_web_meta: "CoderHouse, 45 hours, April 2023",
      cert_view: "View certificate",

      contact_title: "Contact",
      contact_lede: "If you have an opportunity or want to talk about a project, send me an email.",
      copy_email: "Copy email",
      toast_copied: "Email copied",
      toast_copy_fail: "Couldn't copy. Select the address and copy it manually.",
      footer_source: "Source code of this site",
      lightbox_label: "Project screenshots",
      close: "Close",

      gal_mt1_t: "Monitoring dashboard",
      gal_mt1_s: "Demo data: each cat's estimated room, signal status and the floor plan.",
      gal_nexo1_t: "Home",
      gal_nexo1_s: "Public page with access to booking and the list of professionals.",
      gal_nexo2_t: "Professionals",
      gal_nexo2_s: "Search by name, specialty and next availability.",
      gal_gen1_t: "Main screen",
      gal_gen1_s: "Main screen of Agente Laboral Gen with real search mode and safety status.",
      gal_gen2_t: "CV analysis",
      gal_gen2_s: "Filters and searches generated from the detected profile, with processed job listing metrics.",
      gal_gen3_t: "Real results",
      gal_gen3_s: "Real Computrabajo results with deduplication, classification and metrics.",
      gal_resumen_t: "Agent summary report",
      gal_resumen_s: "Totals, verdicts and execution status.",
      gal_todos_t: "Classified job offers",
      gal_todos_s: "View with categories, suggested decision and posting details.",
      gal_dash_t: "Sales orders dashboard",
      gal_dash_s: "Orders, customers and shipping methods in Power BI.",
      flow_iris_merge: "Merges and removes duplicates",
      flow_iris_summary: "Summary for quick reading",
      flow_iris_library: "Library with reading states and notes",
      flow_meta_in: "Photo or folder",
      flow_meta_inspect: "Metadata and GPS",
      flow_meta_sha: "SHA-256: exact duplicates",
      flow_meta_phash: "pHash: similar images",
      flow_meta_out: "Copy without GPS or metadata",
      flow_meta_orig: "The original file is never modified.",
      gal_basural_t: "Municipal dashboard",
      gal_basural_s: "Prototype indicators, with demo data.",
      gal_ig_t: "Instagram to WhatsApp automation",
      gal_ig_s: "Presentation piece for the flow.",
      gal_terapia_t: "Terapia Animal",
      gal_terapia_s: "Website home page.",
      gal_eureka_t: "Eureka",
      gal_eureka_s: "Platform home page.",
      extra_note: "Courses without a certificate published on this site.",
      extra_uba_meta: "University of Buenos Aires, 2014",
      extra_leadership: "Leadership",
      extra_speaking: "Public speaking",
      extra_genai_meta: "Microsoft and LinkedIn, 2025",
      extra_genai: "Generative AI Productivity",
      extra_title: "Additional training",
      mt_pending: "Per-room accuracy, reporting frequency, battery life, power consumption, the collar enclosure and operation on campus. None of them has been validated yet.",
      mt_planned: "Final device based on the XIAO ESP32-C6. A location report every five minutes as the target, with power-saving modes of 10 to 30 minutes. GPS/GNSS as an outdoor complement, not implemented yet. Campus tests, subject to UADE's permission.",
      mt_wip: "Calibration and validation on a home network, to measure per-room accuracy. BLE is being evaluated as an alternative.",
      mt_done: "Firmware for the ESP32-C3 test board that scans Wi-Fi and publishes over MQTT, a backend with room-level estimation and a web dashboard with floor plan, history, CSV export, calibration and role-based accounts. Includes a simulator and tests.",
      fact_pending: "Pending tests",
      fact_planned: "Planned",
      fact_wip: "In progress",
      fact_done: "Implemented",
      flow_iris_note: "Initial focus: medical literature and ophthalmology.",
      flow_iris_src: "Public scientific databases",
      kind_docplatform: "Scientific literature platform",
      lane_venture: "Own business: wooden signage",
      kind_python_app: "Python application",
      org_venture: "Independent business",
      org_venture_meta: "Custom wooden signage",
      role_venture: "Design and production of wooden signs",
      date_venture: "September 2018 – September 2019",
      ven_1: "Design of custom signs based on each customer's request.",
      ven_2: "Production and finishing of each piece.",
      ven_3: "Purchasing and management of materials.",
      ven_4: "Quotes and customer service, from the first inquiry to delivery.",
      cartones_period: "March 2014 – August 2018",
      cartones_seq: "Positions in chronological order",
      sg_ai: "AI and LLMs",
      sg_data: "Data and Business Intelligence",
      sg_qa: "Testing & QA",
      sk_genai: "Generative AI",
      sk_agents: "AI agents",
      deg_analyst: "IT Analyst (Analista en Informática)",
      deg_analyst_meta: "Completed degree",
      hero_goal: "My goal is to turn real-world problems into technology solutions that are efficient, scalable and fit for purpose.",
      filter_infra: "Infrastructure",
      kind_infra: "Infrastructure and systems administration",
      srv_status: "Operational and evolving",
      srv_summary: "My own Linux-based infrastructure for hosting applications, managing services, storage, remote access, automation and monitoring.",
      srv_problem: "Having my own infrastructure to host applications, manage services, centralize files and automate tasks without relying solely on external platforms.",
      srv_solution: "Setting up and running a Linux server that brings together containers, shared storage, private networking, remote access, application publishing on my own domains, monitoring and task automation.",
      srv_f1: "Ubuntu Server administration.",
      srv_f2: "Application deployment and hosting with Docker.",
      srv_f3: "Remote access via SSH and Tailscale.",
      srv_f4: "Shared storage with Samba.",
      srv_f5: "Firewall management with UFW.",
      srv_f6: "Access protection and control.",
      srv_f7: "Application publishing through Cloudflare Tunnel.",
      srv_f8: "Automated backups with Bash and systemd.",
      srv_f9: "Resource and service monitoring with Netdata.",
      srv_f10: "Scheduled tasks and security checks.",
      srv_state: "Operational infrastructure used to host personal and academic projects, with ongoing improvements in security, automation, availability and service management.",
      srv_note: "Private infrastructure: addresses, access details and configuration are not published.",
      srv_alt: "Conceptual diagram of AndolServer: an Ubuntu server with Docker, remote access via SSH and Tailscale, publishing through Cloudflare Tunnel, security with UFW, Fail2ban and ClamAV, storage with Samba, automation with Bash and systemd, and monitoring with Netdata.",
      srv_d_sec: "Security",
      srv_d_remote: "Remote access",
      srv_d_pub: "Publishing",
      srv_d_storage: "Storage",
      srv_d_auto: "Automation",
      srv_d_mon: "Monitoring"
    },

    it: {
      meta_title: "Sergio Andolcetti | Sviluppo software, IA applicata e automazione",
      meta_desc: "Sergio Andolcetti, Analista informatico e studente di Ingegneria Informatica alla UADE. Sviluppo software, IA applicata e automazione dei processi, con oltre dieci anni di esperienza in operazioni, pianificazione e analisi dei dati.",
      og_locale: "it_IT",

      skip_link: "Vai al contenuto",
      brand_label: "andol.dev, home",
      nav_open: "Apri il menu",
      nav_close: "Chiudi il menu",
      nav_label: "Sezioni",
      nav_projects: "Progetti",
      nav_experience: "Esperienza",
      nav_skills: "Competenze",
      nav_education: "Formazione",
      nav_contact: "Contatti",
      lang_label: "Lingua",

      hero_status: "Disponibile per nuove opportunità",
      hero_role: "Sviluppo software | IA applicata | Automazione e dati",
      hero_lede: "Analista informatico, Tecnico Meccanico in Macchine Utensili e studente di Ingegneria Informatica alla UADE. Unisco oltre dieci anni di esperienza professionale in operazioni, pianificazione e analisi dei dati con lo sviluppo software, l'intelligenza artificiale applicata e l'automazione dei processi.",
      hero_cta_projects: "Vedi i progetti",
      hero_cta_cv: "Scarica il CV",
      hero_photo_alt: "Ritratto di Sergio Andolcetti",
      hero_location: "Buenos Aires, Argentina",

      path_title: "Percorso",
      path_intro: "Ho iniziato nell'industria, tra produzione, magazzino e programmazione della produzione. Tra il 2018 e il 2019 ho avuto un'attività in proprio di insegne personalizzate in legno, poi ho passato sei anni nella Supply Chain di Galileo Technologies, dove sono arrivato al ruolo di Master Planner, pianificando domanda e approvvigionamento e automatizzando i report. Dal 2026, come Analista informatico e studente di Ingegneria Informatica alla UADE, lavoro come libero professionista nello sviluppo software, nell'IA applicata, nell'automazione e nell'analisi dei dati, e collaboro come tecnico meccanico in un'officina.",
      lane_industry: "Industria: produzione e magazzino",
      lane_scm: "Supply Chain in Galileo Technologies",
      seg_scm_lead: "Responsabile",
      seg_scm_admin: "Amministrativo",
      lane_uade: "Ingegneria Informatica, UADE",
      lane_since_2022: "2022 – oggi",
      lane_projects: "Progetti software personali",
      lane_since_2023: "2023 – oggi",

      lane_freelance: "Freelance: tecnologia ed e-commerce",

      lane_workshop: "Officina meccanica",

      lane_since_2026: "2026 – oggi",

      projects_title: "Progetti",
      projects_intro: "Progetti personali e collaborativi orientati a risolvere problemi reali attraverso la tecnologia, lo sviluppo software, i dati e l'automazione.",
      filter_label: "Filtra i progetti per area",
      filter_all: "Tutti",
      filter_web: "Sviluppo web",
      filter_data: "Dati",
      filter_auto: "Automazione",
      filter_iot: "IoT",
      filter_desktop: "Desktop",
      filter_result_all: "Sono mostrati tutti i {n} progetti.",
      filter_result: "{n} progetti in {cat}.",
      filter_result_one: "1 progetto in {cat}.",

      fact_problem: "Problema",
      fact_solution: "Soluzione",
      fact_state: "Stato",
      fact_role: "Il mio ruolo",
      stack_label: "Tecnologie",
      repo_private: "Repository privato.",
      repo_private_demo: "Repository privato. Lo screenshot mostra il pannello con dati dimostrativi.",

      kind_iot: "IoT e hardware",
      kind_fullstack: "Applicazione web full-stack",
      kind_desktop: "Applicazione desktop",
      kind_agent: "Agente in Python",
      kind_prototype: "Prototipo web",
      kind_personal: "Progetto personale",
      kind_site: "Sito web",

      btn_demo: "Vedi la demo",
      btn_code: "Vedi il codice",
      btn_download: "Scarica per Windows",
      btn_screens: "Vedi gli screenshot",
      btn_docs: "Vedi la documentazione",
      btn_site: "Vedi il sito",

      iris_alt: "Diagramma di IRIS: fonti scientifiche pubbliche, unificazione, riassunto e biblioteca",
      iris_status: "In sviluppo",
      iris_summary: "Una piattaforma di documentazione scientifica per cercare, organizzare e seguire pubblicazioni, pensata per aiutare i professionisti sanitari a restare aggiornati sulla letteratura della loro specialità.",
      iris_problem: "Restare aggiornati sulla letteratura di una specialità significa cercare a mano in più fonti, trovare lo stesso lavoro ripetuto e perdere ciò che si voleva leggere.",
      iris_solution: "Riunisce in un unico posto i risultati di banche dati scientifiche pubbliche, unifica i duplicati, mostra un riassunto di ogni pubblicazione per decidere in fretta cosa leggere e conserva una biblioteca personale con stati e note. Il focus iniziale è l'oftalmologia, con l'idea di estenderlo ad altre aree.",
      iris_state: "In sviluppo, con accesso privato su invito. Dispone di test automatici unitari, di integrazione ed end-to-end.",

      mt_gallery: "Ingrandisci lo screenshot del pannello di MICRO TRACK UADE",
      mt_alt: "Pannello di MICRO TRACK UADE con dati dimostrativi",
      mt_status: "Progetto accademico di gruppo",
      mt_summary: "Un prototipo accademico sviluppato in gruppo alla UADE per localizzare stanza per stanza i gatti del campus, con Wi-Fi e schede ESP32.",
      mt_problem: "Sapere in quale zona del campus si trovano Otto, Luigi e Nala, i gatti della UADE, con un dispositivo piccolo da portare su un collare. La sicurezza e il benessere dei gatti vengono prima di qualsiasi altro requisito.",
      mt_solution: "La tecnologia principale è il fingerprinting RSSI via Wi-Fi: il dispositivo scansiona le reti vicine e invia l'intensità di ogni segnale via MQTT. Un backend in Python salva le letture e stima la stanza confrontandole con campioni di calibrazione. Un pannello web mostra la posizione sulla planimetria, lo storico e l'esportazione in CSV, con account per ruolo. I test vengono svolti su una scheda ESP32-C3; il dispositivo previsto per il collare è una XIAO ESP32-C6.",

      nexo_gallery: "Ingrandisci gli screenshot di NEXO Salud",
      nexo_alt: "Pagina iniziale di NEXO Salud",
      nexo_status: "Consegnato, con demo pubblica",
      nexo_summary: "Un sistema di prenotazione di visite mediche per il progetto integratore di Testing di Applicazioni della UADE.",
      nexo_problem: "I pazienti devono poter prenotare e cancellare visite senza sovrapporsi tra loro né all'agenda di ogni professionista, anche quando due persone prenotano nello stesso momento.",
      nexo_solution: "Registrazione e accesso con JWT, professionisti e specialità, disponibilità reale, e prenotazione e cancellazione regolate da dieci regole di business. Per evitare le doppie prenotazioni combina transazioni Serializable con exclusion constraint di PostgreSQL, ed è validato con test unitari e di integrazione.",
      nexo_role: "Ho sviluppato l'applicazione con l'aiuto di strumenti di IA e ho partecipato alla fase finale di testing, in cui ha collaborato anche il team.",

      gen_gallery: "Ingrandisci gli screenshot di Agente Laboral Gen",
      gen_alt: "Schermata principale di Agente Laboral Gen",
      gen_status: "Funzionante, locale e su server",
      gen_summary: "Dal CV a una lista di offerte reali, classificate e pronte da esportare.",
      gen_problem: "Cercare lavoro su più portali richiede tempo: bisogna trasformare il CV in ricerche, scartare annunci ripetuti e decidere quali vale la pena guardare.",
      gen_solution: "Analizza il CV in PDF o Word, rileva competenze e categorie professionali e propone ricerche. Consulta offerte reali su Computrabajo e Bumeran, elimina i duplicati, classifica le opportunità ed esporta i risultati in Excel, da un'interfaccia in Streamlit.",
      gen_state: "Ha una versione locale, con una modalità demo offline, e un'istanza ospitata su un'infrastruttura propria con accesso riservato. Classifica con regole, senza IA esterna né API a pagamento.",

      meta_alt: "Diagramma di Metadata Tool: file, ispezione dei metadati e copia pulita",
      meta_status: "Versione 1.0.0 pubblicata",
      meta_summary: "Controlla e ripulisce i metadati di foto e file prima di condividerli.",
      meta_problem: "Le foto contengono metadati, come le coordinate GPS o il modello della fotocamera, che possono esporre informazioni private senza che ce ne accorgiamo.",
      meta_solution: "Ispeziona i metadati di immagini, anche HEIC, e di altri file; rileva le coordinate GPS e calcola SHA-256 e pHash per trovare duplicati esatti o immagini visivamente simili. Analizza intere cartelle e crea copie senza GPS o senza metadati, senza mai modificare il file originale.",
      meta_state: "Versione 1.0.0 per Windows, scaricabile da GitHub Releases.",

      others_title: "Altri progetti",
      other_buscador: "Controlla i portali di lavoro, filtra per data, zona e parole chiave, evita annunci ripetuti e genera report Excel mensili. La decisione di candidarsi resta all'utente.",
      other_basural: "Prototipo front-end per segnalare e gestire discariche a cielo aperto: mappa pubblica, segnalazioni geolocalizzate e pannello comunale con indicatori, con dati dimostrativi.",
      other_mosquito: "Proposta di sito web per una griglieria di Almagro, a Buenos Aires, con menù, orari con stato aperto o chiuso in tempo reale e prenotazioni via WhatsApp. In sviluppo.",
      dash_title: "Dashboard degli ordini di vendita",
      other_dashboard: "Monitoraggio di ordini, clienti e metodi di spedizione, con modellazione dei dati e KPI.",
      ig_title: "Automazione da Instagram a WhatsApp",
      other_ig: "Un flusso che risponde ai commenti su Instagram e indirizza le richieste su WhatsApp per velocizzare il primo contatto.",
      other_terapia: "Sito istituzionale di servizi, con una navigazione semplice.",
      other_eureka: "Piattaforma educativa responsive, realizzata come progetto finale del corso di Web Design alla UADE.",

      exp_title: "Esperienza",

      org_freelance: "Libero professionista",

      org_freelance_meta: "Freelance, dal 2026",

      role_freelance: "Freelance, tecnologia ed e-commerce",

      date_freelance: "Gennaio 2026 – oggi",

      fl_1: "Realizzazione di progetti freelance: gestione dei requisiti, pianificazione, rispetto delle consegne e risoluzione dei problemi.",

      fl_2: "Sviluppo software, automazione, analisi dei dati e intelligenza artificiale, in progetti personali e in progetti freelance per clienti.",

      fl_3: "Gestione completa delle vendite online su Mercado Libre: inserzioni, assistenza commerciale, stock, costi, commissioni e logistica.",

      fl_4: "Gestione del mio portafoglio personale di investimenti, con analisi tecnica e fondamentale e gestione del rischio (solo investimenti propri, nessuna consulenza a terzi).",

      org_workshop: "Officina meccanica",

      org_workshop_meta: "Dal 2026",

      role_workshop: "Tecnico Meccanico / Assistente d'officina",

      date_workshop: "Giugno 2026 – oggi",

      ws_1: "Assistenza tecnica nei lavori meccanici.",

      ws_2: "Applicazione della mia formazione come Tecnico Meccanico in Macchine Utensili.",
      org_galileo_meta: "Supply Chain, dal 2019 al 2025",
      date_mp: "Febbraio 2024 – dicembre 2025",
      mp_1: "Pianificazione della domanda e dell'approvvigionamento per garantire la disponibilità dei materiali e ridurre il rischio di rotture di stock.",
      mp_2: "Analisi dei dati di domanda e inventario con informazioni dall'ERP e da Oracle, database ed Excel, a supporto delle decisioni operative.",
      mp_3: "Automazione di report e indicatori con SQL e macro, che ha ridotto gli errori e migliorato la coerenza delle informazioni.",
      mp_4: "Coordinamento con acquisti, logistica e operations per il monitoraggio di scostamenti e conformità.",
      role_admin: "Amministrativo Supply Chain",
      date_admin: "Gennaio 2022 – gennaio 2024",
      adm_1: "Monitoraggio di ordini di vendita e consegne, con tracciabilità amministrativa end-to-end.",
      adm_2: "Digitalizzazione dei processi e controllo della qualità dei dati nell'ERP.",
      adm_3: "Report operativi e macro che hanno dato visibilità allo stato di ordini, inventario e approvvigionamento.",
      role_lead: "Responsabile Supply Chain",
      date_lead: "Ottobre 2019 – dicembre 2021",
      lead_1: "Controllo dell'inventario e dei livelli di stock per migliorare la disponibilità e ridurre le mancanze.",
      lead_2: "Miglioramento dei processi logistici, documentazione degli incidenti e analisi delle cause.",
      lead_3: "Coordinamento dei team operativi, allineando priorità e responsabilità.",
      earlier_title: "Esperienza industriale precedente",
      cartones_note: "Produzione e magazzino, con uso di SAP in produzione, qualità, acquisti e magazzino.",
      role_supervisor: "Supervisore di produzione, con team da 10 a 30 persone per turno",
      role_programmer: "Programmatore della produzione",
      role_warehouse: "Responsabile di magazzino",
      role_assistant: "Assistente di produzione",
      date_assistant2: "Set 2013 – mar 2014",
      role_operator: "Operatore di produzione",
      date_operator: "Mar 2013 – ago 2013",

      skills_title: "Competenze",
      skills_intro: "Distinguo ciò che uso al lavoro o nei progetti da ciò che conosco o sto imparando.",
      legend_label: "Legenda",
      lvl_p: "Usata al lavoro o nei progetti",
      lvl_k: "Conoscenza",
      lvl_f: "In formazione",
      sg_dev: "Sviluppo software",
      sk_func: "Testing funzionale",
      sk_int: "Test di integrazione",
      sk_unit: "Test unitari",
      sk_autotest: "Automazione dei test",
      sg_infra: "Infrastruttura e IoT",
      sk_git: "Git e GitHub",
      sk_servers: "Amministrazione di server Linux",
      sk_networks: "Reti",
      sg_ops: "Gestione e operazioni",
      sk_inventory: "Inventario",
      sk_ci: "Miglioramento continuo",

      edu_title: "Formazione",
      edu_degrees: "Studi",
      deg_uade: "Ingegneria Informatica",
      deg_uade_dates: "Marzo 2022 – in corso",
      deg_uade_desc: "Programmazione orientata agli oggetti con Java, strutture dati, database e SQL, analisi dei sistemi e testing di applicazioni.",
      deg_tech: "Tecnico Meccanico in Macchine Utensili",
      deg_tech_school: "Scuola Tecnica N. 23 “Casal Calviño”",
      deg_tech_desc: "Controllo numerico (CNC), controllori programmabili (PLC), pneumatica e disegno tecnico con AutoCAD.",
      langs_title: "Lingue",
      lang_es: "Spagnolo",
      lang_native: "Madrelingua",
      lang_en: "Inglese",
      lang_it: "Italiano",
      certs_title: "Certificazioni",
      cert_cyber: "Introduzione alla Cybersecurity",
      cert_cyber_meta: "EducaciónIT, 18 ore, febbraio 2025",
      cert_crime: "Cybercrime e prove digitali",
      cert_crime_meta: "EducaciónIT, 14 ore, marzo 2025",
      cert_da_meta: "CoderHouse, 46 ore, settembre 2023",
      cert_py_meta: "CoderHouse, 52 ore, aprile 2023",
      cert_web: "Sviluppo Web",
      cert_web_meta: "CoderHouse, 45 ore, aprile 2023",
      cert_view: "Vedi il certificato",

      contact_title: "Contatti",
      contact_lede: "Se hai una proposta o vuoi parlare di un progetto, scrivimi.",
      copy_email: "Copia l'email",
      toast_copied: "Email copiata",
      toast_copy_fail: "Impossibile copiare. Seleziona l'indirizzo e copialo a mano.",
      footer_source: "Codice sorgente di questo sito",
      lightbox_label: "Screenshot del progetto",
      close: "Chiudi",

      gal_mt1_t: "Pannello di monitoraggio",
      gal_mt1_s: "Dati dimostrativi: stanza stimata di ogni gatto, stato del segnale e planimetria.",
      gal_nexo1_t: "Home",
      gal_nexo1_s: "Pagina pubblica con accesso alla prenotazione e all'elenco dei professionisti.",
      gal_nexo2_t: "Professionisti",
      gal_nexo2_s: "Ricerca per nome, specialità e prossima disponibilità.",
      gal_gen1_t: "Schermata principale",
      gal_gen1_s: "Schermata principale di Agente Laboral Gen con modalità di ricerca reale e stato di sicurezza.",
      gal_gen2_t: "Analisi del CV",
      gal_gen2_s: "Filtri e ricerche generate dal profilo rilevato, con metriche delle offerte elaborate.",
      gal_gen3_t: "Risultati reali",
      gal_gen3_s: "Risultati reali di Computrabajo con deduplicazione, classificazione e metriche.",
      gal_resumen_t: "Report riepilogativo dell'agente",
      gal_resumen_s: "Totali, verdetti e stato di esecuzione.",
      gal_todos_t: "Offerte classificate",
      gal_todos_s: "Vista con categorie, decisione suggerita e dati dell'annuncio.",
      gal_dash_t: "Dashboard degli ordini di vendita",
      gal_dash_s: "Ordini, clienti e metodi di spedizione in Power BI.",
      flow_iris_merge: "Unisce ed elimina i duplicati",
      flow_iris_summary: "Riassunto per una lettura rapida",
      flow_iris_library: "Biblioteca con stati e note",
      flow_meta_in: "Foto o cartella",
      flow_meta_inspect: "Metadati e GPS",
      flow_meta_sha: "SHA-256: duplicati esatti",
      flow_meta_phash: "pHash: immagini simili",
      flow_meta_out: "Copia senza GPS o senza metadati",
      flow_meta_orig: "Il file originale non viene mai modificato.",
      gal_basural_t: "Pannello comunale",
      gal_basural_s: "Indicatori del prototipo, con dati dimostrativi.",
      gal_ig_t: "Automazione da Instagram a WhatsApp",
      gal_ig_s: "Immagine di presentazione del flusso.",
      gal_terapia_t: "Terapia Animal",
      gal_terapia_s: "Pagina iniziale del sito.",
      gal_eureka_t: "Eureka",
      gal_eureka_s: "Pagina iniziale della piattaforma.",
      extra_note: "Corsi senza certificato pubblicato su questo sito.",
      extra_uba_meta: "Università di Buenos Aires, 2014",
      extra_leadership: "Leadership",
      extra_speaking: "Public speaking",
      extra_genai_meta: "Microsoft e LinkedIn, 2025",
      extra_genai: "Produttività con l'IA generativa",
      extra_title: "Formazione complementare",
      mt_pending: "Precisione per stanza, frequenza dei report, autonomia della batteria, consumi, involucro per il collare e funzionamento nel campus. Nessuno di questi aspetti è stato ancora validato.",
      mt_planned: "Dispositivo finale basato sulla XIAO ESP32-C6. Un report della posizione ogni cinque minuti come obiettivo, con modalità di risparmio da 10 a 30 minuti. GPS/GNSS come complemento all'aperto, non ancora implementato. Test nel campus, soggetti al permesso della UADE.",
      mt_wip: "Calibrazione e validazione su una rete domestica, per misurare la precisione per stanza. Il BLE è in valutazione come alternativa.",
      mt_done: "Firmware per la scheda di test ESP32-C3 che scansiona il Wi-Fi e pubblica via MQTT, backend con stima per stanza e pannello web con planimetria, storico, esportazione in CSV, calibrazione e account per ruolo. Include un simulatore e test.",
      fact_pending: "Test in sospeso",
      fact_planned: "Previsto",
      fact_wip: "In sviluppo",
      fact_done: "Implementato",
      flow_iris_note: "Focus iniziale: letteratura medica e oftalmologia.",
      flow_iris_src: "Banche dati scientifiche pubbliche",
      kind_docplatform: "Piattaforma di documentazione scientifica",
      lane_venture: "Attività in proprio: insegne in legno",
      kind_python_app: "Applicazione in Python",
      org_venture: "Attività in proprio",
      org_venture_meta: "Insegne personalizzate in legno",
      role_venture: "Progettazione e realizzazione di insegne in legno",
      date_venture: "Settembre 2018 – settembre 2019",
      ven_1: "Progettazione di insegne su misura in base alla richiesta di ogni cliente.",
      ven_2: "Realizzazione e rifinitura dei pezzi.",
      ven_3: "Acquisto e gestione dei materiali.",
      ven_4: "Preventivi e assistenza ai clienti, dalla prima richiesta alla consegna.",
      cartones_period: "Marzo 2014 – agosto 2018",
      cartones_seq: "Ruoli in ordine cronologico",
      sg_ai: "Intelligenza artificiale e LLM",
      sg_data: "Dati e Business Intelligence",
      sg_qa: "Testing e QA",
      sk_genai: "IA generativa",
      sk_agents: "Agenti di IA",
      deg_analyst: "Analista informatico (Analista en Informática)",
      deg_analyst_meta: "Titolo conseguito",
      hero_goal: "Il mio obiettivo è trasformare problemi reali in soluzioni tecnologiche efficienti, scalabili e funzionali.",
      filter_infra: "Infrastruttura",
      kind_infra: "Infrastruttura e amministrazione di sistemi",
      srv_status: "Operativo, in evoluzione",
      srv_summary: "Infrastruttura tecnologica propria basata su Linux per l'hosting di applicazioni, la gestione dei servizi, l'archiviazione, l'accesso remoto, l'automazione e il monitoraggio.",
      srv_problem: "Disporre di un'infrastruttura propria per ospitare applicazioni, gestire servizi, centralizzare i file e automatizzare attività senza dipendere esclusivamente da piattaforme esterne.",
      srv_solution: "Implementazione e amministrazione di un server Linux che integra container, archiviazione condivisa, reti private, accesso remoto, pubblicazione di applicazioni su domini propri, monitoraggio e automazione delle attività.",
      srv_f1: "Amministrazione di Ubuntu Server.",
      srv_f2: "Deployment e hosting di applicazioni con Docker.",
      srv_f3: "Accesso remoto tramite SSH e Tailscale.",
      srv_f4: "Archiviazione condivisa con Samba.",
      srv_f5: "Gestione del firewall con UFW.",
      srv_f6: "Protezione e controllo degli accessi.",
      srv_f7: "Pubblicazione di applicazioni tramite Cloudflare Tunnel.",
      srv_f8: "Backup automatizzati con Bash e systemd.",
      srv_f9: "Monitoraggio di risorse e servizi con Netdata.",
      srv_f10: "Attività pianificate e controlli di sicurezza.",
      srv_state: "Infrastruttura operativa usata per ospitare progetti personali e accademici, con miglioramenti continui in sicurezza, automazione, disponibilità e gestione dei servizi.",
      srv_note: "Infrastruttura privata: indirizzi, accessi e configurazioni non vengono pubblicati.",
      srv_alt: "Diagramma concettuale di AndolServer: un server Ubuntu con Docker, accesso remoto tramite SSH e Tailscale, pubblicazione con Cloudflare Tunnel, sicurezza con UFW, Fail2ban e ClamAV, archiviazione con Samba, automazione con Bash e systemd e monitoraggio con Netdata.",
      srv_d_sec: "Sicurezza",
      srv_d_remote: "Accesso remoto",
      srv_d_pub: "Pubblicazione",
      srv_d_storage: "Archiviazione",
      srv_d_auto: "Automazione",
      srv_d_mon: "Monitoraggio"
    }
  };

  const CV = {
    es: { href: "./cv-es.pdf?v=4", name: "CV_Sergio_Andolcetti_ES.pdf" },
    en: { href: "./cv-en.pdf?v=4", name: "CV_Sergio_Andolcetti_EN.pdf" },
    it: { href: "./cv-it.pdf?v=4", name: "CV_Sergio_Andolcetti_IT.pdf" }
  };

  const STORE_KEY = "andol.lang";
  let current = "es";

  function storeGet() {
    try { return window.localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }
  function storeSet(value) {
    try { window.localStorage.setItem(STORE_KEY, value); } catch (e) { /* almacenamiento bloqueado */ }
  }

  function t(key) {
    const dict = T[current] || T.es;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return Object.prototype.hasOwnProperty.call(T.es, key) ? T.es[key] : "";
  }

  function fmt(key, vars) {
    return t(key).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] != null ? String(vars[k]) : m;
    });
  }

  function setMeta(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function initialLang() {
    let fromUrl = null;
    try { fromUrl = new URLSearchParams(window.location.search).get("lang"); } catch (e) { /* URL inválida */ }
    if (fromUrl && SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
    const saved = storeGet();
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    const prefs = navigator.languages || [navigator.language || "es"];
    for (let i = 0; i < prefs.length; i++) {
      const code = String(prefs[i] || "").slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(code) !== -1) return code;
    }
    return "es";
  }

  function apply(lang, opts) {
    current = SUPPORTED.indexOf(lang) !== -1 ? lang : "es";
    const root = document.documentElement;
    root.lang = current;

    document.title = t("meta_title");
    setMeta('meta[name="description"]', t("meta_desc"));
    setMeta('meta[property="og:title"]', t("meta_title"));
    setMeta('meta[name="twitter:title"]', t("meta_title"));
    setMeta('meta[property="og:locale"]', t("og_locale"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = t(el.getAttribute("data-i18n"));
      // Solo escribir si cambia: evita recalcular estilos al cargar en español.
      if (value && el.textContent !== value) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const value = t(el.getAttribute("data-i18n-aria"));
      if (value && el.getAttribute("aria-label") !== value) el.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const value = t(el.getAttribute("data-i18n-alt"));
      if (value && el.getAttribute("alt") !== value) el.setAttribute("alt", value);
    });

    document.querySelectorAll(".lang button[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === current ? "true" : "false");
    });

    const cv = CV[current];
    document.querySelectorAll("#cvDownload, .cv-link").forEach(function (a) {
      a.setAttribute("href", cv.href);
      a.setAttribute("download", cv.name);
    });

    if (!opts || opts.persist !== false) storeSet(current);

    // Si se llegó con ?lang=xx, mantener la URL coherente con el idioma elegido.
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", current);
        window.history.replaceState(null, "", url.toString());
      }
    } catch (e) { /* sin History API */ }

    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: current } }));
  }

  window.i18n = {
    t: t,
    fmt: fmt,
    apply: apply,
    get lang() { return current; },
    languages: SUPPORTED.slice(),
    _table: T
  };

  document.querySelectorAll(".lang button[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () { apply(btn.getAttribute("data-lang")); });
  });

  apply(initialLang(), { persist: false });
})();
