# Kerscher Tuning — React + TypeScript

Versión React del prototipo académico de Interacción Hombre Máquina. Aplicación frontend sin base de datos, backend ni pasarela de pago. Mantiene los recursos gráficos y la composición de la versión anterior, basada en el Figma del proyecto.

## Ejecutar el proyecto

Requisito: Node.js 22.18 o superior (recomendado: Node.js 24).

1. Extrae el ZIP completo.
2. Abre una terminal en la carpeta `Kerscher_Tuning_React` (la que contiene `package.json`).
3. Ejecuta `npm install` (o `npm ci` para instalar las versiones del archivo lock).
4. Ejecuta `npm run dev`.
5. Abre la dirección que Vite muestra en la terminal.

Para generar la versión final: `npm run build`.
Para revisar esa versión: `npm run preview`.
También puedes abrir `dist/index.html` mediante Live Server de VS Code: los enlaces conservan el esquema `#catalogo`, `#categoria/0`, etc. Usa un servidor HTTP, no el protocolo `file://`.

## Incluido

- React 19, TypeScript, Vite y estilos CSS; CSS Modules para tarjetas.
- 132 productos: 6 fichas originales y 126 fichas adicionales.
- 7 marcas: Volkswagen, Mercedes-Benz, BMW, Audi, Toyota, Ford y Porsche.
- 6 familias, 22 productos por familia: llantas, carrocería, suspensiones, separadores, frenos y escapes.
- 31 ofertas con precio anterior, precio reducido y ahorro.
- Tres modelos por marca y productos de cada familia para cada modelo nuevo.
- Búsqueda por palabras, referencia, marca o modelo, sin distinguir tildes o mayúsculas.
- Filtros combinables, ordenación, paginación de 12 fichas y estados vacíos.
- Selección de vehículo, fichas técnicas, favoritos, cantidades y cesta persistente en el navegador.
- Datos de entrega, validación, revisión, confirmación y descarga de resumen TXT.
- Interacción por teclado, foco visible, mensajes escritos, texto ampliable y diseño adaptable.

## Datos e imágenes

Edita `src/data/catalog.ts` para cambiar productos, marcas, modelos, precios, existencias y características. No hay una API ni se necesita una base de datos. `public/assets/` contiene las imágenes y SVG originales recuperados del Figma. Cada familia reutiliza su fotografía ilustrativa; no son fotografías específicas de las 132 variantes.

Los productos añadidos, sus precios, descuentos, existencias y características son datos de demostración, no ofertas comerciales ni compatibilidades certificadas. Las seis fichas anteriores conservan su contenido de origen. Comprueba la documentación real del fabricante antes de cualquier uso comercial o montaje.

La cesta, los favoritos y el vehículo se guardan en `localStorage` del navegador. Los datos de entrega y el último pedido viven solo en memoria y se pierden al recargar. Al confirmar se vacía la cesta y se borran los datos personales del formulario. No se procesan cargos, correos ni pedidos reales.

## Estructura

- `src/App.tsx`: rutas por hash y composición de pantallas.
- `src/store.tsx`: estado compartido React Context, carrito y persistencia local.
- `src/components/`: cabecera, pie, modal, selector de vehículo, fotos y tarjetas.
- `src/pages/`: portada, catálogo, ficha, cesta y proceso de compra.
- `src/data/catalog.ts`: catálogo local tipado, modelos y función de filtrado.
- `src/styles.css`: diseño base, accesibilidad y reglas adaptables.
- `tests/catalog.test.ts`: integridad del catálogo y búsqueda/filtros.
- `dist/`: compilación lista para servir.

## Validación realizada

`npm test` verifica la cantidad de productos, referencias e IDs únicos, cobertura de marcas/categorías, filtros por modelo/precio, búsquedas y descuentos. `npm run build` valida TypeScript y genera el sitio.

Revisión de navegador: portada, imágenes visibles, catálogo Toyota (18 resultados), añadir a cesta, validación de campos vacíos, revisión y confirmación de pedido ficticio. No se afirma una auditoría completa WCAG ni una validación con lectores de pantalla. Los errores de extensión del navegador no forman parte de la aplicación.

## Referencia visual y alcance

Figma: https://www.figma.com/design/X6yis35meW55B5Mkm2x5i0/prototipo?node-id=0-1

En esta migración el conector de Figma devolvió el límite de llamadas del plan Starter. Se utilizaron los recursos y el código de referencia recuperados en el avance anterior. Se conserva su organización visual y las mejoras de accesibilidad, con ampliaciones para las nuevas marcas y funciones. No se ha podido verificar si el archivo Figma tuvo cambios posteriores ni certificar una coincidencia exacta píxel a píxel.
