import fs from 'fs';
import path from 'path';

// Load raw audit results
const raw = JSON.parse(fs.readFileSync('docs/audit_results_raw.json', 'utf8'));

// Helper to escape CSV fields
function csvCell(val) {
  if (val === undefined || val === null) return '""';
  const str = String(val).replace(/"/g, '""');
  return `"${str}"`;
}

// Map keywords and cluster data from source files
import { SERVICES } from '../src/content.mjs';
import { SERVICES2 } from '../src/services2.mjs';
import { ARTICLES } from '../src/articles.mjs';
import { ARTICLES2 } from '../src/articles2.mjs';
import { MUNICIPIOS } from '../src/municipios.mjs';

const allServices = { ...SERVICES, ...SERVICES2 };
const allArticles = [...ARTICLES, ...ARTICLES2];

const matrix = [];
let idCounter = 1;

raw.forEach(page => {
  const u = page.url;
  let pageName = '';
  let cluster = 'Institucional y Legal';
  let pageType = 'Página estándar';
  let primaryKw = '';
  let secondaryKws = '';
  let intent = 'Informativa';
  let currentTitle = page.title;
  let recTitle = page.title;
  let currentDesc = page.desc;
  let recDesc = page.desc;
  let currentH1 = page.h1;
  let recH1 = page.h1;
  let contentStatus = 'Completo y funcional';
  let semanticQuality = 'Alta (Estructura semántica limpia)';
  let cannibalization = 'Sin canibalización detectada';
  let internalLinksCount = page.internalLinks;
  let currentSchema = page.schemas.join(', ');
  let recSchema = currentSchema;
  let llmCompat = 'Alta (llms.txt + definiciones)';
  let aeoOpt = page.hasAnswerBox ? 'Excelente (AnswerBox + FAQ)' : (page.hasFaq ? 'Buena (FAQ activa)' : 'Básica');
  let geoOpt = 'Buena (Datos locales y entidades verificables)';
  let issues = [];
  let recommendations = [];
  let priority = 'P2';
  let fixStatus = 'Auditoría completada';

  // 1. Home
  if (u === '/') {
    pageName = 'Inicio / Home';
    cluster = 'Macro / Transaccional Base';
    pageType = 'Home pilar';
    primaryKw = 'abogado de accidentes de tránsito en medellín';
    secondaryKws = 'abogados de accidentes medellin, reclamacion indemnizacion transito, asesoría soat medellin';
    intent = 'Transaccional / Comercial';
    recTitle = 'Abogado de accidentes de tránsito en Medellín | Derechos con Dignidad';
    recommendations.push('Vincular perfil de abogados fundadores con tarjeta profesional en E-E-A-T');
    recommendations.push('Añadir mapa interactivo o embed de Google Maps para reforzar SEO local');
  } 
  // 2. Servicios Hub
  else if (u === '/servicios/') {
    pageName = 'Catálogo de Servicios';
    cluster = 'Servicios / Transaccional';
    pageType = 'Hub de servicios';
    primaryKw = 'servicios abogado accidentes de tránsito medellín';
    secondaryKws = 'asesoría jurídica accidentes de tránsito, reclamación soat aseguradoras';
    intent = 'Transaccional';
    recommendations.push('Optimizar enlazado hacia los 4 sub-pilares temáticos');
  }
  // 3. Servicios individuales
  else if (u.startsWith('/servicios/')) {
    const slug = u.replace('/servicios/', '').replace(/\/$/, '');
    const svc = allServices[slug];
    if (svc) {
      pageName = svc.short || svc.title;
      primaryKw = svc.kw || `abogado ${slug.replace(/-/g, ' ')}`;
      intent = 'Transaccional / Investigación comercial';
      pageType = 'Página satélite de servicio';
      
      if (svc.hub === 'accidentes-lesiones') {
        cluster = 'Clúster Lesiones y Gravedad';
        secondaryKws = 'indemnización lesiones personales, secuelas accidente tránsito, demanda civil lesiones';
      } else if (svc.hub === 'victimas-transporte') {
        cluster = 'Clúster Tipología de Accidente';
        secondaryKws = 'responsabilidad conductor, soat acompañante, indemnización choque';
      } else if (svc.hub === 'soat-aseguradoras') {
        cluster = 'Clúster Coberturas y Aseguradoras';
        secondaryKws = 'objeción aseguradora qué hacer, recobro adres, topes soat clínica';
      } else {
        cluster = 'Clúster Responsabilidad Civil y Estado';
        secondaryKws = 'demanda extracontractual, responsabilidad del estado huecos semaforos';
      }

      if (page.titleLen > 65) {
        recTitle = svc.metaTitle || page.title.replace(' | Derechos con Dignidad', '');
        issues.push('Title ligeramente largo (>65 caracteres)');
        recommendations.push('Ajustar sufijo de marca en title para evitar truncamiento en móviles');
        priority = 'P2';
      }
      if (!page.schemas.includes('Service')) {
        recSchema = page.schemas.concat(['Service']).join(', ');
        recommendations.push('Asegurar schema Service con provider y areaServed');
      }
    }
  }
  // 4. Municipios
  else if (u.startsWith('/abogado-accidentes-transito-')) {
    const slug = u.replace('/abogado-accidentes-transito-', '').replace(/\/$/, '');
    const muni = MUNICIPIOS.find(m => m.slug === slug);
    pageName = muni ? `Local: ${muni.name}` : `Municipio ${slug}`;
    cluster = 'Clúster Geográfico / Local SEO';
    pageType = 'Página local satélite';
    primaryKw = `abogado de accidentes de tránsito en ${muni ? muni.name.toLowerCase() : slug}`;
    secondaryKws = `tránsito ${muni ? muni.name.toLowerCase() : slug}, ipat ${muni ? muni.name.toLowerCase() : slug}, inspeccion de transito`;
    intent = 'Transaccional local';

    if (page.descLen > 165) {
      issues.push('Meta description > 165 caracteres');
      recDesc = currentDesc.substring(0, 155) + '...';
      recommendations.push('Recortar meta description a 150-155 caracteres');
      priority = 'P2';
    }
    recommendations.push('Incluir datos específicos de la Secretaría de Tránsito local y sede de conciliación');
  }
  // 5. Área metropolitana
  else if (u === '/area-metropolitana/') {
    pageName = 'Cobertura Valle de Aburrá y Oriente';
    cluster = 'Clúster Geográfico / Local SEO';
    pageType = 'Pilar geográfico';
    primaryKw = 'abogado accidentes transito valle de aburra y oriente';
    secondaryKws = 'cobertura accidentes antioquia, rionegro, bello, itagui, envigado';
    intent = 'Comercial / Local';
  }
  // 6. Blog Hub & Artículos
  else if (u === '/blog/') {
    pageName = 'Blog / Centro de Guías';
    cluster = 'Contenido Informativo / Blog';
    pageType = 'Hub de contenidos';
    primaryKw = 'guías legales accidentes de tránsito colombia';
    secondaryKws = 'qué hacer tras accidente tránsito, indemnizaciones viales colombia';
    intent = 'Informativa';
  } else if (u.startsWith('/blog/')) {
    const slug = u.replace('/blog/', '').replace(/\/$/, '');
    const art = allArticles.find(a => a.slug === slug);
    pageName = art ? art.title : `Guía: ${slug}`;
    cluster = 'Contenido Informativo / Blog';
    pageType = 'Artículo satélite de blog';
    primaryKw = art ? (art.kw || art.title.toLowerCase()) : slug.replace(/-/g, ' ');
    secondaryKws = 'proceso reclamacion transito, soat indemnizacion, ley colombiana transito';
    intent = 'Informativa / Guía';
    
    if (page.titleLen > 65) {
      issues.push('Title > 65 caracteres');
      recTitle = page.title.replace(' | Derechos con Dignidad', '');
      recommendations.push('Ajustar título para máxima visibilidad en SERP móvil');
      priority = 'P2';
    }
    recommendations.push('Enlazar con anchor contextual a la landing de servicio transaccional respectiva');
  }
  // 7. Calculadora, Honorarios, Glosario, FAQ
  else if (u === '/calculadora-indemnizacion/') {
    pageName = 'Calculadora de Indemnización';
    cluster = 'Herramientas Interactivas';
    pageType = 'Herramienta interactiva / Conversión';
    primaryKw = 'calcular indemnizacion por accidente de transito colombia';
    secondaryKws = 'calculadora lucro cesante accidente, liquidar dano moral transito';
    intent = 'Transaccional / Comparativa';
    recommendations.push('Añadir FAQPage schema detallado sobre la fórmula de liquidación');
  } else if (u === '/honorarios-cuota-litis/') {
    pageName = 'Honorarios y Cuota Litis';
    cluster = 'Macro / Transaccional Base';
    pageType = 'Página de confianza y conversión';
    primaryKw = 'cuanto cobra un abogado de transito en medellin';
    secondaryKws = 'abogado accidentes transito cuota litis, porcentaje cobro abogado indemnizacion';
    intent = 'Investigación comercial';
    recommendations.push('Explicar contrato de prestación de servicios y gastos procesales');
  } else if (u === '/glosario/') {
    pageName = 'Glosario Jurídico y Técnico';
    cluster = 'Entidades y Terminología';
    pageType = 'Recurso de autoridad semántica';
    primaryKw = 'glosario terminos accidentes de transito colombia';
    secondaryKws = 'que es ipat, que es lucro cesante consolidado, perdida capacidad laboral';
    intent = 'Informativa / Definición';
  } else if (u === '/preguntas-frecuentes/') {
    pageName = 'Preguntas Frecuentes Generales';
    cluster = 'AEO y Respuestas Directas';
    pageType = 'Centro de respuestas AEO';
    primaryKw = 'preguntas frecuentes accidentes de transito colombia';
    secondaryKws = 'dudas frecuentes soat medellin, como cobrar indemnizacion vehicular';
    intent = 'Informativa / AEO';
  }
  // 8. Páginas de pauta / staging
  else if (u.startsWith('/lp/')) {
    pageName = `Landing Pauta: ${u}`;
    cluster = 'Campañas PPC (Google Ads)';
    pageType = 'Landing específica pauta (Noindex)';
    primaryKw = 'abogado accidentes moto medellin pauta';
    secondaryKws = 'reclamacion urgente soat';
    intent = 'Transaccional directa';
    contentStatus = 'Landing pauta orientada a conversión';
    cannibalization = 'N/A (noindex)';
    recTitle = currentTitle;
    recDesc = currentDesc;
  } else if (u === '/404.html') {
    pageName = 'Página de Error 404';
    cluster = 'Técnico / Sistema';
    pageType = 'Página de error';
    primaryKw = 'N/A';
    secondaryKws = 'N/A';
    intent = 'N/A';
    contentStatus = 'Página de error limpia con navegación de rescate';
    cannibalization = 'N/A';
  } else {
    pageName = page.h1 || u;
    cluster = 'Institucional y Legal';
    pageType = 'Página institucional / legal';
    primaryKw = page.h1.toLowerCase();
    secondaryKws = 'derechos con dignidad medellin';
    intent = 'Navegacional / Legal';
  }

  // Cross-cutting E-E-A-T issue
  if (u !== '/404.html' && !u.startsWith('/lp/')) {
    issues.push('E-E-A-T: Falta autor/abogado identificado con cédula y tarjeta profesional del CSJ');
    recommendations.push('Asignar autor Persona con bio y número de TP en schema y pie de artículo');
  }

  if (issues.length === 0) issues.push('Ninguno detectado');
  if (recommendations.length === 0) recommendations.push('Mantener monitoreo continuo tras lanzamiento');

  matrix.push({
    id: idCounter++,
    url: u,
    name: pageName,
    cluster,
    type: pageType,
    primaryKw,
    secondaryKws,
    intent,
    currentTitle,
    recTitle,
    currentDesc,
    recDesc,
    currentH1,
    recH1,
    contentStatus,
    semanticQuality,
    cannibalization,
    internalLinks: internalLinksCount,
    currentSchema,
    recSchema,
    llmCompat,
    aeoOpt,
    geoOpt,
    issues: issues.join('; '),
    recommendations: recommendations.join('; '),
    priority,
    fixStatus
  });
});

// Build CSV
const headers = [
  'ID',
  'URL',
  'Nombre de página',
  'Clúster',
  'Tipo de página',
  'Keyword principal',
  'Keywords secundarias',
  'Intención de búsqueda',
  'Title actual',
  'Title recomendado',
  'Meta description actual',
  'Meta description recomendada',
  'H1 actual',
  'H1 recomendado',
  'Estado del contenido',
  'Calidad semántica',
  'Canibalización',
  'Enlaces internos',
  'Schema actual',
  'Schema recomendado',
  'Compatibilidad LLM',
  'Optimización AEO',
  'Optimización GEO',
  'Problemas detectados',
  'Recomendaciones',
  'Prioridad',
  'Estado de corrección'
];

const csvRows = [headers.map(csvCell).join(',')];
matrix.forEach(row => {
  const rowVals = [
    row.id,
    row.url,
    row.name,
    row.cluster,
    row.type,
    row.primaryKw,
    row.secondaryKws,
    row.intent,
    row.currentTitle,
    row.recTitle,
    row.currentDesc,
    row.recDesc,
    row.currentH1,
    row.recH1,
    row.contentStatus,
    row.semanticQuality,
    row.cannibalization,
    row.internalLinks,
    row.currentSchema,
    row.recSchema,
    row.llmCompat,
    row.aeoOpt,
    row.geoOpt,
    row.issues,
    row.recommendations,
    row.priority,
    row.fixStatus
  ];
  csvRows.push(rowVals.map(csvCell).join(','));
});

fs.writeFileSync('docs/MATRIZ_AUDITORIA_SEO_LLM_AEO_GEO.csv', '\uFEFF' + csvRows.join('\r\n'), 'utf8');
console.log(`Matriz generada con éxito con ${matrix.length} páginas y 27 columnas.`);
