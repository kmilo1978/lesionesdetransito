import fs from 'fs';
import path from 'path';

function walk(dir) {
  let res = [];
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) res = res.concat(walk(full));
    else if (f.endsWith('.html')) res.push(full);
  });
  return res;
}

const htmlFiles = walk('dist');
console.log('Total HTML files found in dist:', htmlFiles.length);

const results = [];
let totalWords = 0;
let missingAltCount = 0;
let pagesWithSkips = 0;
let pagesWithoutCanonical = 0;
let pagesNoindex = 0;
let schemaTypesCount = {};
let wordsDistribution = { '<500': 0, '500-1000': 0, '1000-2000': 0, '>2000': 0 };

htmlFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const relPath = file.replace(/\\/g, '/').replace(/^dist/, '');
  const url = relPath.replace(/\/index\.html$/, '/').replace(/^\/?/, '/');
  
  // Title
  const tm = content.match(/<title>([^<]*)<\/title>/i);
  const title = tm ? tm[1].trim() : '';
  
  // Meta description
  const dm = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  const desc = dm ? dm[1].trim() : '';
  
  // Robots
  const rm = content.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
  const robots = rm ? rm[1].trim() : 'index, follow';
  if (robots.includes('noindex')) pagesNoindex++;
  
  // Canonical
  const cm = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);
  const canonical = cm ? cm[1].trim() : '';
  if (!canonical && !robots.includes('noindex')) pagesWithoutCanonical++;
  
  // H1
  const h1s = [...content.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  
  // Headings hierarchy
  const headings = [...content.matchAll(/<h([1-6])[^>]*>/gi)].map(m => parseInt(m[1]));
  let hasSkip = false;
  for (let i = 0; i < headings.length - 1; i++) {
    if (headings[i+1] > headings[i] + 1) {
      hasSkip = true;
      break;
    }
  }
  if (hasSkip) pagesWithSkips++;
  
  // Word count (clean visible text)
  const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyText = (bodyMatch ? bodyMatch[1] : content)
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = bodyText ? bodyText.split(' ').length : 0;
  totalWords += words;
  
  if (words < 500) wordsDistribution['<500']++;
  else if (words < 1000) wordsDistribution['500-1000']++;
  else if (words < 2000) wordsDistribution['1000-2000']++;
  else wordsDistribution['>2000']++;
  
  // Schema.org
  const scripts = [...content.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi)];
  let schemas = [];
  scripts.forEach(s => {
    try {
      const data = JSON.parse(s[1]);
      if (Array.isArray(data)) {
        data.forEach(item => { if (item['@type']) schemas.push(item['@type']); });
      } else if (data['@type']) {
        schemas.push(data['@type']);
      }
    } catch (e) {
      schemas.push('INVALID_JSON');
    }
  });
  schemas.forEach(st => { schemaTypesCount[st] = (schemaTypesCount[st] || 0) + 1; });
  
  // Images
  const imgs = [...content.matchAll(/<img\s+([^>]*?)>/gi)];
  let imgsWithoutAlt = 0;
  imgs.forEach(im => {
    if (!im[1].includes('alt=') || im[1].includes('alt=""') || im[1].includes("alt=''")) {
      imgsWithoutAlt++;
    }
  });
  missingAltCount += imgsWithoutAlt;
  
  // Internal and external links
  const internalLinks = [...content.matchAll(/href=["'](\/[^"']*|https:\/\/indemnizavial\.co[^"']*)["']/gi)].length;
  const externalLinks = [...content.matchAll(/href=["'](https?:\/\/(?!indemnizavial\.co)[^"']*)["']/gi)].length;
  
  // AEO / LLM markers
  const hasAnswerBox = content.includes('data-respuesta') || content.includes('Respuesta rápida');
  const hasFaq = content.includes('itemscope itemtype="https://schema.org/Question"') || content.includes('class="faq') || content.includes('FAQPage');
  const hasTable = content.includes('<table');
  const hasGlossary = content.includes('/glosario/');
  
  results.push({
    file,
    url,
    title,
    titleLen: title.length,
    desc,
    descLen: desc.length,
    h1: h1s.join(' | '),
    h1Count: h1s.length,
    hasSkip,
    words,
    robots,
    canonical,
    schemas,
    internalLinks,
    externalLinks,
    hasAnswerBox,
    hasFaq,
    hasTable,
    hasGlossary
  });
});

console.log('--- RESUMEN GLOBAL DE LA AUDITORÍA ---');
console.log('Total páginas:', results.length);
console.log('Promedio de palabras por página:', Math.round(totalWords / htmlFiles.length));
console.log('Distribución de palabras:', wordsDistribution);
console.log('Páginas con noindex:', pagesNoindex);
console.log('Páginas indexables sin canonical:', pagesWithoutCanonical);
console.log('Páginas con saltos en jerarquía de encabezados (skip):', pagesWithSkips);
console.log('Imágenes sin ALT o con ALT vacío:', missingAltCount);
console.log('Esquemas Schema.org detectados:', schemaTypesCount);

// Save results to json for detailed analysis
fs.writeFileSync('docs/audit_results_raw.json', JSON.stringify(results, null, 2));
console.log('Detalle guardado en docs/audit_results_raw.json');
