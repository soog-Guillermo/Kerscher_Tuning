export const glossaryCategories = {"basicos": "Conceptos básicos", "llantas": "Llantas", "suspension": "Suspensión", "carroceria": "Carrocería", "frenos": "Frenos", "escape": "Motor y escape", "documentos": "Documentación"} as const;

export const glossary = [
  {
    "category": "basicos",
    "term": "Tuning",
    "definition": "Personalización de un vehículo para cambiar su aspecto, comportamiento o rendimiento.",
    "example": "Cambiar las llantas modifica la estética; una suspensión distinta puede cambiar el comportamiento."
  },
  {
    "category": "basicos",
    "term": "Llanta y neumático",
    "definition": "La llanta es la pieza metálica donde se monta el neumático, la cubierta de caucho que toca el suelo.",
    "example": "En este catálogo, «llanta» se refiere a la pieza metálica; en algunos países se usa esa palabra para el neumático."
  },
  {
    "category": "basicos",
    "term": "Chasis y código de modelo",
    "definition": "El chasis es la estructura del vehículo. Códigos como W117 o E46 identifican una serie o generación.",
    "example": "El código ayuda a buscar piezas, pero también hay que comprobar motor, año y versión."
  },
  {
    "category": "basicos",
    "term": "Compatibilidad",
    "definition": "Indica si una pieza es adecuada para una versión concreta del vehículo.",
    "example": "Que dos coches compartan marca no significa que utilicen los mismos frenos."
  },
  {
    "category": "basicos",
    "term": "Referencia de producto",
    "definition": "Código que identifica una pieza dentro del catálogo.",
    "example": "Puedes copiar la referencia de una ficha y pegarla en el buscador."
  },
  {
    "category": "basicos",
    "term": "OEM y aftermarket",
    "definition": "OEM se refiere al fabricante de equipo original; aftermarket, al mercado de recambios y accesorios posterior a la fabricación del vehículo.",
    "example": "Un componente aftermarket puede tener medidas o funciones distintas al original."
  },
  {
    "category": "llantas",
    "term": "ET / offset",
    "definition": "Distancia, en milímetros, entre el centro del ancho de la llanta y su superficie de apoyo en el buje.",
    "example": "A igual ancho, un ET menor desplaza la rueda hacia fuera. ET35 indica un desplazamiento positivo de 35 mm."
  },
  {
    "category": "llantas",
    "term": "PCD / anclaje",
    "definition": "Número de tornillos y diámetro del círculo donde se sitúan sus centros.",
    "example": "5×112 significa cinco tornillos distribuidos sobre un círculo de 112 mm."
  },
  {
    "category": "llantas",
    "term": "Buje y diámetro central",
    "definition": "El buje es el conjunto donde se fija la rueda. El diámetro central es la medida del orificio de la llanta que permite centrarla.",
    "example": "El diámetro central de la llanta debe ser compatible con el buje y el sistema de centrado previsto."
  },
  {
    "category": "llantas",
    "term": "Ancho, diámetro y letra J",
    "definition": "El ancho y el diámetro de la llanta se expresan en pulgadas. J describe el perfil de su pestaña.",
    "example": "En 8J×18, el ancho es de 8 pulgadas y el diámetro de 18; J no es una unidad de medida."
  },
  {
    "category": "llantas",
    "term": "Separadores y doble centrado",
    "definition": "Los separadores se colocan entre el buje y la llanta para desplazar la rueda hacia fuera. El doble centrado centra el separador y la llanta.",
    "example": "Un separador de 15 mm en cada rueda aumenta 30 mm la distancia entre ruedas del mismo eje."
  },
  {
    "category": "suspension",
    "term": "Muelle y amortiguador",
    "definition": "El muelle soporta carga y absorbe irregularidades. El amortiguador controla sus oscilaciones.",
    "example": "Tras pasar un bache, el amortiguador ayuda a que el coche deje de rebotar."
  },
  {
    "category": "suspension",
    "term": "Coilover / suspensión roscada",
    "definition": "Conjunto de muelle y amortiguador que, en los kits roscados, permite regular la altura dentro del rango del fabricante.",
    "example": "El ajuste de altura y el de amortiguación son distintos; no todos los kits permiten ambos."
  },
  {
    "category": "suspension",
    "term": "Rebote y compresión",
    "definition": "La compresión es el movimiento del amortiguador al acortarse; el rebote es su movimiento al extenderse.",
    "example": "Un ajuste de rebote controla cómo vuelve la suspensión después de comprimirse."
  },
  {
    "category": "suspension",
    "term": "Camber / caída",
    "definition": "Inclinación de la rueda respecto a la vertical, vista desde delante o detrás.",
    "example": "La caída es negativa cuando la parte superior de la rueda se inclina hacia el vehículo."
  },
  {
    "category": "suspension",
    "term": "Copela",
    "definition": "Soporte superior que une el conjunto de suspensión a la carrocería.",
    "example": "Algunas copelas regulables permiten modificar la caída; las convencionales no necesariamente."
  },
  {
    "category": "suspension",
    "term": "Carga por eje",
    "definition": "Carga que soporta cada eje. La carga máxima admisible figura en la documentación del vehículo.",
    "example": "Un kit puede distinguir entre versiones según la carga admisible del eje delantero."
  },
  {
    "category": "carroceria",
    "term": "Splitter / labio delantero",
    "definition": "Pieza situada en la parte inferior delantera que modifica el flujo de aire.",
    "example": "Su efecto aerodinámico depende del diseño y del montaje; su aspecto por sí solo no garantiza más agarre."
  },
  {
    "category": "carroceria",
    "term": "Difusor trasero",
    "definition": "Elemento bajo la parte trasera que ayuda a gestionar la salida del aire que pasa por debajo del coche.",
    "example": "Una pieza decorativa con forma de difusor no tiene necesariamente la misma función que una diseñada y probada aerodinámicamente."
  },
  {
    "category": "carroceria",
    "term": "Alerón y spoiler",
    "definition": "El alerón usa un perfil para generar fuerzas aerodinámicas; un spoiler modifica o interrumpe el flujo de aire.",
    "example": "Sus efectos dependen de la forma, posición y velocidad del vehículo."
  },
  {
    "category": "carroceria",
    "term": "Fibra de carbono, ABS y carbon look",
    "definition": "La fibra de carbono es un material compuesto; el ABS es un plástico. Carbon look describe una apariencia de carbono.",
    "example": "Un acabado carbon look no implica que la pieza esté fabricada con fibra de carbono."
  },
  {
    "category": "carroceria",
    "term": "Downforce / carga aerodinámica",
    "definition": "Fuerza generada por el aire que empuja el vehículo hacia el suelo.",
    "example": "Depende de la velocidad y del conjunto aerodinámico, no solo de instalar un accesorio."
  },
  {
    "category": "frenos",
    "term": "Disco, pastilla y pinza",
    "definition": "El disco gira con la rueda. La pinza presiona las pastillas contra él para reducir la velocidad mediante fricción.",
    "example": "Los tres componentes deben trabajar como un conjunto compatible."
  },
  {
    "category": "frenos",
    "term": "Pinza multipistón",
    "definition": "Pinza que utiliza varios pistones para ejercer presión sobre las pastillas.",
    "example": "Tener más pistones no garantiza por sí solo una menor distancia de frenado."
  },
  {
    "category": "frenos",
    "term": "Disco ventilado, perforado y ranurado",
    "definition": "Ventilado significa que tiene canales internos de aire; perforado, agujeros en la superficie; ranurado, surcos.",
    "example": "Son características distintas y pueden combinarse en un mismo disco."
  },
  {
    "category": "frenos",
    "term": "Fading",
    "definition": "Pérdida de eficacia de frenado asociada al exceso de temperatura.",
    "example": "Puede aparecer al exigir repetidamente los frenos, por ejemplo en una bajada prolongada."
  },
  {
    "category": "escape",
    "term": "Cat-back",
    "definition": "Sección o sistema de escape que va desde después del catalizador hasta la salida.",
    "example": "Puede cambiar el sonido; conservar el catalizador no garantiza por sí solo que una modificación esté autorizada."
  },
  {
    "category": "escape",
    "term": "Downpipe",
    "definition": "Tramo de escape que sale del turbo y conduce los gases hacia el resto del sistema.",
    "example": "Según el vehículo, puede incorporar elementos de tratamiento de emisiones."
  },
  {
    "category": "escape",
    "term": "Catalizador y silencioso",
    "definition": "El catalizador reduce determinados contaminantes de los gases de escape. El silencioso reduce el ruido.",
    "example": "Tienen funciones distintas aunque ambos formen parte del escape."
  },
  {
    "category": "escape",
    "term": "Turbo y turbo lag",
    "definition": "El turbo aprovecha los gases de escape para comprimir el aire de admisión. Turbo lag es el retraso de respuesta al pedir aceleración.",
    "example": "La respuesta depende del motor, el turbo y su configuración."
  },
  {
    "category": "escape",
    "term": "Par motor y potencia",
    "definition": "El par es el esfuerzo de giro del motor, expresado en Nm. La potencia indica la rapidez con que realiza trabajo.",
    "example": "La potencia suele expresarse en kW o CV; no es lo mismo que el par."
  },
  {
    "category": "documentos",
    "term": "Homologación",
    "definition": "Proceso de aprobación conforme a requisitos técnicos aplicables a un vehículo o componente.",
    "example": "La documentación necesaria depende del país, el vehículo y la modificación."
  },
  {
    "category": "documentos",
    "term": "TÜV y ABE",
    "definition": "TÜV identifica organizaciones de inspección técnica. ABE es un tipo de autorización alemana que puede acompañar a una pieza.",
    "example": "Comprueba el documento concreto y sus condiciones; estas siglas no garantizan autorización en todos los países."
  },
  {
    "category": "documentos",
    "term": "Ficha técnica y guía de montaje",
    "definition": "La ficha resume características y aplicaciones. La guía describe cómo instalar el componente según el fabricante.",
    "example": "Antes de elegir una pieza, revisa su referencia, medidas y aplicación exacta."
  }
];
