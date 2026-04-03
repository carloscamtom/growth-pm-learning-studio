window.courseModules = [
  {
    id: "m1",
    order: 1,
    title: "Sistema Operativo de Growth PM",
    time: "90 min",
    source: ["Course 2: Examining the Growth Landscape"],
    summary:
      "Base de criterio para no mezclar objetivo de negocio, estrategia, tactica y metrica. Este modulo instala el lenguaje comun que vas a usar en todo el programa.",
    outcomes: [
      "Redactar objetivos con numero, plazo y segmento.",
      "Separar claramente el que del como.",
      "Elegir una metrica primaria y leer sus metricas de apoyo."
    ],
    lessons: [
      {
        id: "m1-l1",
        title: "Objetivo, estrategia y decision",
        concept: "Un Growth PM no mejora el producto en abstracto; mueve una metrica con una apuesta explicita.",
        explanation:
          "Vision es el por que. Objetivo de negocio es el que con numero y plazo. Estrategia de producto es el como a alto nivel. Tacticas son las acciones concretas. Cuando estas capas se mezclan, el equipo discute features en lugar de resultados.",
        framework: [
          "Que quiere lograr el negocio este trimestre.",
          "Que numero demostraria progreso real.",
          "Que segmento importa mas para ese objetivo.",
          "Que apuesta de producto explica el camino."
        ],
        example:
          "En una webapp interna de Customer Success, el objetivo no es 'mejorar onboarding'. El objetivo puede ser subir activacion de cuentas nuevas de 32% a 45% en 10 semanas. La estrategia es reducir tiempo a valor con plantillas y setup guiado.",
        pitfalls: [
          "Confundir feature con estrategia.",
          "Escribir objetivos sin baseline ni fecha.",
          "Elegir un objetivo que no cambia ninguna decision."
        ],
        checklist: [
          "Tengo un numero base y un numero meta.",
          "Puedo explicar por que esa metrica importa al negocio.",
          "La estrategia cabe en una frase clara."
        ],
        reflection: [
          "Que objetivo estas persiguiendo hoy sin haberlo escrito bien.",
          "Que reunion cambiaria si todos distinguieran objetivo y estrategia."
        ]
      },
      {
        id: "m1-l2",
        title: "AARRR, metricas y segmentos",
        concept: "AARRR ubica el problema en el viaje del usuario y evita analizar todo el funnel al mismo tiempo.",
        explanation:
          "La metrica primaria refleja directamente si ganas. Las metricas secundarias explican por que: unas son upstream porque la empujan, otras downstream porque reciben su efecto. La segmentacion evita optimizar promedios enganosos.",
        framework: [
          "Ubica el problema en Acquisition, Activation, Retention, Revenue o Referral.",
          "Elige una sola metrica primaria.",
          "Define dos o tres metricas upstream y downstream.",
          "Corta por rol, tamano de cuenta, canal o caso de uso."
        ],
        example:
          "Si tu problema es activacion, no uses total de registros como metrica principal. Usa porcentaje de cuentas que alcanzan el primer valor en 7 dias, y segmenta por rol del usuario o tipo de cuenta.",
        pitfalls: [
          "Usar vanity metrics como registros totales.",
          "No segmentar y tomar decisiones con promedios.",
          "Poner tres metricas primarias."
        ],
        checklist: [
          "Se en que etapa del journey estoy trabajando.",
          "Tengo una metrica primaria y no cinco.",
          "Tengo al menos un corte de segmentacion util."
        ],
        reflection: [
          "Que segmento puede estar escondiendo tu promedio.",
          "Que metrica usas por costumbre y no por utilidad."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m1-q1",
          prompt: "Cual es el mejor objetivo de negocio.",
          options: [
            "Mejorar onboarding.",
            "Aumentar activacion de 28% a 40% en 8 semanas.",
            "Lanzar un tutorial guiado.",
            "Hacer el producto mas intuitivo."
          ],
          correct: 1,
          explanation:
            "El objetivo correcto incluye direccion, metrica y plazo. Las otras opciones son deseos o iniciativas.",
          why: [
            "Suena importante, pero no es medible.",
            "",
            "Eso es una tactica, no un objetivo.",
            "No hay numero ni criterio de exito."
          ]
        },
        {
          id: "m1-q2",
          prompt: "La estrategia de producto responde principalmente a:",
          options: [
            "Por que existe la empresa.",
            "Como vamos a lograr el objetivo.",
            "Que feature construimos esta semana.",
            "Que quiere el CEO."
          ],
          correct: 1,
          explanation:
            "La estrategia es el camino de alto nivel para mover el objetivo. No es vision, backlog ni opinion jerarquica.",
          why: [
            "Eso describe vision o mision.",
            "",
            "Eso ya es tactica.",
            "Autoridad no reemplaza estrategia."
          ]
        },
        {
          id: "m1-q3",
          prompt: "Si tu metrica primaria es activacion a 7 dias, cual es una metrica upstream razonable.",
          options: [
            "Retencion a 90 dias.",
            "MRR del trimestre.",
            "Porcentaje que conecta la integracion clave en dia 1.",
            "NPS anual."
          ],
          correct: 2,
          explanation:
            "Una metrica upstream ocurre antes y puede empujar activacion. Retencion y revenue estan mas abajo en la cadena.",
          why: [
            "Eso es downstream.",
            "Demasiado lejos del problema.",
            "",
            "Es ruidosa y poco util para esta decision."
          ]
        },
        {
          id: "m1-q4",
          prompt: "Que segmentacion es mas util para investigar baja activacion.",
          options: [
            "Rol del usuario y tipo de cuenta.",
            "Color favorito declarado.",
            "Orden alfabetico del nombre.",
            "Dia del mes del registro sin contexto."
          ],
          correct: 0,
          explanation:
            "Segmentar sirve cuando cambia comportamiento, friccion o valor. Rol y tipo de cuenta suelen explicarlo.",
          why: [
            "",
            "No cambia el uso del producto.",
            "No tiene relacion causal.",
            "Puede servir despues, pero asi sola es debil."
          ]
        },
        {
          id: "m1-q5",
          prompt: "Que opcion describe mejor una vanity metric.",
          options: [
            "Total de registros cuando nadie llega al workflow core.",
            "Porcentaje de cuentas con primer valor en 7 dias.",
            "Retencion semana 4 por cohorte.",
            "Tiempo a primer reporte compartido."
          ],
          correct: 0,
          explanation:
            "Una vanity metric sube sin reflejar progreso real en valor o negocio.",
          why: [
            "",
            "Esa metrica si conecta con valor.",
            "Esa metrica si cambia decisiones.",
            "Esa metrica si describe tiempo a valor."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m1-sa1",
          prompt: "Escribe un objetivo de negocio para una webapp B2B con muchos trials y poco primer valor.",
          goodAnswer: [
            "Debe incluir baseline, meta y plazo.",
            "Debe decir que segmento importa.",
            "No debe sonar como feature."
          ]
        },
        {
          id: "m1-sa2",
          prompt: "Define una metrica primaria, una upstream y una downstream para ese mismo problema.",
          goodAnswer: [
            "La primaria debe reflejar primer valor.",
            "La upstream debe ocurrir antes.",
            "La downstream debe reflejar impacto posterior."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "El CEO dice: 'La retencion esta baja, redisenemos la homepage'. Como responderias para reencuadrar el problema.",
        context:
          "Tienes senales mezcladas de acquisition, activacion y retencion, y nadie definio aun la metrica primaria.",
        goodAnswer: [
          "Separar sintoma, hipotesis y solucion.",
          "Pedir definicion de metrica y etapa AARRR.",
          "Segmentar antes de decidir un rediseno."
        ]
      }
    },
    project: {
      title: "Project: Brief de growth en una pagina",
      brief:
        "Construye un brief corto que conecte objetivo, estrategia, metrica y segmento para un problema real o simulado.",
      deliverables: [
        "Objetivo con baseline, meta y plazo.",
        "Estrategia en una frase.",
        "Metrica primaria y tres metricas de apoyo.",
        "Dos segmentos que compararias primero."
      ],
      rubric: [
        "El objetivo es medible y no una iniciativa.",
        "La estrategia explica un camino, no una lista de features.",
        "Las metricas tienen relacion causal plausible.",
        "La segmentacion cambia decisiones."
      ]
    },
    application: {
      forB2B:
        "Usalo para alinear a producto, CS y operaciones antes de discutir soluciones. En una webapp interna, esta claridad evita optimizar tareas administrativas en lugar del valor real para el equipo.",
      dashboards: [
        "Activacion por rol.",
        "Tiempo a primer valor.",
        "Uso de workflow core por tipo de cuenta."
      ],
      decisions: [
        "Priorizar un segmento con mejor senal de valor.",
        "Cambiar el objetivo trimestral si la metrica es inutil.",
        "Eliminar vanity metrics del dashboard."
      ],
      levers: [
        "Plantillas.",
        "Onboarding guiado.",
        "Reorden de pasos clave."
      ]
    }
  },
  {
    id: "m2",
    order: 2,
    title: "Diagnostico de Funnel y Friccion",
    time: "100 min",
    source: ["Course 3: Sign-up Flow Optimization"],
    summary:
      "Aprendes a mapear flujos, medir drop-offs y distinguir friccion util de friccion innecesaria. La idea no es quitar pasos por quitar, sino quitar friccion donde no agrega valor.",
    outcomes: [
      "Mapear un signup funnel paso a paso.",
      "Detectar el cuello de botella principal.",
      "Separar friccion buena de friccion mala."
    ],
    lessons: [
      {
        id: "m2-l1",
        title: "Funnel, pasos y drop-offs",
        concept: "Un funnel sano no es el que tiene menos pasos; es el que deja pasar a los usuarios correctos con el minimo costo cognitivo necesario.",
        explanation:
          "Para diagnosticar signup o onboarding necesitas una definicion clara de pasos y una instrumentacion consistente. Sin eso, la discusion termina en opiniones de UX.",
        framework: [
          "Lista cada paso visible y cada evento tecnico.",
          "Mide conversion entre pasos.",
          "Calcula abandonos absolutos y relativos.",
          "Mira el problema por segmento, no solo total."
        ],
        example:
          "Si 80% acepta invitacion, 60% crea cuenta y 25% conecta integracion, el cuello de botella puede no estar en registro sino en el paso que pide datos sensibles o esfuerzo tecnico.",
        pitfalls: [
          "Medir solo el ultimo paso.",
          "No distinguir usuarios validos de ruido.",
          "Cambiar el flujo sin conocer el paso roto."
        ],
        checklist: [
          "Tengo un funnel instrumentado extremo a extremo.",
          "Se donde cae mas volumen y donde cae mas porcentaje.",
          "Puedo aislar segmentos relevantes."
        ],
        reflection: [
          "Que paso del funnel juzgas por intuicion y no por datos.",
          "Que paso parece importante pero probablemente no lo sea."
        ]
      },
      {
        id: "m2-l2",
        title: "Good friction vs bad friction",
        concept: "No toda friccion es enemiga. A veces una pregunta, una prueba o un filtro mejora calidad, intencion o confianza.",
        explanation:
          "Bad friction es carga innecesaria: pedir datos antes de valor, duplicar esfuerzos, usar lenguaje ambiguo. Good friction es la que selecciona usuarios con mejor fit, aumenta compromiso o protege calidad del proceso.",
        framework: [
          "Preguntate si el paso protege calidad o solo agrega burocracia.",
          "Mide si mejora la metrica principal o solo baja conversion.",
          "Evalua costo cognitivo contra senal de valor."
        ],
        example:
          "Pedir conectar CRM antes de mostrar un demo puede ser mala friccion. Pedir elegir un caso de uso para personalizar plantillas puede ser buena friccion.",
        pitfalls: [
          "Quitar todo sin pensar en calidad del usuario.",
          "Defender formularios largos con argumentos vagos.",
          "No probar versiones por segmento."
        ],
        checklist: [
          "Se explicar por que existe cada paso.",
          "Tengo una hipotesis para cada friccion que quiero mover.",
          "Conozco el tradeoff entre conversion y calidad."
        ],
        reflection: [
          "Que friccion de tu producto podria ser defendible.",
          "Que friccion existe solo por herencia historica."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m2-q1",
          prompt: "Que necesitas primero para diagnosticar un funnel.",
          options: [
            "Una opinion fuerte del equipo de diseno.",
            "Un mapa de pasos con eventos instrumentados.",
            "Un benchmark externo.",
            "Un rediseno visual."
          ],
          correct: 1,
          explanation:
            "Sin definicion de pasos y eventos, no existe diagnostico serio de funnel.",
          why: [
            "La opinion no reemplaza datos.",
            "",
            "Puede ayudar despues, no antes.",
            "Redisenar sin medir es apostar a ciegas."
          ]
        },
        {
          id: "m2-q2",
          prompt: "Cual es un ejemplo de bad friction.",
          options: [
            "Elegir el caso de uso para personalizar el producto.",
            "Pedir nombre de empresa, telefono y presupuesto antes de mostrar valor.",
            "Pedir aceptar terminos legales.",
            "Bloquear acciones peligrosas con confirmacion."
          ],
          correct: 1,
          explanation:
            "Pedir demasiada informacion antes de valor suele ser carga innecesaria.",
          why: [
            "Eso puede personalizar y ser util.",
            "",
            "Puede ser obligatorio legalmente.",
            "Eso protege contra errores costosos."
          ]
        },
        {
          id: "m2-q3",
          prompt: "Que metrica te ayuda a encontrar un cuello de botella.",
          options: [
            "MAU total.",
            "Conversion entre pasos del funnel.",
            "Revenue anual.",
            "Numero de tickets de soporte del mes."
          ],
          correct: 1,
          explanation:
            "El cuello de botella aparece al mirar paso a paso, no al mirar metricas agregadas lejanas.",
          why: [
            "Demasiado agregada.",
            "",
            "No te dice donde se rompe el flujo.",
            "Puede dar pistas, pero no define el funnel."
          ]
        },
        {
          id: "m2-q4",
          prompt: "La mejor forma de decidir si una friccion es buena o mala es:",
          options: [
            "Preguntar solo al stakeholder mas senior.",
            "Comparar costo cognitivo contra senal de valor y medir el tradeoff.",
            "Eliminar cualquier paso opcional.",
            "Copiar el flujo de un competidor."
          ],
          correct: 1,
          explanation:
            "La calidad de la friccion se evalua por su efecto neto en valor y negocio.",
          why: [
            "La jerarquia no garantiza criterio.",
            "",
            "Algunas preguntas opcionales agregan senal util.",
            "Los contextos cambian."
          ]
        },
        {
          id: "m2-q5",
          prompt: "Si el promedio del funnel se ve sano pero un segmento enterprise cae mucho, que haces.",
          options: [
            "Nada, porque el promedio se ve bien.",
            "Segmentas y atacas el paso roto para enterprise.",
            "Quitas pasos para todos.",
            "Cambias la metrica primaria."
          ],
          correct: 1,
          explanation:
            "El promedio puede esconder un problema grave en el segmento que mas importa.",
          why: [
            "Seria una falsa conclusion.",
            "",
            "Podrias danar otros segmentos.",
            "No hace falta mover la metrica para ver el problema."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m2-sa1",
          prompt: "Describe un funnel de 4 pasos para tu producto y marca donde sospechas el drop-off principal.",
          goodAnswer: [
            "Debe listar pasos concretos.",
            "Debe elegir un punto de caida probable.",
            "Debe explicar por que sospecha ese paso."
          ]
        },
        {
          id: "m2-sa2",
          prompt: "Menciona una friccion de tu producto y argumenta si es buena o mala.",
          goodAnswer: [
            "Debe describir el paso real.",
            "Debe hablar de costo cognitivo o calidad.",
            "Debe proponer como lo validaria."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "Un formulario largo baja conversion, pero ventas dice que filtra leads de mejor calidad. Como evaluarias ese tradeoff.",
        context:
          "Tu tarea es decidir si quitar campos, reordenarlos o mantenerlos.",
        goodAnswer: [
          "Definir calidad de lead con una metrica clara.",
          "Medir conversion y calidad por cohorte o test.",
          "Separar campos necesarios de nice to have."
        ]
      }
    },
    project: {
      title: "Project: Audit de signup flow",
      brief:
        "Haz una auditoria de un flujo real o simulado, identifica el paso con mayor costo y propone dos hipotesis priorizadas.",
      deliverables: [
        "Mapa del funnel con conversion por paso.",
        "Hipotesis sobre el cuello de botella.",
        "Lista de fricciones buenas y malas.",
        "Recomendacion priorizada."
      ],
      rubric: [
        "El cuello de botella esta respaldado por datos.",
        "Las fricciones estan justificadas, no etiquetadas por gusto.",
        "La recomendacion evita arreglar todo al mismo tiempo."
      ]
    },
    application: {
      forB2B:
        "En una webapp interna puedes usarlo para revisar invitacion, configuracion inicial, conexion de sistemas y primer workflow. Sueles encontrar mas friccion en setup tecnico que en UI.",
      dashboards: [
        "Conversion por paso y por rol.",
        "Tiempo entre pasos.",
        "Errores de integracion y abandonos."
      ],
      decisions: [
        "Mover pasos de configuracion despues del primer valor.",
        "Personalizar flujo por segmento.",
        "Eliminar campos no esenciales."
      ],
      levers: [
        "Plantillas preconfiguradas.",
        "Auto-completado.",
        "Asistentes de setup."
      ]
    }
  },
  {
    id: "m3",
    order: 3,
    title: "Activacion de Verdad",
    time: "95 min",
    source: ["Course 3: Defining the Activation Funnel"],
    summary:
      "Define setup moment, aha moment y habit moment con evidencia. El objetivo es encontrar el primer valor real, no el primer clic.",
    outcomes: [
      "Diferenciar setup, aha y habit.",
      "Elegir una definicion de activacion que prediga uso futuro.",
      "Medir time to value y overlap entre eventos."
    ],
    lessons: [
      {
        id: "m3-l1",
        title: "Setup, aha y habit moment",
        concept: "Activacion es el punto donde el usuario ya probo valor de forma tangible.",
        explanation:
          "Setup moment es el minimo trabajo para poder probar el producto. Aha moment es el primer evento o combinacion de eventos que mas se asocia con entender valor. Habit moment es la repeticion del comportamiento valioso.",
        framework: [
          "Que trabajo intenta resolver el usuario.",
          "Que setup minimo necesita.",
          "Que evento demuestra valor.",
          "Que comportamiento repetido convierte ese valor en habito."
        ],
        example:
          "En una herramienta de CS, login no es activacion. Crear el primer success plan y usarlo en una cuenta real se parece mas al primer valor.",
        pitfalls: [
          "Llamar activacion al registro.",
          "Elegir una definicion demasiado tardia.",
          "Usar la misma activacion para todos los segmentos."
        ],
        checklist: [
          "Puedo nombrar el primer valor real.",
          "Mido tiempo desde registro a activacion.",
          "Se cual accion candidata mejor predice retencion."
        ],
        reflection: [
          "Que evento de tu producto parece importante pero no implica valor.",
          "En que segmento podria cambiar tu aha moment."
        ]
      },
      {
        id: "m3-l2",
        title: "Activation funnel y overlap analysis",
        concept: "No basta con un evento atractivo; debes comparar que hacen los retenidos versus los no retenidos.",
        explanation:
          "El overlap analysis compara que combinaciones de acciones tempranas aparecen con mayor frecuencia en usuarios que luego se retienen. Eso ayuda a elegir una definicion de activacion menos intuitiva y mas predictiva.",
        framework: [
          "Toma 3 a 5 eventos candidatos.",
          "Mide ocurrencia temprana por cohorte.",
          "Compara usuarios retenidos contra no retenidos.",
          "Elige la combinacion con mejor senal y viabilidad."
        ],
        example:
          "Si quienes conectan CRM y crean su primer dashboard se retienen mucho mas, esa combinacion pesa mas que simplemente completar perfil.",
        pitfalls: [
          "Elegir el evento mas popular en lugar del mas predictivo.",
          "No usar segmentos.",
          "No revisar tiempo a valor."
        ],
        checklist: [
          "Tengo eventos candidatos definidos.",
          "Mido overlap por segmento.",
          "No estoy confundiendo actividad con valor."
        ],
        reflection: [
          "Que dos eventos podrias comparar esta semana.",
          "Que haria inutil tu activacion actual."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m3-q1",
          prompt: "Que describe mejor activacion.",
          options: [
            "El registro exitoso.",
            "El primer momento de valor probado.",
            "La primera visita al sitio.",
            "El primer correo abierto."
          ],
          correct: 1,
          explanation:
            "Activacion debe acercarse al primer valor real, no solo a la exposicion o al trafico.",
          why: [
            "Eso suele ser solo un paso administrativo.",
            "",
            "No implica uso ni valor.",
            "Eso es una interaccion de canal."
          ]
        },
        {
          id: "m3-q2",
          prompt: "El setup moment es:",
          options: [
            "El habito de uso repetido.",
            "El trabajo minimo para poder probar valor.",
            "La compra de plan anual.",
            "La retencion semana 4."
          ],
          correct: 1,
          explanation:
            "Setup prepara el entorno para probar valor. Todavia no garantiza que el valor haya ocurrido.",
          why: [
            "Eso se parece mas a habit moment.",
            "",
            "Eso pertenece a monetizacion.",
            "Eso es un resultado posterior."
          ]
        },
        {
          id: "m3-q3",
          prompt: "Para elegir un aha moment conviene:",
          options: [
            "Escoger el evento con mas volumen.",
            "Escoger el evento mas facil de medir.",
            "Comparar eventos tempranos contra retencion posterior.",
            "Preguntar al equipo de marketing."
          ],
          correct: 2,
          explanation:
            "El mejor candidato es el que mejor predice valor y retencion, no el mas popular.",
          why: [
            "Popular no significa predictivo.",
            "Facil de medir no es suficiente.",
            "",
            "La opinion ayuda, pero no define."
          ]
        },
        {
          id: "m3-q4",
          prompt: "Que error es frecuente al definir activacion.",
          options: [
            "Incluir un segmento.",
            "Medir time to value.",
            "Confundir onboarding con activacion.",
            "Comparar overlap."
          ],
          correct: 2,
          explanation:
            "Onboarding es la experiencia; activacion es el resultado en comportamiento y valor.",
          why: [
            "Segmentar suele mejorar la definicion.",
            "Eso es buena practica.",
            "",
            "Eso ayuda a validar."
          ]
        },
        {
          id: "m3-q5",
          prompt: "Que indica mejor un habit moment.",
          options: [
            "Un login unico.",
            "Repetir el comportamiento de valor con cierta cadencia.",
            "Completar datos del perfil.",
            "Hacer clic en ayuda."
          ],
          correct: 1,
          explanation:
            "Habito implica repeticion valiosa, no una accion suelta.",
          why: [
            "Una accion unica no crea habito.",
            "",
            "Eso es setup administrativo.",
            "No demuestra uso core."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m3-sa1",
          prompt: "Escribe el setup moment, aha moment y habit moment de tu producto.",
          goodAnswer: [
            "Debe haber progresion entre los tres.",
            "El aha moment debe reflejar valor real.",
            "El habit moment debe hablar de repeticion."
          ]
        },
        {
          id: "m3-sa2",
          prompt: "Que eventos candidatos compararias para validar tu definicion de activacion.",
          goodAnswer: [
            "Debe listar eventos observables.",
            "Debe explicar por que podrian predecir retencion.",
            "Debe mencionar segmentacion si aplica."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "Tu equipo define activacion como 'usuario con perfil completo', pero retencion sigue plana. Que harias.",
        context:
          "Hay dudas sobre si el perfil completo realmente conecta con el valor principal del producto.",
        goodAnswer: [
          "Revisar si la definicion predice retencion.",
          "Buscar eventos mas cercanos al workflow core.",
          "Proponer una nueva definicion y validarla con datos."
        ]
      }
    },
    project: {
      title: "Project: Definicion operativa de activacion",
      brief:
        "Entrega una definicion de activacion por segmento, con evento o combinacion de eventos, time to value y razon de negocio.",
      deliverables: [
        "Setup, aha y habit moment.",
        "Metrica de activacion.",
        "Eventos candidatos y razon de seleccion.",
        "Segmentos a comparar."
      ],
      rubric: [
        "La activacion esta cerca del valor real.",
        "La definicion no se limita a actividad superficial.",
        "Existe una hipotesis clara sobre retencion futura."
      ]
    },
    application: {
      forB2B:
        "En B2B interno suele servir definir activacion a nivel usuario y a nivel cuenta. Un usuario puede estar activo, pero la cuenta no si el workflow clave no esta en uso compartido.",
      dashboards: [
        "Time to first value.",
        "Activacion por rol y por cuenta.",
        "Overlap entre eventos tempranos y retencion."
      ],
      decisions: [
        "Cambiar onboarding para acelerar primer valor.",
        "Crear caminos distintos por rol.",
        "Eliminar pasos que no predicen valor."
      ],
      levers: [
        "Plantillas por caso de uso.",
        "Datos demo.",
        "Asistente de primeros pasos."
      ]
    }
  },
  {
    id: "m4",
    order: 4,
    title: "Engagement y Comportamiento de Uso",
    time: "95 min",
    source: ["Course 3: Conducting a Retention Cohort Analysis"],
    summary:
      "El objetivo es pasar de 'usuarios activos' a entender profundidad de uso: frecuencia, intensidad, adopcion de features y estados de engagement.",
    outcomes: [
      "Definir engagement de forma util.",
      "Construir estados de uso.",
      "Leer feature adoption con criterio."
    ],
    lessons: [
      {
        id: "m4-l1",
        title: "Frecuencia, intensidad y use cases",
        concept: "Retencion es binaria; engagement te dice la profundidad del uso mientras el usuario sigue vivo.",
        explanation:
          "No basta con saber si alguien entro. Debes ver con que frecuencia usa el producto, cuanta intensidad tiene y en que use case principal esta invirtiendo tiempo o esfuerzo.",
        framework: [
          "Define el use case principal.",
          "Mide frecuencia del comportamiento core.",
          "Mide intensidad por usuario activo.",
          "Compara por segmento o rol."
        ],
        example:
          "En una app de CS, entrar una vez no dice mucho. Revisar cartera, actualizar riesgos y cerrar tareas en la misma semana muestra un engagement mas profundo.",
        pitfalls: [
          "Contar logins como engagement.",
          "No distinguir uso superficial de uso productivo.",
          "No separar use cases."
        ],
        checklist: [
          "Defini el comportamiento core.",
          "Tengo una metrica de frecuencia y otra de intensidad.",
          "Mi definicion no depende de vanity activity."
        ],
        reflection: [
          "Que comportamiento de tu producto aparenta uso pero no entrega valor.",
          "Que use case genera mas engagement sostenible."
        ]
      },
      {
        id: "m4-l2",
        title: "Feature adoption y estados de engagement",
        concept: "La adopcion de features importa cuando esas features mueven el use case, no solo cuando suben el conteo de clics.",
        explanation:
          "Los estados de engagement convierten datos continuos en categorias accionables: power, healthy, at risk, dormant. Son utiles para priorizar nudges, soporte y experimentos.",
        framework: [
          "Elige features que guian el use case.",
          "Define thresholds observables.",
          "Crea estados accionables, no decorativos.",
          "Usa esos estados para decidir intervenciones."
        ],
        example:
          "Si un CSM abre cuentas pero nunca actualiza riesgos ni tareas, esta activo pero no esta sano. Ese estado merece intervencion distinta a un power user.",
        pitfalls: [
          "Medir todas las features igual.",
          "Crear estados sin accion asociada.",
          "Ignorar la calidad del use case."
        ],
        checklist: [
          "Mis estados son pocos y utiles.",
          "Cada estado tiene una accion posible.",
          "La feature elegida si conecta con el caso de uso."
        ],
        reflection: [
          "Que estado de uso te serviria crear hoy.",
          "Que feature estas celebrando sin saber si importa."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m4-q1",
          prompt: "Que diferencia mejor engagement de retencion.",
          options: [
            "Retencion mide profundidad y engagement solo presencia.",
            "Retencion suele ser binaria y engagement describe profundidad de actividad.",
            "Son lo mismo.",
            "Engagement solo aplica a redes sociales."
          ],
          correct: 1,
          explanation:
            "Retencion responde si sigue ahi; engagement te dice como esta usando el producto.",
          why: [
            "Esta invertido.",
            "",
            "No son equivalentes.",
            "Aplica a casi cualquier producto."
          ]
        },
        {
          id: "m4-q2",
          prompt: "Que metrica refleja mejor intensidad.",
          options: [
            "Numero total de usuarios registrados.",
            "Acciones core por usuario activo.",
            "Visitas totales del sitio.",
            "Numero de emails enviados por marketing."
          ],
          correct: 1,
          explanation:
            "La intensidad captura cuanta actividad valiosa ejecuta cada usuario activo.",
          why: [
            "No dice nada de uso.",
            "",
            "Puede mezclar trafico sin valor.",
            "Es una metrica de canal."
          ]
        },
        {
          id: "m4-q3",
          prompt: "Cuando una feature adoption metric es util.",
          options: [
            "Cuando la feature mueve el use case principal.",
            "Cuando es la feature mas nueva.",
            "Cuando marketing la menciona mucho.",
            "Cuando genera mas clics aunque no haya valor."
          ],
          correct: 0,
          explanation:
            "La adopcion importa cuando la feature cambia el comportamiento y el valor.",
          why: [
            "",
            "Novedad no es impacto.",
            "Popularidad no basta.",
            "Los clics solos no justifican valor."
          ]
        },
        {
          id: "m4-q4",
          prompt: "Un estado de engagement sano debe:",
          options: [
            "Ser imposible de medir para evitar gaming.",
            "Tener una accion asociada.",
            "Cambiar cada semana.",
            "Ser distinto para cada persona."
          ],
          correct: 1,
          explanation:
            "Si un estado no cambia una decision, no sirve.",
          why: [
            "Eso lo vuelve inutil.",
            "",
            "Demasiado ruido.",
            "La taxonomia debe ser operable."
          ]
        },
        {
          id: "m4-q5",
          prompt: "Que error es comun al medir engagement.",
          options: [
            "Elegir un use case principal.",
            "Usar logins como proxy universal.",
            "Separar frecuencia de intensidad.",
            "Segmentar por rol."
          ],
          correct: 1,
          explanation:
            "Login rara vez representa el valor real del producto.",
          why: [
            "Eso es buena practica.",
            "",
            "Eso ayuda.",
            "Eso mejora la lectura."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m4-sa1",
          prompt: "Define una metrica de frecuencia y una de intensidad para tu producto.",
          goodAnswer: [
            "Ambas deben conectar con el comportamiento core.",
            "No deben depender solo de apertura o login.",
            "Idealmente deben poder segmentarse."
          ]
        },
        {
          id: "m4-sa2",
          prompt: "Propone 3 estados de engagement y que accion tomarias en cada uno.",
          goodAnswer: [
            "Los estados deben ser accionables.",
            "Las reglas deben ser observables.",
            "Cada estado debe conectar con una intervencion."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "Tus MAU suben, pero el uso del workflow principal cae. Como interpretas esa senal.",
        context:
          "Hay mas usuarios entrando, pero menos uso profundo del comportamiento core.",
        goodAnswer: [
          "Distinguir actividad de engagement real.",
          "Revisar adopcion del workflow core por segmento.",
          "Evitar celebrar MAU sin calidad de uso."
        ]
      }
    },
    project: {
      title: "Project: Scorecard de engagement",
      brief:
        "Disena un scorecard con una metrica de frecuencia, una de intensidad y tres estados de engagement accionables.",
      deliverables: [
        "Definicion del use case principal.",
        "Metrica de frecuencia.",
        "Metrica de intensidad.",
        "Estados y accion recomendada por estado."
      ],
      rubric: [
        "Las metricas estan cerca del valor.",
        "Los estados cambian decisiones.",
        "No se apoya en logins o vistas superficiales."
      ]
    },
    application: {
      forB2B:
        "Para una webapp interna, engagement sano suele mezclar consistencia semanal con uso profundo del workflow. No basta con sesiones; importa si el trabajo sale mejor y mas rapido.",
      dashboards: [
        "Acciones core por usuario activo.",
        "Adopcion de features que empujan el use case.",
        "Distribucion por estado de engagement."
      ],
      decisions: [
        "Activar nudges por estado de riesgo.",
        "Redefinir que cuenta como uso sano.",
        "Priorizar features con impacto en intensidad."
      ],
      levers: [
        "Recordatorios contextuales.",
        "Playbooks por rol.",
        "Recomendaciones de siguiente mejor accion."
      ]
    }
  },
  {
    id: "m5",
    order: 5,
    title: "Retencion y Cohorts",
    time: "100 min",
    source: ["Course 3: Conducting a Retention Cohort Analysis"],
    summary:
      "Aprendes a leer cohortes, curvas de retencion y segmentos para distinguir mejora real de ruido temporal.",
    outcomes: [
      "Construir cohortes por fecha de inicio.",
      "Leer una curva de retencion.",
      "Detectar segmentos con mejor o peor supervivencia."
    ],
    lessons: [
      {
        id: "m5-l1",
        title: "Cohortes y curvas de retencion",
        concept: "Las cohortes responden como retienen usuarios que empezaron juntos. Sin cohortes, el promedio mezcla todo.",
        explanation:
          "Una cohorte puede ser semanal o mensual segun tu frecuencia de uso. La curva te muestra si el producto cae rapido, se estabiliza o sigue erosionandose sin piso.",
        framework: [
          "Define cohorte por fecha de inicio relevante.",
          "Elige ventana acorde al uso del producto.",
          "Lee caida inicial, pendiente media y piso.",
          "Compara cohortes para ver si mejoras se sostienen."
        ],
        example:
          "Si cada nueva cohorte cae fuerte en semana 1, el problema esta cerca de activacion. Si el piso nunca aparece, el valor recurrente es debil.",
        pitfalls: [
          "Usar ventanas incorrectas.",
          "Comparar cohortes con seasonality sin cuidado.",
          "Creer que una cohorte mejor ya prueba una mejora estructural."
        ],
        checklist: [
          "Mi cohorte usa una fecha de inicio consistente.",
          "Mi ventana temporal refleja el ritmo de uso.",
          "Puedo describir pendiente y piso."
        ],
        reflection: [
          "Tu producto necesita cohortes semanales o mensuales.",
          "Que significaria un piso sano para tu caso."
        ]
      },
      {
        id: "m5-l2",
        title: "Segmentacion de cohortes y mejora de la curva",
        concept: "La curva promedio rara vez te dice donde esta la palanca de mejora.",
        explanation:
          "Segmentar cohortes por canal, rol, integracion, use case o tamano de cuenta permite descubrir si una mejora viene de un segmento particular o si un problema estructural esta escondido.",
        framework: [
          "Elige un corte de segmentacion con hipotesis.",
          "Compara curvas del mismo periodo.",
          "Busca donde divergen y cuando divergen.",
          "Convierte el hallazgo en hipotesis de producto."
        ],
        example:
          "Si las cuentas con plantilla mantienen mejor el piso que las cuentas sin plantilla, tienes una pista accionable sobre onboarding y uso guiado.",
        pitfalls: [
          "Segmentar sin pregunta concreta.",
          "Ver diferencias minimas y sobreinterpretarlas.",
          "No conectar el hallazgo con una accion."
        ],
        checklist: [
          "Tengo una hipotesis antes de segmentar.",
          "Se en que semana se abre la brecha.",
          "La segmentacion desemboca en una accion."
        ],
        reflection: [
          "Que segmento compararias primero y por que.",
          "Que tipo de divergencia te haria cambiar de roadmap."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m5-q1",
          prompt: "Para que sirve una cohorte.",
          options: [
            "Para sumar todos los usuarios actuales.",
            "Para ver como retienen usuarios que empezaron juntos.",
            "Para medir NPS.",
            "Para reemplazar el funnel."
          ],
          correct: 1,
          explanation:
            "La cohorte controla por momento de inicio y permite comparar supervivencia de grupos similares.",
          why: [
            "Eso es agregacion, no cohorte.",
            "",
            "No tiene esa funcion.",
            "Complementa, no reemplaza."
          ]
        },
        {
          id: "m5-q2",
          prompt: "Si todas las cohortes caen fuerte en la primera semana, eso suele sugerir:",
          options: [
            "Un problema temprano de activacion o valor inicial.",
            "Un problema exclusivo de pricing.",
            "Que el dashboard esta mal.",
            "Que hay demasiado referral."
          ],
          correct: 0,
          explanation:
            "Una caida inicial sistematica suele apuntar a que los usuarios no encuentran valor rapido.",
          why: [
            "",
            "Puede influir, pero no es la conclusion principal.",
            "Podria pasar, pero no es la lectura natural.",
            "No guarda relacion directa."
          ]
        },
        {
          id: "m5-q3",
          prompt: "El piso de una curva de retencion representa:",
          options: [
            "El maximo valor posible.",
            "El nivel estable de usuarios que permanecen.",
            "La adquisicion del mes.",
            "La conversion del landing page."
          ],
          correct: 1,
          explanation:
            "El piso te muestra si existe una base que sigue encontrando valor recurrente.",
          why: [
            "No describe el piso.",
            "",
            "No es una metrica de retencion.",
            "Eso es activacion."
          ]
        },
        {
          id: "m5-q4",
          prompt: "Cual es una buena razon para segmentar cohortes.",
          options: [
            "Porque siempre se ve mejor una grafica mas compleja.",
            "Porque tienes una hipotesis sobre diferencias por rol o cuenta.",
            "Porque marketing lo pidio.",
            "Porque no sabes que analizar."
          ],
          correct: 1,
          explanation:
            "La segmentacion sirve cuando responde una pregunta y desemboca en una decision.",
          why: [
            "Complejidad no es claridad.",
            "",
            "Eso no alcanza como razon.",
            "Segmentar sin hipotesis crea ruido."
          ]
        },
        {
          id: "m5-q5",
          prompt: "Que error es frecuente al leer cohortes.",
          options: [
            "Buscar donde divergen.",
            "Comparar cohortes sin considerar el mismo periodo o contexto.",
            "Mirar la primera semana.",
            "Segmentar por tipo de cuenta."
          ],
          correct: 1,
          explanation:
            "Las cohortes deben compararse de forma consistente para evitar conclusiones falsas.",
          why: [
            "Eso es util.",
            "",
            "Eso puede ser clave.",
            "Eso suele ayudar."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m5-sa1",
          prompt: "Describe como leerias una curva de retencion de tu producto.",
          goodAnswer: [
            "Debe mencionar caida inicial, pendiente y piso.",
            "Debe usar una ventana de tiempo adecuada.",
            "Debe conectar lectura con accion."
          ]
        },
        {
          id: "m5-sa2",
          prompt: "Que segmento compararias primero en cohortes y que esperas encontrar.",
          goodAnswer: [
            "Debe existir una hipotesis previa.",
            "Debe explicar el corte de segmentacion.",
            "Debe relacionarse con una accion."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "Una nueva cohorte se ve mucho mejor que las anteriores. Que haria falta antes de declarar victoria.",
        context:
          "Acabas de lanzar cambios en onboarding, pero la cohorte todavia es joven.",
        goodAnswer: [
          "Esperar suficiente madurez temporal.",
          "Comparar con segmentos y seasonality.",
          "Ver si la mejora se sostiene en la pendiente y el piso."
        ]
      }
    },
    project: {
      title: "Project: Memo de cohort analysis",
      brief:
        "Redacta un memo corto con lectura de una curva de retencion, una segmentacion prioritaria y una recomendacion accionable.",
      deliverables: [
        "Lectura de la curva.",
        "Un segmento comparativo.",
        "Hipotesis explicativa.",
        "Siguiente accion recomendada."
      ],
      rubric: [
        "La lectura va mas alla del promedio.",
        "La segmentacion responde una pregunta real.",
        "La recomendacion se conecta con producto o experiencia."
      ]
    },
    application: {
      forB2B:
        "Las cohortes en B2B interno suelen mejorar mucho cuando se segmenta por nivel de adopcion del workflow, no solo por fecha de alta. Eso ayuda a ver retencion real de cuentas funcionales.",
      dashboards: [
        "Retencion por cohorte.",
        "Curvas por rol y por integracion.",
        "Piso de retencion por plantilla o use case."
      ],
      decisions: [
        "Doblar inversion en segmentos con mejor piso.",
        "Corregir activacion si la caida inicial es fuerte.",
        "Crear intervenciones por semana de riesgo."
      ],
      levers: [
        "Onboarding por rol.",
        "Playbooks de semana 1.",
        "Nudges de recurrencia."
      ]
    }
  },
  {
    id: "m6",
    order: 6,
    title: "Churn, Lifecycle y Salud del Negocio",
    time: "95 min",
    source: ["Course 3: Analyzing Impacts of Churn Rate across the Business"],
    summary:
      "Churn no es solo una tasa; es un problema de lifecycle, valor y salud economica. Aqui conectas abandono con LTV y etapas de riesgo.",
    outcomes: [
      "Calcular churn con criterio.",
      "Modelar lifecycle states.",
      "Priorizar early, mid o late churn."
    ],
    lessons: [
      {
        id: "m6-l1",
        title: "Lifecycle states y churn rate",
        concept: "No todos los usuarios 'inactivos' son iguales. El lifecycle separa activos, en riesgo, dormidos, resucitados y churned.",
        explanation:
          "El churn rate describe perdida en una ventana. Los lifecycle states te ayudan a ver movimiento entre estados antes de que el churn se materialice. Esa lectura es mas accionable que un solo porcentaje mensual.",
        framework: [
          "Define estados con reglas observables.",
          "Mide movimiento entre estados.",
          "Calcula churn segun tu base correcta.",
          "Relaciona churn con cohortes y activacion."
        ],
        example:
          "Si muchos usuarios pasan de healthy a at risk justo despues de semana 2, tienes una zona clara para intervenir antes del churn formal.",
        pitfalls: [
          "Usar una definicion confusa de churn.",
          "No distinguir usuario de cuenta.",
          "No mirar transiciones entre estados."
        ],
        checklist: [
          "Se a quien llamo churned.",
          "Tengo estados previos al abandono.",
          "Mido transiciones y no solo una foto mensual."
        ],
        reflection: [
          "Que estado previo a churn podrias detectar mejor.",
          "Tu churn debe medirse por usuario, cuenta o logo."
        ]
      },
      {
        id: "m6-l2",
        title: "Early, mid y late churn; impacto en LTV",
        concept: "No todo churn pesa igual. Perder usuarios antes de valor destruye economia y aprendizaje mucho mas rapido.",
        explanation:
          "Early churn suele apuntar a activacion o setup. Mid churn sugiere falta de habito o uso recurrente. Late churn puede deberse a competencia, precio o valor decreciente. El impacto economico se ve en LTV y en eficiencia de adquisicion.",
        framework: [
          "Ubica cuando ocurre el churn.",
          "Formula la causa mas plausible por etapa.",
          "Mide impacto en LTV y payback.",
          "Disena intervenciones especificas por etapa."
        ],
        example:
          "Si una cuenta abandona antes de la tercera semana, probablemente tu problema no sea pricing sino valor inicial o adopcion del workflow.",
        pitfalls: [
          "Tratar todo churn igual.",
          "Atacar precio cuando el problema es activacion.",
          "No cuantificar impacto economico."
        ],
        checklist: [
          "Puedo separar churn por etapa.",
          "Tengo hipotesis distintas para cada etapa.",
          "Relaciono churn con LTV y eficiencia."
        ],
        reflection: [
          "Que tipo de churn dana mas tu contexto.",
          "Que accion preventiva cambiaria el early churn."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m6-q1",
          prompt: "Por que sirven los lifecycle states.",
          options: [
            "Porque reemplazan la retencion.",
            "Porque muestran estados intermedios antes del churn.",
            "Porque eliminan la necesidad de cohortes.",
            "Porque solo aplican a suscripciones."
          ],
          correct: 1,
          explanation:
            "Los lifecycle states ayudan a intervenir antes del abandono formal.",
          why: [
            "No reemplazan retencion.",
            "",
            "Complementan cohortes.",
            "Pueden aplicarse a muchos productos."
          ]
        },
        {
          id: "m6-q2",
          prompt: "El early churn suele apuntar primero a:",
          options: [
            "Activacion y valor inicial.",
            "Cambios macroeconomicos.",
            "Optimizar descuentos anuales.",
            "Referral loops."
          ],
          correct: 0,
          explanation:
            "Cuando el abandono ocurre muy pronto, la primera sospecha debe estar cerca del primer valor.",
          why: [
            "",
            "Puede influir pero no es la primera lectura.",
            "Eso es un salto diagnostico.",
            "No es la explicacion natural."
          ]
        },
        {
          id: "m6-q3",
          prompt: "Por que no todo churn pesa igual.",
          options: [
            "Porque algunos logos importan mas politicamente.",
            "Porque el momento del abandono cambia su causa e impacto economico.",
            "Porque todo churn es identico.",
            "Porque solo importa el churn de pago."
          ],
          correct: 1,
          explanation:
            "La etapa del abandono cambia tanto la hipotesis causal como el impacto en LTV y aprendizaje.",
          why: [
            "Eso no es un criterio productivo.",
            "",
            "Es falso.",
            "Tambien importa en free si afecta loops o activacion."
          ]
        },
        {
          id: "m6-q4",
          prompt: "Que error es comun al hablar de churn.",
          options: [
            "Definir la base y ventana.",
            "Distinguir usuario de cuenta.",
            "Usar una definicion vaga de quien abandono.",
            "Relacionar churn con LTV."
          ],
          correct: 2,
          explanation:
            "Sin definicion exacta, churn se vuelve una palabra sin valor analitico.",
          why: [
            "Eso ayuda.",
            "Eso tambien ayuda.",
            "",
            "Eso mejora la lectura del negocio."
          ]
        },
        {
          id: "m6-q5",
          prompt: "Si ves muchas cuentas healthy pasar a at risk despues del segundo uso, lo mejor es:",
          options: [
            "Esperar a que churneen para confirmar.",
            "Disenar una intervencion en ese punto del lifecycle.",
            "Cambiar toda la politica de precios.",
            "Ignorar el patron hasta tener un ano de datos."
          ],
          correct: 1,
          explanation:
            "El valor de lifecycle es actuar en transiciones, no solo registrar perdidas.",
          why: [
            "Llegarias tarde.",
            "",
            "No es la primera accion obvia.",
            "Necesitas suficiente evidencia, no un ano por sistema."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m6-sa1",
          prompt: "Define churn para tu producto y explica por que esa definicion tiene sentido.",
          goodAnswer: [
            "Debe definir base, ventana y unidad.",
            "Debe distinguir usuario o cuenta.",
            "Debe evitar ambiguedad."
          ]
        },
        {
          id: "m6-sa2",
          prompt: "Separa una hipotesis para early churn y otra para late churn.",
          goodAnswer: [
            "Cada hipotesis debe apuntar a una causa diferente.",
            "Debe conectar etapa y comportamiento.",
            "Idealmente debe sugerir una accion."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "La direccion quiere bajar churn general, pero tus datos muestran que el mayor problema ocurre antes del primer uso repetido. Como replanteas la prioridad.",
        context:
          "Puedes actuar en onboarding, engagement o retencion tardia, pero no en todo a la vez.",
        goodAnswer: [
          "Separar churn por etapa.",
          "Priorizar early churn si destruye valor y aprendizaje.",
          "Conectar la accion con LTV y payback."
        ]
      }
    },
    project: {
      title: "Project: Plan de reduccion de churn",
      brief:
        "Arma un plan por etapas de churn con lifecycle states, hipotesis y acciones preventivas.",
      deliverables: [
        "Definicion de churn.",
        "Lifecycle states.",
        "Hipotesis por etapa de churn.",
        "Accion recomendada y efecto esperado."
      ],
      rubric: [
        "Las etapas de churn estan separadas con criterio.",
        "La accion aparece antes del abandono formal.",
        "El plan conecta con salud economica."
      ]
    },
    application: {
      forB2B:
        "En B2B interno conviene mirar churn de cuenta y tambien de champions. Puedes perder valor aunque la cuenta siga viva si el sponsor deja de usar el workflow.",
      dashboards: [
        "Churn por etapa.",
        "Movimiento entre lifecycle states.",
        "LTV aproximado y tiempo de payback."
      ],
      decisions: [
        "Intervenir antes del estado at risk.",
        "Atacar activacion si el churn es temprano.",
        "Priorizar retencion tardia solo si el valor inicial ya esta resuelto."
      ],
      levers: [
        "Alertas de riesgo.",
        "Playbooks de rescate.",
        "Success reviews automatizados."
      ]
    }
  },
  {
    id: "m7",
    order: 7,
    title: "Experimentacion y Priorizacion",
    time: "110 min",
    source: [
      "Course 3: Sign-up Flow Optimization",
      "Course 2: Validating a Growth Loop"
    ],
    summary:
      "Aqui conviertes analisis en decisiones. Definiras hipotesis, metricas de test, guardrails, setup, audiencia, riesgos y priorizacion con ICE.",
    outcomes: [
      "Escribir hipotesis testeables.",
      "Disenar un experimento con metrica primaria y guardrails.",
      "Priorizar iniciativas con criterio."
    ],
    lessons: [
      {
        id: "m7-l1",
        title: "Hipotesis, supuestos y metricas de test",
        concept: "Una buena hipotesis conecta una accion con una metrica y una razon explicita.",
        explanation:
          "Las hipotesis nacen de un hallazgo, no de una ocurrencia. Deben nombrar el cambio, el segmento, la metrica que deberia moverse y el mecanismo causal. Los guardrails evitan optimizar una metrica destruyendo otra.",
        framework: [
          "Hallazgo observado.",
          "Cambio propuesto.",
          "Metrica principal.",
          "Guardrails y supuestos clave."
        ],
        example:
          "Si reducimos el setup tecnico para cuentas SMB, esperamos subir activacion a 7 dias porque menos usuarios abandonaran antes de probar valor. Guardrail: calidad de cuenta y soporte por activacion.",
        pitfalls: [
          "Hipotesis vagas.",
          "No declarar supuestos.",
          "No usar guardrails."
        ],
        checklist: [
          "Mi hipotesis cabe en una frase.",
          "La metrica de test responde la pregunta real.",
          "Tengo al menos un guardrail."
        ],
        reflection: [
          "Que supuesto grande ocultas en tu experimento actual.",
          "Que guardrail te haria detener un test."
        ]
      },
      {
        id: "m7-l2",
        title: "Diseno experimental e ICE",
        concept: "No toda buena idea merece prioridad alta. Debes combinar impacto esperado, confianza y facilidad.",
        explanation:
          "El setup del test importa tanto como la idea. Debes decidir audiencia, ventana, version control y riesgos. ICE no es perfecto, pero ayuda a ordenar el backlog cuando no puedes probar todo.",
        framework: [
          "Define audiencia y setup.",
          "Nombra riesgos y mitigaciones.",
          "Elige criterio de exito y decision.",
          "Prioriza con ICE."
        ],
        example:
          "Dos ideas pueden tener impacto parecido, pero la que requiere menos coordinacion y tiene evidencia previa suele merecer prioridad antes.",
        pitfalls: [
          "Elegir audiencia incorrecta.",
          "Confundir aprendizaje con shipping.",
          "Usar ICE como matematica exacta."
        ],
        checklist: [
          "Se a quien expongo al test.",
          "Tengo criterio de exito y de parada.",
          "ICE refleja evidencia, no deseos."
        ],
        reflection: [
          "Que test estas dejando vivir sin criterio de cierre.",
          "Que iniciativa estas inflando por entusiasmo."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m7-q1",
          prompt: "Una buena hipotesis debe incluir:",
          options: [
            "Solo una idea atractiva.",
            "Cambio, metrica y razon causal.",
            "Una lista de features.",
            "Un benchmark de competidores."
          ],
          correct: 1,
          explanation:
            "La hipotesis conecta intervencion con resultado esperado y mecanismo.",
          why: [
            "Eso no es suficiente.",
            "",
            "Eso describe output.",
            "Puede inspirar, pero no la define."
          ]
        },
        {
          id: "m7-q2",
          prompt: "Los guardrails sirven para:",
          options: [
            "Ignorar metricas secundarias.",
            "Evitar danos colaterales al optimizar la metrica principal.",
            "Hacer mas dificil ganar un test.",
            "Sustituir la metrica primaria."
          ],
          correct: 1,
          explanation:
            "Sin guardrails puedes subir conversion bajando calidad o generando efectos secundarios.",
          why: [
            "Justo lo contrario.",
            "",
            "No es su objetivo.",
            "No reemplazan la metrica principal."
          ]
        },
        {
          id: "m7-q3",
          prompt: "Que error es comun al usar ICE.",
          options: [
            "Usarlo como ayuda de priorizacion.",
            "Tratarlo como verdad matematica exacta.",
            "Combinarlo con evidencia.",
            "Revisarlo cuando cambian datos."
          ],
          correct: 1,
          explanation:
            "ICE orienta, pero no elimina el juicio. Las puntuaciones son aproximadas.",
          why: [
            "Eso es correcto.",
            "",
            "Eso mejora su uso.",
            "Eso tambien mejora su uso."
          ]
        },
        {
          id: "m7-q4",
          prompt: "El setup experimental define:",
          options: [
            "Solo el copy del test.",
            "Audiencia, condiciones y control de experiencia.",
            "Solo la fecha de lanzamiento final.",
            "El presupuesto anual."
          ],
          correct: 1,
          explanation:
            "El setup controla quien ve que y bajo que condiciones se interpreta el aprendizaje.",
          why: [
            "Eso es demasiado estrecho.",
            "",
            "Lanzamiento final no es setup de test.",
            "No es su funcion principal."
          ]
        },
        {
          id: "m7-q5",
          prompt: "Que hace fuerte a una metrica de test.",
          options: [
            "Que sea facil de mover.",
            "Que responda la pregunta principal del experimento.",
            "Que tenga mas volumen que cualquiera.",
            "Que ya exista en un dashboard."
          ],
          correct: 1,
          explanation:
            "La metrica de test debe estar alineada con el aprendizaje o decision buscada.",
          why: [
            "Facil de mover puede ser superficial.",
            "",
            "Volumen no garantiza relevancia.",
            "Existencia no implica utilidad."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m7-sa1",
          prompt: "Escribe una hipotesis de experimento con metrica principal y un guardrail.",
          goodAnswer: [
            "Debe nombrar cambio, metrica y razon.",
            "Debe incluir al menos un guardrail.",
            "Debe acotar segmento o contexto."
          ]
        },
        {
          id: "m7-sa2",
          prompt: "Puntua dos ideas con ICE y explica por que una va primero.",
          goodAnswer: [
            "Debe usar impacto, confianza y facilidad.",
            "Debe justificar confianza con evidencia.",
            "Debe evitar usar ICE como dogma."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "Tienes tres ideas para subir activacion. Una promete mucho pero requiere gran esfuerzo y poca evidencia. Como decides.",
        context:
          "Tu equipo solo puede correr un test serio este sprint.",
        goodAnswer: [
          "Evaluar impacto, confianza y facilidad.",
          "Mirar dependencia de equipos y riesgo.",
          "Elegir la idea con mejor razon de aprendizaje por costo."
        ]
      }
    },
    project: {
      title: "Project: Experiment brief",
      brief:
        "Prepara un brief con problema, hipotesis, metrica principal, guardrails, audiencia, riesgos y criterio de decision.",
      deliverables: [
        "Problema y hallazgo.",
        "Hipotesis clara.",
        "Metrica y guardrails.",
        "Setup, riesgos y decision rule."
      ],
      rubric: [
        "La hipotesis es testeable.",
        "Los guardrails son relevantes.",
        "La priorizacion refleja evidencia y costo."
      ]
    },
    application: {
      forB2B:
        "Este modulo te sirve para ordenar backlog de growth en una webapp interna donde normalmente hay demasiadas ideas y poco tiempo. Hace visible que probar primero y por que.",
      dashboards: [
        "Resultado de tests por metrica principal.",
        "Guardrails de calidad y soporte.",
        "Backlog priorizado con ICE."
      ],
      decisions: [
        "Detener pruebas mal definidas.",
        "Priorizar iniciativas con mejor confianza.",
        "Escalar o matar experimentos mas rapido."
      ],
      levers: [
        "Feature flags.",
        "Segmentacion de audiencia.",
        "Plantillas de briefs experimentales."
      ]
    }
  },
  {
    id: "m8",
    order: 8,
    title: "Growth Loops y Expansion",
    time: "110 min",
    source: [
      "Course 2: Creating a Growth Loop",
      "Course 2: Validating a Growth Loop",
      "Course 2: Expanding a Growth Loop"
    ],
    summary:
      "Pasas de funnels lineales a sistemas compuestos. Disenas loops, identificas puntos debiles, los validas y luego los expandes sin perder alineacion con el negocio.",
    outcomes: [
      "Disenar un growth loop simple.",
      "Identificar eslabones debiles y features habilitadoras.",
      "Expandir el loop sin romper el objetivo de negocio."
    ],
    lessons: [
      {
        id: "m8-l1",
        title: "Construccion y validacion del loop",
        concept: "Un growth loop es una cadena causal donde la salida de una etapa alimenta la entrada de la siguiente.",
        explanation:
          "No basta con dibujar un circulo. Debes especificar recurso, valor, accion y retorno. Luego necesitas hipotesis sobre que debe ser cierto entre etapas para que el loop gane momentum.",
        framework: [
          "Objetivo del loop.",
          "Recurso o insumo que entra.",
          "Valor que se crea.",
          "Accion que genera mas entrada.",
          "Hipotesis por enlace."
        ],
        example:
          "Mas cuentas activadas generan mas playbooks utiles, esos playbooks ayudan a nuevas cuentas a ver valor mas rapido y eso a su vez aumenta activacion.",
        pitfalls: [
          "Confundir un funnel con un loop.",
          "No definir el mecanismo de retorno.",
          "Ignorar eslabones debiles."
        ],
        checklist: [
          "Puedo contar el loop en una frase causal.",
          "Hay un retorno identificable.",
          "Tengo al menos una hipotesis por enlace."
        ],
        reflection: [
          "Que salida de tu producto puede alimentar nuevas entradas.",
          "Donde esta hoy el enlace mas debil."
        ]
      },
      {
        id: "m8-l2",
        title: "Expansion, riesgos y alineacion",
        concept: "Expandir un loop no es crecer por crecer; es encontrar nuevas rutas que sigan sirviendo al objetivo original.",
        explanation:
          "Al expandir debes mirar riesgos de retencion, saturacion y dependencia de un solo producto o mercado. La expansion se vuelve mas fuerte cuando conectas la nueva ruta con el mismo objetivo y clarificas si es penetracion, desarrollo, expansion o diversificacion.",
        framework: [
          "Identifica riesgos del loop actual.",
          "Busca oportunidades de producto y mercado.",
          "Clasifica expansion con una logica tipo Ansoff.",
          "Revalida alineacion con el objetivo."
        ],
        example:
          "Agregar plantillas compartibles por equipo puede expandir un loop de activacion individual hacia colaboracion y referral interno sin perder foco en adopcion.",
        pitfalls: [
          "Expandir demasiado pronto.",
          "Perseguir mercados nuevos sin defender el loop actual.",
          "No revalidar el objetivo."
        ],
        checklist: [
          "Se cual riesgo principal amenaza el loop.",
          "La expansion sigue alineada al negocio.",
          "No estoy agregando complejidad gratuita."
        ],
        reflection: [
          "Que expansion seria penetracion vs diversificacion.",
          "Que riesgo actual justifica expandir el loop."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m8-q1",
          prompt: "Que hace que un loop sea distinto de un funnel.",
          options: [
            "Que tiene mas pasos.",
            "Que la salida vuelve a alimentar la entrada.",
            "Que siempre usa referral.",
            "Que reemplaza toda la analitica."
          ],
          correct: 1,
          explanation:
            "La diferencia clave es el mecanismo de retorno que genera crecimiento compuesto.",
          why: [
            "No es cuestion de cantidad.",
            "",
            "No todos los loops son referral loops.",
            "No reemplaza otras herramientas."
          ]
        },
        {
          id: "m8-q2",
          prompt: "Que debes hacer despues de dibujar un growth loop.",
          options: [
            "Asumir que funciona y escalarlo.",
            "Explicar las hipotesis entre cada enlace.",
            "Quitar todas las metricas existentes.",
            "Lanzar una campana de marca."
          ],
          correct: 1,
          explanation:
            "Sin hipotesis no puedes validar ni priorizar eslabones del loop.",
          why: [
            "Seria una apuesta ciega.",
            "",
            "No hace falta.",
            "No es la siguiente accion logica."
          ]
        },
        {
          id: "m8-q3",
          prompt: "Un feature habilitador del loop sirve para:",
          options: [
            "Hacer mas bonito el diagrama.",
            "Reforzar un enlace debil del ciclo.",
            "Cambiar el objetivo de negocio.",
            "Evitar toda medicion."
          ],
          correct: 1,
          explanation:
            "El feature habilitador aumenta la probabilidad de que una etapa lleve a la siguiente.",
          why: [
            "Eso es estetica, no growth.",
            "",
            "No deberia cambiar el objetivo por si mismo.",
            "Debes medir mas, no menos."
          ]
        },
        {
          id: "m8-q4",
          prompt: "Que riesgo suele justificar expansion del loop.",
          options: [
            "Retencion debil o saturacion del mercado.",
            "Que el equipo esta aburrido.",
            "Que hay presupuesto libre.",
            "Que un competidor tiene otro color de UI."
          ],
          correct: 0,
          explanation:
            "Los loops se expanden para sostener crecimiento y defensibilidad frente a riesgos reales.",
          why: [
            "",
            "No es criterio de negocio.",
            "Presupuesto sin razon no alcanza.",
            "No es una senal valida."
          ]
        },
        {
          id: "m8-q5",
          prompt: "Que error es frecuente al expandir un loop.",
          options: [
            "Volver a revisar el objetivo de negocio.",
            "Agregar complejidad sin comprobar alineacion.",
            "Identificar riesgos del loop actual.",
            "Separar expansion de producto y mercado."
          ],
          correct: 1,
          explanation:
            "La expansion sin alineacion crea ruido y dispersa recursos.",
          why: [
            "Eso es correcto.",
            "",
            "Eso ayuda.",
            "Eso puede ser util."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m8-sa1",
          prompt: "Describe un growth loop simple para tu producto.",
          goodAnswer: [
            "Debe mostrar entrada, valor y retorno.",
            "Debe poder contarse como cadena causal.",
            "Idealmente debe nombrar el objetivo."
          ]
        },
        {
          id: "m8-sa2",
          prompt: "Nombra un eslabon debil y un feature que podria reforzarlo.",
          goodAnswer: [
            "Debe identificar un enlace concreto.",
            "El feature debe explicar como refuerza la causalidad.",
            "Debe mencionar una metrica de validacion."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "Tu loop actual depende de un solo canal y empieza a saturarse. Como pensarias una expansion responsable.",
        context:
          "No quieres romper el foco del negocio, pero necesitas nuevas fuentes de crecimiento.",
        goodAnswer: [
          "Diagnosticar riesgo actual.",
          "Explorar expansion producto o mercado con alineacion.",
          "Definir nuevas hipotesis y metricas."
        ]
      }
    },
    project: {
      title: "Project: Blueprint de growth loop",
      brief:
        "Disena un loop, escribe sus hipotesis, elige un feature habilitador y propone una expansion alineada al negocio.",
      deliverables: [
        "Loop base.",
        "Hipotesis primaria y secundarias.",
        "Feature habilitador priorizado.",
        "Ruta de expansion y riesgo que la justifica."
      ],
      rubric: [
        "El loop tiene retorno claro.",
        "Las hipotesis permiten validacion.",
        "La expansion sigue alineada al objetivo."
      ]
    },
    application: {
      forB2B:
        "En una webapp interna, muchos loops son de adopcion colaborativa: mas uso en un equipo genera mejores assets, esos assets aceleran nuevos equipos y eso aumenta adopcion de cuenta.",
      dashboards: [
        "Entrada, valor y retorno del loop.",
        "Fuerza del eslabon debil.",
        "Adopcion del feature habilitador."
      ],
      decisions: [
        "Invertir en el eslabon mas debil.",
        "Expandir a nuevos equipos o casos de uso.",
        "No escalar loops sin validacion."
      ],
      levers: [
        "Assets reutilizables.",
        "Invitaciones internas.",
        "Templates compartibles."
      ]
    }
  },
  {
    id: "m9",
    order: 9,
    title: "Monetizacion y Buyer Journey",
    time: "105 min",
    source: [
      "Course 4: Introduction to Monetization Strategy",
      "Course 4: Buyer Targeting",
      "Course 4: Path to Purchase",
      "Course 4: Premium Value"
    ],
    summary:
      "Aqui conectas crecimiento con monetizacion: buyer targeting, path to purchase, friction comercial y psicologia del comprador.",
    outcomes: [
      "Entender los objetivos de monetizacion del negocio.",
      "Mapear buyer persona, mercado y canal.",
      "Analizar el path to purchase y su friccion."
    ],
    lessons: [
      {
        id: "m9-l1",
        title: "Buyer targeting y FIVE goals",
        concept: "Monetizacion no es solo cobrar; es disenar una maquina que paga transaccion, adquisicion, crecimiento rentable y churn.",
        explanation:
          "Los FIVE goals de monetizacion ayudan a pensar si el negocio puede pagar costos, financiar adquisicion, crecer con margen, competir y compensar churn. Buyer targeting aterriza para quien disenas oferta, mensaje y canal.",
        framework: [
          "Que objetivo de monetizacion estas persiguiendo.",
          "Quien es el buyer y que problema paga.",
          "Que canal lo trae con mejor economics.",
          "Que diferenciacion realmente importa."
        ],
        example:
          "En una herramienta de operaciones, el usuario diario puede ser un analista, pero el buyer es el lider de operaciones que compra visibilidad y ahorro de tiempo para el equipo.",
        pitfalls: [
          "Confundir usuario con comprador.",
          "Pensar monetizacion solo como pricing final.",
          "No elegir un canal con economics viables."
        ],
        checklist: [
          "Se quien usa y quien compra.",
          "Puedo explicar la diferenciacion.",
          "El canal elegido tiene logica economica."
        ],
        reflection: [
          "Quien es el buyer real en tu contexto.",
          "Que diferenciacion haces prometer al equipo sin evidencia."
        ]
      },
      {
        id: "m9-l2",
        title: "Path to purchase, friccion y premium value",
        concept: "El buyer journey tambien tiene funnel y friccion. Algunas fricciones venden mejor el valor; otras frenan conversion sin aportar nada.",
        explanation:
          "En la compra aparecen functionality gap, usability obstacles y cognitive overhead. Tambien entran pruebas sociales, urgencia, loss aversion y anchoring. Premium value exige descubrir que valor adicional importa y como amplificarlo.",
        framework: [
          "Mapea el path desde interes hasta pago.",
          "Clasifica fricciones del camino.",
          "Usa buyer psychology con moderacion.",
          "Identifica valor premium y como se descubre."
        ],
        example:
          "Si tu demo tarda mucho en mostrar casos enterprise, el buyer no percibe premium value aunque el producto lo tenga. A veces una demo guiada y prueba social pesan mas que una lista larga de features.",
        pitfalls: [
          "Meter urgencia falsa.",
          "Anclar precios sin justificar valor.",
          "Creer que premium value es solo anadir features."
        ],
        checklist: [
          "Conozco el path to purchase real.",
          "Puedo nombrar la friccion principal del buyer.",
          "Se cual valor premium quiero amplificar."
        ],
        reflection: [
          "Que obstaculo del comprador alarga tu ciclo.",
          "Que valor premium no estas mostrando bien."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m9-q1",
          prompt: "Que error es comun en buyer targeting.",
          options: [
            "Separar usuario de comprador.",
            "Confundir usuario final con buyer.",
            "Elegir un canal rentable.",
            "Definir diferenciacion."
          ],
          correct: 1,
          explanation:
            "En B2B, quien usa y quien paga no siempre es la misma persona.",
          why: [
            "Eso ayuda.",
            "",
            "Eso es bueno.",
            "Eso tambien es bueno."
          ]
        },
        {
          id: "m9-q2",
          prompt: "Los FIVE goals ayudan a:",
          options: [
            "Pensar la monetizacion como sistema, no solo precio.",
            "Elegir colores del checkout.",
            "Definir solo branding.",
            "Reemplazar unit economics."
          ],
          correct: 0,
          explanation:
            "El marco orienta objetivos economicos y competitivos de crecimiento monetizado.",
          why: [
            "",
            "Eso es demasiado tactico.",
            "No describe el marco.",
            "No lo reemplazan."
          ]
        },
        {
          id: "m9-q3",
          prompt: "Cual es un ejemplo de cognitive overhead en compra.",
          options: [
            "Demasiadas opciones y lenguaje ambiguo en pricing.",
            "Una integracion estable.",
            "Un caso de uso claro.",
            "Una prueba social relevante."
          ],
          correct: 0,
          explanation:
            "El exceso de opciones o ambiguedad aumenta carga mental y frena decision.",
          why: [
            "",
            "Eso reduce friccion.",
            "Eso ayuda a decidir.",
            "Eso puede aumentar confianza."
          ]
        },
        {
          id: "m9-q4",
          prompt: "Que describe mejor premium value.",
          options: [
            "Cualquier feature nueva.",
            "Valor adicional por el que un buyer estaria dispuesto a pagar mas.",
            "La pantalla mas bonita del producto.",
            "Un descuento por pronto pago."
          ],
          correct: 1,
          explanation:
            "Premium value es valor diferencial con disposicion de pago, no novedad o estetica.",
          why: [
            "Nueva no implica premium.",
            "",
            "Diseno solo no garantiza valor pagable.",
            "Eso es tactica comercial."
          ]
        },
        {
          id: "m9-q5",
          prompt: "Que uso responsable tiene la buyer psychology.",
          options: [
            "Manipular con urgencia falsa.",
            "Hacer mas claro el valor y facilitar la decision.",
            "Sustituir un producto debil.",
            "Ocultar limitaciones del plan."
          ],
          correct: 1,
          explanation:
            "La psicologia del comprador debe ayudar a decidir mejor, no a enganar.",
          why: [
            "Eso destruye confianza.",
            "",
            "No reemplaza valor real.",
            "Eso erosiona marca y retencion."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m9-sa1",
          prompt: "Describe tu buyer, tu usuario y el canal mas viable para llegar al buyer.",
          goodAnswer: [
            "Debe separar usuario de buyer si no son la misma persona.",
            "Debe mencionar un canal con logica economica.",
            "Debe conectar con un objetivo de monetizacion."
          ]
        },
        {
          id: "m9-sa2",
          prompt: "Menciona una friccion del path to purchase y una forma de reducirla sin perder calidad.",
          goodAnswer: [
            "Debe clasificar el tipo de friccion.",
            "Debe proponer accion concreta.",
            "No debe caer en manipular al buyer."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "Tu producto tiene buen uso, pero los buyers no compran el plan premium. Donde investigarias primero.",
        context:
          "Hay valor operativo, pero no se traduce en disposicion de pago superior.",
        goodAnswer: [
          "Revisar buyer persona y premium value.",
          "Analizar path to purchase y friccion cognitiva.",
          "Ver si el valor premium se comunica y demuestra."
        ]
      }
    },
    project: {
      title: "Project: Rediseno del buyer journey",
      brief:
        "Mapea el camino del comprador desde descubrimiento hasta pago, identifica friccion principal y propone una mejora que aumente claridad de valor.",
      deliverables: [
        "Buyer persona y usuario final.",
        "Path to purchase.",
        "Friccion principal clasificada.",
        "Propuesta para amplificar premium value."
      ],
      rubric: [
        "Buyer y usuario estan bien separados.",
        "La friccion elegida es relevante.",
        "La mejora aumenta claridad de valor y no solo presion comercial."
      ]
    },
    application: {
      forB2B:
        "En una herramienta interna, muchas veces el valor al usuario es productividad diaria y el valor al buyer es control, visibilidad o ahorro. Si no disenas el buyer journey para ese lenguaje, la compra se frena.",
      dashboards: [
        "Conversion de demo a trial o pago.",
        "Tiempo por etapa del buyer journey.",
        "Adopcion del valor premium en cuentas evaluadoras."
      ],
      decisions: [
        "Cambiar narrativa comercial por buyer.",
        "Reducir opciones confusas en pricing o demo.",
        "Mostrar valor premium antes del cierre."
      ],
      levers: [
        "Prueba social.",
        "Casos de uso guiados.",
        "Comparativas por plan."
      ]
    }
  },
  {
    id: "m10",
    order: 10,
    title: "Pricing, Unit Economics y Modelado de Monetizacion",
    time: "120 min",
    source: [
      "Course 4: Premium Value",
      "Course 4: Pricing"
    ],
    summary:
      "Cierras el programa conectando precio, planes y unit economics con decisiones de crecimiento. La meta es modelar el negocio, no solo opinar sobre pricing.",
    outcomes: [
      "Elegir un pricing metric razonable.",
      "Leer unit economics y growth ratios.",
      "Modelar customer y revenue accounting."
    ],
    lessons: [
      {
        id: "m10-l1",
        title: "Pricing metric, planes y disposicion a pagar",
        concept: "El mejor pricing metric escala con el valor que el cliente recibe y entiende con facilidad.",
        explanation:
          "No todas las metricas de precio sirven igual. Deben ser predecibles, alineadas al valor, faciles de auditar y razonables para buyer y negocio. Los planes deben ordenar valor, no solo bloquear features al azar.",
        framework: [
          "Elige una unidad que escale con valor.",
          "Disena planes con narrativa clara.",
          "Valida sensibilidad de precio.",
          "Evita complejidad innecesaria."
        ],
        example:
          "Cobrar por usuario puede ser simple, pero si el valor real depende de cuentas gestionadas o workflows automatizados, tal vez la metrica de precio deba acercarse mas a eso.",
        pitfalls: [
          "Elegir una metrica facil para la empresa pero injusta para el cliente.",
          "Crear demasiados planes.",
          "Confundir descuentos con estrategia de pricing."
        ],
        checklist: [
          "La metrica de precio se entiende rapido.",
          "Escala con el valor entregado.",
          "Los planes cuentan una historia coherente."
        ],
        reflection: [
          "Tu precio crece con valor o con friccion.",
          "Que parte de tu pricing hoy genera confusion."
        ]
      },
      {
        id: "m10-l2",
        title: "Unit economics, customer accounting y revenue accounting",
        concept: "Monetizacion madura exige modelar como entran, expanden, caen y regresan clientes e ingresos.",
        explanation:
          "Unit economics conecta ingreso, costo y margen. Customer accounting mira altas, upgrades, downgrades, cancelaciones y resurrecciones. Revenue accounting traduce esos movimientos en ingreso neto. Los growth ratios ayudan a comparar salud y velocidad.",
        framework: [
          "Modela adquisicion y conversion a pago.",
          "Modela expansion, contraccion y churn.",
          "Calcula impacto en revenue y margen.",
          "Usa ratios para comparar escenarios."
        ],
        example:
          "Una subida de precio puede elevar revenue por cuenta pero empeorar conversion o churn. El modelo te ayuda a cuantificar el tradeoff antes de decidir.",
        pitfalls: [
          "Tomar decisiones de pricing sin modelar efectos secundarios.",
          "Mirar solo revenue bruto.",
          "Ignorar upgrades, downgrades o resubscriptions."
        ],
        checklist: [
          "Puedo explicar de donde viene el crecimiento neto.",
          "Se separar expansion de nueva adquisicion.",
          "Miro revenue y customer movements juntos."
        ],
        reflection: [
          "Que cambio de pricing querrias modelar primero.",
          "Que variable de economics entiendes peor hoy."
        ]
      }
    ],
    quiz: {
      mcq: [
        {
          id: "m10-q1",
          prompt: "Que hace fuerte a un pricing metric.",
          options: [
            "Que sea arbitrario para maximizar ingreso.",
            "Que escale con valor y sea facil de entender.",
            "Que nadie lo cuestione.",
            "Que cambie cada trimestre."
          ],
          correct: 1,
          explanation:
            "Una buena metrica de precio debe sentirse justa y alineada al valor.",
          why: [
            "Eso genera friccion y desconfianza.",
            "",
            "Que no se cuestione no lo hace bueno.",
            "La volatilidad lo empeora."
          ]
        },
        {
          id: "m10-q2",
          prompt: "Que error es frecuente al disenar planes.",
          options: [
            "Crear una historia clara de valor.",
            "Bloquear features sin logica para forzar upgrades.",
            "Mantener una estructura entendible.",
            "Alinear el plan con buyer y uso."
          ],
          correct: 1,
          explanation:
            "Los planes deben ordenar valor, no castigar al cliente con arbitrariedad.",
          why: [
            "Eso es bueno.",
            "",
            "Eso tambien es bueno.",
            "Eso tambien es bueno."
          ]
        },
        {
          id: "m10-q3",
          prompt: "Customer accounting ayuda a modelar:",
          options: [
            "Solo trafico web.",
            "Altas, upgrades, downgrades, cancelaciones y regresos.",
            "Solo el EBITDA.",
            "Solo experimentos de UX."
          ],
          correct: 1,
          explanation:
            "Customer accounting sigue el movimiento de clientes entre estados monetizables.",
          why: [
            "No es su foco.",
            "",
            "Eso es mas amplio y financiero.",
            "No es su objeto principal."
          ]
        },
        {
          id: "m10-q4",
          prompt: "Revenue accounting sirve para:",
          options: [
            "Traducir movimientos de clientes a ingreso neto.",
            "Elegir tipografias del checkout.",
            "Reemplazar unit economics.",
            "Ignorar churn de revenue."
          ],
          correct: 0,
          explanation:
            "Revenue accounting conecta expansion, contraccion y churn con dinero real.",
          why: [
            "",
            "No es su funcion.",
            "Lo complementa, no lo reemplaza.",
            "Justo eso debe medir."
          ]
        },
        {
          id: "m10-q5",
          prompt: "Antes de cambiar precios, lo mas responsable es:",
          options: [
            "Subirlos porque el competidor cobra mas.",
            "Modelar impacto en conversion, churn y revenue neto.",
            "Pedir opinion interna y decidir rapido.",
            "Cambiar tambien toda la web el mismo dia."
          ],
          correct: 1,
          explanation:
            "Pricing tiene efectos de segundo orden; sin modelo, el tradeoff queda oculto.",
          why: [
            "Competencia no es suficiente.",
            "",
            "La opinion sin modelo es fragil.",
            "Eso mezcla demasiadas variables."
          ]
        }
      ],
      shortAnswers: [
        {
          id: "m10-sa1",
          prompt: "Propone un pricing metric para tu producto y justifica por que escala con valor.",
          goodAnswer: [
            "Debe conectar con el valor recibido.",
            "Debe ser entendible para el buyer.",
            "Debe evitar complejidad innecesaria."
          ]
        },
        {
          id: "m10-sa2",
          prompt: "Que variables modelarias antes de lanzar un cambio de pricing.",
          goodAnswer: [
            "Debe incluir conversion o adquisicion.",
            "Debe incluir expansion o contraccion.",
            "Debe incluir churn o revenue neto."
          ]
        }
      ],
      caseStudy: {
        prompt:
          "Quieres subir precio del plan premium porque el valor parece alto. Que modelarias antes para no sobrestimar el beneficio.",
        context:
          "Una decision de precio puede mejorar ticket pero empeorar conversion o retencion.",
        goodAnswer: [
          "Modelar conversion a pago.",
          "Modelar churn y downgrades.",
          "Traducir el escenario a revenue neto y margen."
        ]
      }
    },
    project: {
      title: "Project: Modelo de monetizacion",
      brief:
        "Construye un modelo simple con pricing metric, estructura de planes y un escenario de cambio de precio con impacto esperado.",
      deliverables: [
        "Pricing metric elegida.",
        "Planes y narrativa de valor.",
        "Variables del modelo de customer y revenue accounting.",
        "Escenario de cambio con pros y contras."
      ],
      rubric: [
        "La metrica de precio se alinea a valor.",
        "El modelo contempla tradeoffs reales.",
        "La recomendacion esta cuantificada y no solo opinada."
      ]
    },
    application: {
      forB2B:
        "Incluso en una webapp interna, este modulo te obliga a pensar como cambia el valor economico cuando un equipo usa mas, expande a otros grupos o deja de usar funciones clave. Te ayuda a hablar con negocio y finanzas.",
      dashboards: [
        "Conversion a pago y expansion.",
        "Downgrades, churn y resubscription.",
        "Revenue neto y ratios de crecimiento."
      ],
      decisions: [
        "Cambiar pricing metric.",
        "Simplificar planes.",
        "Modelar un nuevo escenario de monetizacion."
      ],
      levers: [
        "Packaging.",
        "Anchoring de planes.",
        "Cambios de precio o umbrales."
      ]
    }
  }
];
