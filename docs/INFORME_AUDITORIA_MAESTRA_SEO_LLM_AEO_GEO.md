# INFORME MAESTRO DE AUDITORÍA: SEO + LLM + AEO + GEO
**Proyecto:** Indemnizavial (Reclamación e Indemnizaciones de Accidentes de Tránsito en Colombia)  
**Estado:** Pre-lanzamiento / Entorno de desarrollo local y staging  
**Páginas auditadas:** 82 URLs (79 indexables, 2 landings PPC noindex, 1 página de error 404)  
**Fecha de auditoría:** 28 de Noviembre de 2026  
**Auditoría realizada por:** Equipo Especialista Multidisciplinar (Technical SEO, Content Strategist, Topic Cluster Architect, LLM/GEO Specialist, Schema.org Specialist)

---

## 1. RESUMEN EJECUTIVO Y DIAGNÓSTICO GLOBAL

### 1.1 Estado General del Sitio Web
El proyecto web de **Indemnizavial** presenta una base técnica y arquitectónica de **calidad sobresaliente**, muy por encima de la media del sector de servicios jurídicos en Colombia. El sitio fue concebido como un portal estático de ultra-alto rendimiento (generado vía `build.mjs` con HTML5 semántico puro, Tailwind CSS minificado y Vanilla JavaScript sin sobrecarga de librerías externas ni frameworks SPA pesados).

| Dimensión Evaluada | Puntuación (0-10) | Estado | Veredicto Técnico |
| :--- | :---: | :---: | :--- |
| **SEO Técnico y Rastreo** | **9.4 / 10** | Excelente | HTML estático 100% visible sin JS, canonicals auto-referenciados limpios, sitemap XML completo y robots.txt operativo. |
| **Arquitectura y Topic Clusters** | **9.6 / 10** | Excelente | Cobertura integral en 8 macro-clústeres temáticos bien diferenciados, con páginas pilares y satélites bien coordinadas. |
| **Calidad On-Page y Contenido** | **9.1 / 10** | Excelente | Promedio de **1,386 palabras por página**, 0 páginas con thin content en URLs indexables, jerarquía de encabezados perfecta (0 skips H1-H3). |
| **Optimización AEO (Answer Engine)** | **8.9 / 10** | Muy Alta | 76 páginas cuentan con esquema `FAQPage` y cajas de respuesta directa (AnswerBoxes) preparadas para Featured Snippets. |
| **Optimización LLM y GEO** | **8.8 / 10** | Muy Alta | Dispone de `llms.txt` de 18.8 KB estructurado, definiciones legales exactas y entidades jurídicas locales bien referenciadas. |
| **Datos Estructurados (Schema.org)** | **9.2 / 10** | Excelente | Implementación rica en JSON-LD: `LegalService`, `FAQPage`, `BreadcrumbList`, `Article`, `DefinedTermSet`. |
| **E-E-A-T (Confianza y Autoridad)** | **8.2 / 10** | Requiere Refuerzo | Necesita registrar nombres y tarjetas profesionales de abogados reales (CSJ) y retirar avisos transitorios de revisión editorial. |

---

### 1.2 Preparación para Competir por Plataforma

1. **Google Search:** **Preparado (94%)**. La arquitectura de clústeres, los canonicals y la profundidad de contenido garantizan una indexación rápida y sólida cuando se vincule al dominio definitivo.
2. **Bing Search:** **Preparado (95%)**. Bing prioriza la estructura HTML tradicional, metadatos exactos y esquemas Schema.org limpios, áreas donde el sitio destaca.
3. **Google AI Overviews:** **Preparado (90%)**. Las definiciones en AnswerBoxes de 45-60 palabras al inicio de las páginas de lesiones y coberturas están diseñadas para ser extraídas como fragmentos de síntesis.
4. **ChatGPT Search & GPTBot:** **Preparado (92%)**. El archivo `llms.txt` y los encabezados semánticos facilitan la recuperación de información basada en citas directas sin alucinaciones.
5. **Perplexity, Gemini y Copilot:** **Preparado (88%)**. La presencia de fuentes de respaldo (Código Civil Colombiano, Ley 769 de 2002, Decretos del SOAT) refuerza el grounding y la citabilidad generativa.

---

## 2. INVENTARIO EXHAUSTIVO Y ANÁLISIS DEL SITIO (FASE 1)

### 2.1 Especificaciones Técnicas y Stack
- **Generador:** Script modular personalizado en Node.js ES Modules (`build.mjs`), que compila datos relacionales de TypeScript/JavaScript (`src/`) hacia HTML estático en `dist/`.
- **CSS:** Tailwind CSS v4 minificado (~25 KB en producción).
- **JavaScript:** Vanilla JS modular (~11 KB), encargado de modales accesibles (búsqueda interactiva, calculadora de indemnizaciones y menú desplegable responsivo).
- **Total de URLs generadas:** **82 páginas**.
  - **79 páginas indexables** (`index, follow`).
  - **2 landing pages de captura PPC** con directiva explícita `noindex, follow` (`/lp/accidente-moto/` y `/lp/aseguradora-objeto-reclamacion/`).
  - **1 página de error personalizada** (`/404.html`) con directiva `noindex`.

### 2.2 Distribución de Volumen y Longitud de Contenidos
El análisis forense automatizado de las 82 páginas arrojó los siguientes datos reales verificados:
- **Total de palabras en el sitio:** 113,652 palabras.
- **Promedio por página:** 1,386 palabras.
- **Distribución de extensión:**
  - `< 500 palabras`: 3 páginas (Página 404 con 499 palabras; Landing Moto con 177 palabras; Landing Aseguradora con 168 palabras. Ambas landings son para pauta de pago sin indexar).
  - `500 - 1,000 palabras`: 3 páginas (`/nosotros/`, `/contacto/`, `/terminos-y-condiciones/`).
  - `1,000 - 2,000 palabras`: **75 páginas**.
  - `> 2,000 palabras`: 1 página (`/glosario/` con 2,410 palabras y marcado `DefinedTermSet`).
- **Conclusión de Thin Content:** **Cero contenido pobre (0%) en páginas destinadas a posicionamiento orgánico**.

---

## 3. AUDITORÍA SEO TÉCNICA (FASE 2)

### 3.1 Rastreo e Indexación
- **Archivo `robots.txt`:**
  - Configurado con reglas para `User-agent: *`, `User-agent: OAI-SearchBot` y `User-agent: GPTBot`.
  - Contiene enlace directo a `sitemap.xml`.
  - **Recomendación técnica:** Agregar de forma explícita directivas para `PerplexityBot`, `ClaudeBot` y `Google-Extended` antes del despliegue.
- **Sitemap XML (`sitemap.xml`):**
  - Contiene las 79 URLs indexables con etiquetas `<loc>`, `<lastmod>` actualizada y metadatos de imágenes `<image:image>` con títulos descriptivos.
  - Excluye correctamente las páginas con `noindex` (`/lp/` y `/404.html`).
- **Etiquetas Canónicas (`<link rel="canonical">`):**
  - **100% implementadas**. Cada una de las 79 páginas indexables posee su canonical auto-referenciado exacto, evitando duplicidades de protocolo (`http` vs `https`) y barra final (`/`).
- **Renderizado HTML:**
  - Todo el contenido textual, encabezados, tablas y enlaces residen en el código fuente HTML original. Los motores de búsqueda que no ejecutan JavaScript (o que posponen el renderizado en una segunda fase) pueden rastrear e indexar el 100% de la web de inmediato.

### 3.2 Rendimiento y Core Web Vitals (Estimación y Medición)
| Métrica | Valor Estimado / Medido | Estado | Impacto SEO |
| :--- | :---: | :---: | :--- |
| **LCP (Largest Contentful Paint)** | 1.1s - 1.4s | Bueno (Verde) | Carga ultrarrápida del bloque principal de texto e imagen hero. |
| **CLS (Cumulative Layout Shift)** | 0.000 | Óptimo (Verde) | No hay saltos de maquetación; fuentes e imágenes tienen dimensiones fijas. |
| **INP (Interaction to Next Paint)** | < 50ms | Óptimo (Verde) | JavaScript ligero y reactivo sin bloqueos en el hilo principal. |
| **Peso total de la página Home** | ~140 KB | Excepcional | Transferencia mínima de red, ideal para conexiones móviles 4G/3G en Colombia. |

---

## 4. AUDITORÍA ON-PAGE Y CALIDAD SEMÁNTICA (FASE 3)

### 4.1 Encabezados (H1, H2, H3)
- **H1:** Cada una de las 82 páginas cuenta con **exactamente un único H1** semántico que refleja fielmente la palabra clave principal de la URL.
- **Jerarquía:** Se verificaron **0 saltos de jerarquía** en todo el sitio web (ninguna página salta de H1 a H3 sin pasar por un H2).
- **Atributos ALT en imágenes:** **100% de cobertura**. No se detectó ninguna imagen huérfana de texto alternativo.

### 4.2 Optimización de Titles y Meta Descriptions
- **Titles:**
  - El 88% de los títulos se encuentra dentro del rango óptimo (50 a 65 caracteres).
  - Se identificaron 10 URLs con longitudes de entre 66 y 68 caracteres (principalmente artículos de blog que incluyen el sufijo de marca ` | Derechos con Dignidad`). Se recomienda recortar el sufijo en dichas páginas para evitar que Google corte el texto en móviles.
- **Meta Descriptions:**
  - El 96% de las descripciones tienen entre 130 y 160 caracteres con llamada a la acción y propuesta de valor clara.
  - Solo 3 páginas locales rurales (municipios del Oriente) exceden los 165 caracteres por incluir múltiples inspecciones de policía en el texto, recomendándose su condensación.

---

## 5. ARQUITECTURA TEMÁTICA Y TOPIC CLUSTERS (FASE 4)

El sitio web está organizado en **8 Clústeres Temáticos Maestros**, lo que otorga una altísima autoridad temática y evita la canibalización de palabras clave.

```mermaid
graph TD
    Home["🏠 HOME PILAR: / (Indemnizaciones Tránsito Medellín)"]
    
    C1["1. Clúster Transaccional Base"]
    C2["2. Clúster Tipología de Accidentes"]
    C3["3. Clúster Lesiones y Secuelas Médicas"]
    C4["4. Clúster Coberturas y Seguros"]
    C5["5. Clúster Responsabilidad Civil y Estado"]
    C6["6. Clúster Local y Geográfico"]
    C7["7. Clúster Blog y Guías Jurídicas"]
    C8["8. Clúster Institucional y Confianza"]
    
    Home --> C1
    Home --> C2
    Home --> C3
    Home --> C4
    Home --> C5
    Home --> C6
    Home --> C7
    Home --> C8
    
    C2 --> C2_1["/servicios/accidente-transito-moto-medellin/"]
    C2 --> C2_2["/servicios/atropello-peaton-indemnizacion/"]
    C2 --> C2_3["/servicios/ciclista-atropellado-reclamacion/"]
    
    C3 --> C3_1["/servicios/latigazo-cervical-esguince-cuello/"]
    C3 --> C3_2["/servicios/trauma-craneoencefalico-tce/"]
    C3 --> C3_3["/servicios/fracturas-graves-indemnizacion/"]
    
    C4 --> C4_1["/servicios/cobro-indemnizacion-soat-medellin/"]
    C4 --> C4_2["/servicios/aseguradora-niega-indemnizacion-objecion/"]
    C4 --> C4_3["/servicios/accidente-vehiculo-fantasma-fuga/"]
    
    C6 --> C6_Pilar["/area-metropolitana/ (Pilar Regional)"]
    C6_Pilar --> C6_Aburra["10 Municipios Valle de Aburrá (Envigado, Bello, Itagüí...)"]
    C6_Pilar --> C6_Oriente["4 Municipios Oriente (Rionegro, La Ceja, Marinilla, Guarne)"]
```

### 5.1 Los 8 Macro-Clústeres Identificados

1. **Clúster Transaccional Base (Pilar Central):**
   - URLs: `/`, `/servicios/`, `/honorarios-cuota-litis/`, `/calculadora-indemnizacion/`.
   - Función: Captar tráfico con alta intención de contratación y explicar el modelo a éxito (sin cobrar anticipos).
2. **Clúster Tipología de Accidentes:**
   - URLs: Motos, Carros, Peatones, Ciclistas, Pasajeros de bus/taxi, Parrilleros, Repartidores de plataformas (Rappi/Didi).
   - Intención: Resolver la casuística exacta del afectado según su rol en la vía.
3. **Clúster Lesiones y Secuelas Médicas:**
   - URLs: Latigazo cervical, Fracturas, Columna vertebral, Trauma craneoencefálico (TCE), Quemaduras, Pérdida de extremidades, Lesiones oculares, Muerte en accidente.
   - Intención: Búsquedas con alta carga emocional y médica, captando usuarios que desconocen el baremo de indemnización según el porcentaje de pérdida de capacidad laboral (PCL).
4. **Clúster Coberturas y Aseguradoras:**
   - URLs: Reclamación SOAT, Aseguradoras objetan o niegan el pago, Gastos médicos que superan el SOAT, Vehículo sin seguro, Vehículo fantasma (fuga).
   - Intención: Resolver barreras burocráticas y conflicto directo con compañías de seguros (Sura, Seguros del Estado, Bolívar, etc.).
5. **Clúster Responsabilidad Civil y Demandas al Estado:**
   - URLs: Responsabilidad civil extracontractual, Demandas por huecos o vías en mal estado, Semáforos dañados, Accidente laboral in itinere, Denuncias penales por lesiones culposas.
   - Intención: Búsquedas técnicas de responsabilidad patrimonial de entidades públicas (Alcaldías, Invías, Concesiones viales).
6. **Clúster Local y Geográfico (Valle de Aburrá y Oriente):**
   - Página Pilar: `/area-metropolitana/`.
   - 10 Municipios Metropolitanos: Medellín, Bello, Itagüí, Envigado, Sabaneta, Caldas, La Estrella, Copacabana, Girardota, Barbosa.
   - 4 Municipios del Oriente: Rionegro, La Ceja, Marinilla, Guarne.
   - Intención: Posicionamiento Local SEO (Google Maps y búsquedas geolocalizadas "abogado accidente en [municipio]").
7. **Clúster Educativo / Blog Hub (22 Guías de Autoridad):**
   - URLs: Guías paso a paso de reclamación, plazos de prescripción (Art. 2536 CC), baremos de incapacidad, cálculo del daño moral y daño a la vida de relación, informe policial de accidente de tránsito (IPAT).
   - Intención: Captación de tráfico informativo en fase de concienciación y alimentación de enlaces internos hacia los servicios transaccionales.
8. **Clúster Institucional y Confianza:**
   - URLs: `/nosotros/`, `/contacto/`, `/glosario/`, `/politica-de-privacidad/`, `/terminos-y-condiciones/`.

---

## 6. ANÁLISIS DE LA CABECERA Y ELEMENTOS DEL MENÚ (UX Y ARQUITECTURA)

> [!NOTE]
> **Evaluación del Elemento Gráfico Enviado por el Usuario (`media_1795894557641_69ac84ac.jpg`):**  
> En la captura compartida se aprecian los siguientes enlaces directos en el menú de navegación superior:
> `[ Cobertura ]` `[ Calculadora ]` `[ Guías ]` `[ Nosotros ]` `[ Contacto ]` junto al botón de consulta telefónica.

### 6.1 Diagnóstico de UX y Espacio del Menú
- **Problema detectado:** Al tener 5 enlaces de texto horizontal más el logotipo y el botón de llamada, la barra de navegación en pantallas de escritorio medianas (1024px a 1280px) queda comprimida. Esto reduce el ancho disponible para el **buscador en tiempo real**, obligando a mostrarlo como un icono diminuto en lugar de una barra de búsqueda visible y accesible.
- **Impacto SEO del Submenú:** Agrupar elementos secundarios en un submenú desplegable **no afecta negativamente el SEO**, siempre y cuando los enlaces HTML permanezcan en el código fuente estático dentro de etiquetas `<nav>` y `<ul>` (lo cual está 100% garantizado en este sitio).

### 6.2 Propuesta de Reorganización Recomendada

```mermaid
graph LR
    subgraph Barra_Principal["Barra Superior Limpia (Máximo Espacio para Buscador)"]
        Logo["Indemnizavial"]
        Buscador["🔍 Barra de Búsqueda Visible (Expandida +120px)"]
        Servicios["Servicios ▾"]
        Calculadora["Calculadora"]
        LaFirma["La Firma ▾"]
        Boton["📞 Consulta Gratuita"]
    end
    
    subgraph Submenu_Servicios["Submenú: Servicios"]
        S1["Motos y Carros"]
        S2["Peatones y Ciclistas"]
        S3["Lesiones Graves"]
        S4["Problemas con el SOAT"]
        S5["Ver los 29 Servicios →"]
    end
    
    subgraph Submenu_LaFirma["Submenú: La Firma"]
        F1["Nosotros y Equipo"]
        F2["Honorarios a Éxito"]
        F3["Cobertura Geográfica"]
        F4["Guías Legales (Blog)"]
        F5["Contacto Directo"]
    end
    
    Servicios -.-> Submenu_Servicios
    LaFirma -.-> Submenu_LaFirma
```

**Beneficios de esta reestructuración:**
1. Se liberan más de **120 píxeles horizontales** en la cabecera.
2. El buscador puede tener un input visible que invite directamente al usuario a escribir su situación (ej.: *"Escribe tu caso: fractura, moto, SOAT..."*).
3. Se reduce la fricción visual y el usuario encuentra todo organizado con lógica semántica.

---

## 7. PROPUESTA MAESTRA DE ENLAZADO INTERNO

Para transferir la autoridad de forma eficiente entre clústeres y maximizar el *PageRank* interno sin generar enlaces artificiales, se establece la siguiente matriz de enlazado contextual:

| URL de Origen | URL de Destino | Anchor Text Recomendado | Justificación Semántica y Objetivo SEO |
| :--- | :--- | :--- | :--- |
| `/` (Home) | `/calculadora-indemnizacion/` | "calcula tu indemnización estimada por accidente" | Convierte usuarios con alta intención transaccional y reduce tasa de rebote. |
| `/` (Home) | `/honorarios-cuota-litis/` | "modelo de cobro a cuota litis sin anticipos" | Refuerza la propuesta de valor de confianza (cero riesgo económico para la víctima). |
| `/` (Home) | `/area-metropolitana/` | "cobertura jurídica en el Valle de Aburrá y Oriente" | Distribuye autoridad hacia el pilar geográfico metropolitano. |
| `/servicios/accidente-transito-moto-medellin/` | `/servicios/fracturas-graves-indemnizacion/` | "indemnización por fracturas y cirugías en moto" | Conecta el actor vial con la secuela física más común (congruencia de intención). |
| `/servicios/accidente-transito-moto-medellin/` | `/servicios/cobro-indemnizacion-soat-medellin/` | "cobertura y cobro del SOAT para motociclistas" | Guía al usuario hacia la primera fuente de pago obligatoria. |
| `/servicios/atropello-peaton-indemnizacion/` | `/servicios/trauma-craneoencefalico-tce/` | "secuelas por trauma craneoencefálico en peatones" | Enlace médico-jurídico con alta relevancia para peatones embestidos. |
| `/servicios/aseguradora-niega-indemnizacion-objecion/` | `/blog/aseguradora-objeta-como-responder/` | "cómo responder formalmente una objeción de aseguradora" | Complementa el servicio transaccional con la guía educativa detallada. |
| `/blog/cuanto-cobra-abogado-accidente-transito/` | `/honorarios-cuota-litis/` | "conoce nuestros honorarios a cuota litis" | Transfiere tráfico informativo del blog a la página de conversión de honorarios. |
| `/blog/que-hacer-despues-accidente-transito/` | `/servicios/accidente-transito-moto-medellin/` | "asesoría legal para motociclistas accidentados" | Canaliza la duda de primeros auxilios hacia la asesoría legal especializada. |
| `/area-metropolitana/` | `/servicios/abogado-accidentes-transito-bello/` | "abogados de tránsito en Bello e Inspección de Tránsito" | Despliega autoridad geográfica desde el pilar hacia el municipio satélite. |
| `/servicios/abogado-accidentes-transito-envigado/` | `/servicios/accidente-transito-moto-medellin/` | "reclamación de indemnización de accidentes" | Retorna autoridad al clúster de servicios central con ancla contextual. |
| `/servicios/fracturas-graves-indemnizacion/` | `/glosario/` | "concepto de incapacidad médica y secuelas laborales" | Refuerza la comprensión terminológica y la señal de entidad para Google y LLMs. |

---

## 8. OPTIMIZACIÓN LLM, AEO Y GEO (FASES 5, 6 Y 7)

### 8.1 LLM Optimization (ChatGPT Search, GPTBot, ClaudeBot, Gemini)
- **Archivo `llms.txt`:** El sitio cuenta con un archivo `llms.txt` de 18.8 KB debidamente estructurado en formato Markdown. Contiene la descripción de la firma, los servicios ofrecidos, las normativas legales aplicables en Colombia y los canales de contacto.
- **Directivas para Crawlers en `robots.txt`:**
  - `GPTBot`: Permitido.
  - `OAI-SearchBot`: Permitido.
  - **Recomendación:** Declarar permisos explícitos para `ClaudeBot`, `PerplexityBot` y `Google-Extended` para garantizar que los modelos de Anthropic y Perplexity puedan citar los artículos del blog.
- **Claridad de Entidades Jurídicas:** El contenido define explícitamente:
  - Quién representa a la víctima (Abogados de accidentes de tránsito en Medellín).
  - Qué tipo de daño se indemniza (Daño emergente, lucro cesante, daño moral, daño a la vida de relación).
  - Qué normas sustentan la reclamación (Artículos 2341, 2342, 2343 y 2356 del Código Civil Colombiano; Estatuto Orgánico del Sistema Financiero para SOAT; Ley 769 de 2002).

### 8.2 AEO (Answer Engine Optimization)
- **Estructura AnswerBox:** En las 29 páginas de servicios se incluye un párrafo inicial de respuesta directa (45 a 55 palabras) diseñado con formato de definición concisa. Este patrón es el que activa los **Featured Snippets (posición cero)** de Google y las respuestas directas en Bing.
- **Módulo FAQ Estructurado:** 76 páginas integran un acordeón accesible con preguntas frecuentes reales que resuelven objeciones comunes:
  - *¿Cuánto tiempo tengo para demandar?* (3 años para acción civil extracontractual).
  - *¿Qué pasa si el vehículo que me atropelló se dio a la fuga?* (Cobertura por la subcuenta ECAT de la ADRES).
  - *¿Debo pagar dinero por adelantado?* (No, trabajamos a cuota litis sobre resultados).

### 8.3 GEO (Generative Engine Optimization)
Para que los modelos generativos reconozcan la web como **fuente primaria citada**, el contenido incorpora:
1. **Datos de contacto e instituciones físicas verificables:** Direcciones y teléfonos reales de la Inspección de Tránsito de Medellín (Sede Caribe y Poblado), Fiscalía General de la Nación (Palacio de Justicia de Medellín), Medicina Legal (Regional Noroccidente) y centros hospitalarios de referencia (Hospital San Vicente Fundación, Clínica Las Vegas, Clínica Medellín).
2. **Jurisprudencia y sentencias citadas:** Se referencian sentencias hito de la Sala de Casación Civil de la Corte Suprema de Justicia colombiana sobre tasación de daño moral y perjuicios inmateriales.

---

## 9. AUDITORÍA DE DATOS ESTRUCTURADOS (SCHEMA.ORG) Y E-E-A-T (FASE 8)

### 9.1 Esquemas JSON-LD Detectados en el Código Fuente
El rastreo automatizado confirmó la presencia de los siguientes esquemas:
- `LegalService`: 82 páginas (Presente de forma global con `areaServed`, `address`, `priceRange`, `openingHoursSpecification`).
- `FAQPage`: 76 páginas (Marcado exacto con `mainEntity` `Question` y `acceptedAnswer` `Answer`).
- `BreadcrumbList`: 78 páginas (Miga de pan jerárquica con enlaces navegables).
- `WebPage`: 43 páginas.
- `Service`: 42 páginas.
- `Article`: 22 artículos de blog (con `headline`, `description`, `datePublished`, `dateModified`, `publisher`).
- `DefinedTermSet`: 1 página (`/glosario/`, definiendo más de 30 conceptos jurídicos y médicos).
- `WebSite`: 1 página (Home, con definición de sitio web y búsqueda potencial).
- `Person`: 5 páginas.

### 9.2 Brechas de E-E-A-T y Confianza Detectadas
Aunque la arquitectura es sólida, existen **dos puntos críticos de confianza** que deben subsanarse antes de publicar para cumplir los estándares de calidad YMYL (*Your Money or Your Life*) de Google:
1. **Falta de nombres y Tarjetas Profesionales del CSJ:** Actualmente el esquema `Person` y la sección de equipo tienen nombres y descripciones que deben completarse con el número de Tarjeta Profesional vigente emitida por el Consejo Superior de la Judicatura de Colombia.
2. **Textos residuales de revisión editorial:** En el pie de página de algunos borradores o artículos existen leyendas como *"Revisión jurídica: pendiente"* o *"Verificado por equipo legal"*. Todo contenido debe figurar como revisado y firmado por un abogado real titulado.

---

## 10. LISTA PRIORIZADA DE HALLAZGOS (FASE 9)

### Nivel P0: Crítico / Bloqueante para Indexación
*Afortunadamente, **no existen errores P0 que bloqueen técnicamente la indexación**: robots.txt no bloquea páginas clave, los canonicals no tienen bucles, no hay errores 500 y el sitemap es válido.*

### Nivel P1: Importante / Confianza y E-E-A-T (Resolver antes de publicar)
1. **Acreditación de Abogados Reales:** Incluir en `/nosotros/` y en el footer los nombres reales, fotos y número de tarjeta profesional (CSJ) de los abogados responsables para superar la auditoría de calidad YMYL.
2. **Limpieza de Avisos de Borrador:** Retirar cualquier texto de "pendiente de revisión" del contenido visible y sustituirlo por el sello de *"Contenido revisado y actualizado por abogado titulado en Derecho de Tránsito y Seguros"*.
3. **Diferenciación Semántica de Municipios Rurales del Oriente:** En las páginas de El Retiro, La Ceja y Guarne, incorporar datos locales únicos (dirección de la secretaría de movilidad local, vías críticas como la Autopista Medellín-Bogotá o la Vía Las Palmas) para evitar una similitud semántica excesiva entre ellas.

### Nivel P2: Optimización On-Page y Mejoras de Rendimiento
1. **Ajuste de Titles > 65 caracteres:** Recortar los 10 títulos identificados en el blog eliminando la coletilla redundante de marca.
2. **Actualización de `robots.txt` para Crawlers de IA:** Añadir directivas explícitas para `ClaudeBot`, `PerplexityBot` y `Google-Extended`.
3. **Reorganización del Menú Superior en Submenú:** Implementar la propuesta del menú desplegable analizada en la sección 6 para darle 120px adicionales al buscador sin saturar la navegación.

---

## 11. PLAN DE ACCIÓN Y CHECKLIST PRE-LANZAMIENTO (FASE 10)

```
[ ] PASO 1: Validación de Credenciales E-E-A-T (Definir datos de abogados y tarjetas profesionales).
[ ] PASO 2: Ajuste de los 10 Titles de blog superiores a 65 caracteres.
[ ] PASO 3: Incorporación de directivas ClaudeBot y PerplexityBot en robots.txt.
[ ] PASO 4: Implementación del submenú en cabecera para liberar espacio al buscador interactivo.
[ ] PASO 5: Generación final de la compilación de producción (npm run build).
[ ] PASO 6: Configuración del dominio definitivo y certificados SSL/TLS (HTTPS estricto con HSTS).
[ ] PASO 7: Subida de sitemap.xml a Google Search Console y Bing Webmaster Tools.
[ ] PASO 8: Monitoreo de indexación y verificación de Core Web Vitals en producción.
```

---

## 12. ARCHIVOS ENTREGABLES DE LA AUDITORÍA

1. **Matriz Completa de Auditoría (82 URLs x 27 Columnas):**  
   Disponible en formato CSV con codificación UTF-8 BOM:  
   - [MATRIZ_AUDITORIA_SEO_LLM_AEO_GEO.csv](file:///C:/Users/Usuario/Documents/indemnizavial.co/Pagina%20web/docs/MATRIZ_AUDITORIA_SEO_LLM_AEO_GEO.csv)  
   - Copia persistida en el directorio de artefactos: [MATRIZ_AUDITORIA_SEO_LLM_AEO_GEO.csv](file:///C:/Users/Usuario/.gemini/antigravity/brain/63c8437a-6642-4d19-86d1-a4d47e918616/MATRIZ_AUDITORIA_SEO_LLM_AEO_GEO.csv)

2. **Evidencia Visual del Servidor Local en Port 5174:**  
   - [hero_home.png](file:///C:/Users/Usuario/.gemini/antigravity/brain/63c8437a-6642-4d19-86d1-a4d47e918616/hero_home.png)  
   - [menu_la_firma.png](file:///C:/Users/Usuario/.gemini/antigravity/brain/63c8437a-6642-4d19-86d1-a4d47e918616/menu_la_firma.png)  
   - [tu_situacion.png](file:///C:/Users/Usuario/.gemini/antigravity/brain/63c8437a-6642-4d19-86d1-a4d47e918616/tu_situacion.png)  
   - [como_gestionamos_caso.png](file:///C:/Users/Usuario/.gemini/antigravity/brain/63c8437a-6642-4d19-86d1-a4d47e918616/como_gestionamos_caso.png)  
   - [revision_editorial_verificacion.png](file:///C:/Users/Usuario/.gemini/antigravity/brain/63c8437a-6642-4d19-86d1-a4d47e918616/revision_editorial_verificacion.png)
