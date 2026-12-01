---
name: Mendoza Sol y Vino
description: Noticias y actualidad de Mendoza en una interfaz editorial oscura.
colors:
  canvas: "#1a1c1e"
  surface: "#202225"
  subtle: "#26292d"
  ink: "#f3f4f6"
  secondary: "#9ca3af"
  accent: "#e5e7eb"
  border: "rgb(255 255 255 / 8%)"
  linkedin: "#0a66c2"
  email: "#d5483e"
  github: "#24292f"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.28
  body:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "10px"
    fontWeight: 500
rounded:
  xs: "4px"
  sm: "6px"
  md: "7px"
  full: "999px"
  circle: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  filter-chip:
    backgroundColor: "{colors.subtle}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.full}"
    padding: "0 14px"
    height: "31px"
  pagination-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 12px"
    height: "38px"
---

# Sistema de diseño: Mendoza Sol y Vino

## Overview

**Norte creativo: “Crónica nocturna de Mendoza”.**

La interfaz combina una presentación editorial con una paleta oscura y discreta. Newsreader da personalidad a titulares y nombres de marca; Plus Jakarta Sans mantiene legibles los controles, metadatos y descripciones. El contenido periodístico y sus imágenes son el foco visual.

La composición es contenida y directa: encabezado fijo, introducción breve, filtros y un listado de noticias con paginación. En pantallas grandes el listado pasa a dos o tres columnas; en móviles se lee como una sola columna.

**Características:** fondo carbón, superficies cercanas entre sí, titulares serif, texto auxiliar gris y controles compactos.

## Colors

La paleta principal usa grises fríos sobre carbón; los colores saturados se reservan para los enlaces sociales.

### Primary
- **Carbón** (`#1a1c1e`): fondo de página y superficie principal.
- **Gris claro** (`#e5e7eb`): acento neutro para énfasis, enlaces de acción y estados.

### Neutral
- **Superficie** (`#202225`): campos, controles deshabilitados y capas de apoyo.
- **Superficie secundaria** (`#26292d`): filtros y fondos interactivos.
- **Texto principal** (`#f3f4f6`): titulares y texto principal.
- **Texto secundario** (`#9ca3af`): fechas, descripciones y etiquetas.
- **Divisor** (`rgb(255 255 255 / 8%)`): bordes y separadores.

### Social
- **LinkedIn** (`#0a66c2`), **correo** (`#d5483e`) y **GitHub** (`#24292f`): identifican únicamente sus enlaces correspondientes.

## Typography

**Display Font:** Newsreader (con Georgia, serif como alternativa)  
**Body Font:** Plus Jakarta Sans (con sans-serif como alternativa)

**Carácter:** titulares editoriales serif combinados con una sans-serif clara y funcional para leer metadatos y controles.

### Hierarchy
- **Display** (400, 32px, line-height 1.14): título de introducción.
- **Title** (400, 19px, line-height 1.28): titulares de noticias.
- **Body** (400, 12px, line-height 1.65): descripciones; en escritorio la descripción admite tres líneas.
- **Label** (500, 10px): fechas y metadatos compactos.
- **Brand** (Newsreader, 19px): nombre en el encabezado; la bajada usa mayúsculas espaciadas en Plus Jakarta Sans.

## Layout

El contenedor central tiene un ancho máximo de 1600px. El encabezado permanece fijo y mide 64px más el área segura superior. La introducción deja espacio para ese encabezado. El contenido usa márgenes horizontales de 24px en móvil y 32px desde 700px.

El listado tiene una columna por debajo de 700px, dos columnas desde 700px y tres desde 1100px. La separación entre noticias es 28px en móvil y entre 34px y 42px en escritorio, con 24px o 28px entre columnas. Los filtros se desplazan horizontalmente; la paginación se adapta a pantallas estrechas.

## Elevation & Depth

La profundidad se comunica principalmente con superficies de tonos cercanos y bordes sutiles. El campo de búsqueda usa una sombra difusa (`0 8px 24px rgb(0 0 0 / 28%)`); el encabezado fijo aplica un fondo translúcido con desenfoque.

## Shapes

Las imágenes tienen esquinas de 7px y mantienen una relación de aspecto 16:10. Campos y botones pequeños usan radios entre 4px y 6px; filtros, controles de paginación y enlaces sociales son redondeados o circulares. Los bordes son finos y de bajo contraste.

## Components

### Navegación y encabezado

El encabezado fijo distribuye marca y acciones en una sola línea. El buscador se despliega debajo del encabezado. Los iconos sociales mantienen sus colores de marca y sus áreas de interacción circulares.

### Filtros

Los filtros son chips compactos con fondo sutil. El activo usa fondo gris azulado (`#374151`), texto claro y un borde tenue; los inactivos usan texto secundario.

### Noticias

Cada noticia presenta una imagen 16:10, fecha y editor, titular, descripción y enlace a la nota completa. El listado pasa de filas apiladas a una grilla adaptable. Conservá el espacio de la imagen durante su carga diferida y el estado alternativo si falla.

### Búsqueda

El campo usa fondo de superficie, borde tenue y texto de 13px. Conservá etiqueta accesible y foco visible.

### Paginación

Los botones son redondeados, con una marca clara para la página activa y apariencia atenuada para controles deshabilitados. En móviles se ocultan las etiquetas «Anterior» y «Siguiente» y se mantienen los cheurones.

## Do's and Don'ts

### Do:
- **Do** usar Newsreader para titulares y Plus Jakarta Sans para controles y texto funcional.
- **Do** mantener el fondo carbón, la escala de grises y el acento neutro existentes.
- **Do** conservar los tres puntos de quiebre observados: 480px, 700px y 1100px.
- **Do** mantener estados visibles de foco, carga, error, vacío y paginación activa.
- **Do** usar imágenes editoriales como contenido; reservar sus colores de marca para los enlaces sociales.

### Don't:
- **Don't** sustituir los colores, las familias tipográficas o la composición por valores de otra identidad visual.
- **Don't** añadir sombras decorativas a tarjetas; el listado actual se apoya en separación y divisores.
- **Don't** ocultar los indicadores de foco de teclado.
- **Don't** cargar las imágenes de todas las noticias de inmediato; activar la carga diferida al acercarse cada tarjeta a la vista.
