import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const xmlPath = path.join(__dirname, 'recursos/66_8283.xml');
const xmlContent = fs.readFileSync(xmlPath, 'utf8');

function decodeEntities(str) {
  return str.replace(/&#(\d+);/g, (match, dec) => String.fromCharCode(dec));
}

const blocks = xmlContent.split(/<\/?r>/);
const entities = [];
let id = 1;

for (const block of blocks) {
  if (!block.trim()) continue;
  
  const isArticle = block.includes('<article');
  const isInproceedings = block.includes('<inproceedings');
  
  if (!isArticle && !isInproceedings) continue;
  
  const type = isArticle ? 'ArticuloJournal' : 'ArticuloConferencia';
  
  const keyMatch = block.match(/key="([^"]+)"/);
  if (!keyMatch) continue;
  const fullKey = keyMatch[1];
  const shortKey = fullKey.replace(/\//g, '_');
  
  const titleMatch = block.match(/<title>([^<]+)<\/title>/);
  if (!titleMatch) continue;
  let title = decodeEntities(titleMatch[1].trim());
  if (title.endsWith('.')) {
    title = title.slice(0, -1);
  }
  
  const yearMatch = block.match(/<year>(\d+)<\/year>/);
  if (!yearMatch) continue;
  const year = parseInt(yearMatch[1], 10);
  
  const authorRegex = /<author[^>]*>([^<]+)<\/author>/g;
  const authors = [];
  let authorMatch;
  while ((authorMatch = authorRegex.exec(block)) !== null) {
    authors.push(decodeEntities(authorMatch[1].trim()));
  }
  
  let venue = '';
  if (isArticle) {
    const journalMatch = block.match(/<journal>([^<]+)<\/journal>/);
    if (journalMatch) {
      venue = decodeEntities(journalMatch[1].trim());
    }
  } else {
    const booktitleMatch = block.match(/<booktitle>([^<]+)<\/booktitle>/);
    if (booktitleMatch) {
      venue = decodeEntities(booktitleMatch[1].trim());
    }
  }
  
  let volume = '';
  if (isArticle) {
    const volumeMatch = block.match(/<volume>([^<]+)<\/volume>/);
    const numberMatch = block.match(/<number>([^<]+)<\/number>/);
    const volStr = volumeMatch ? volumeMatch[1].trim() : '';
    const numStr = numberMatch ? numberMatch[1].trim() : '';
    if (volStr && numStr) {
      volume = `${volStr}(${numStr})`;
    } else if (volStr) {
      volume = volStr;
    }
  }
  
  const pagesMatch = block.match(/<pages>([^<]+)<\/pages>/);
  const pages = pagesMatch ? pagesMatch[1].trim() : '';
  
  entities.push({
    id: id++,
    type,
    title,
    author: authors.join(', '),
    venue,
    year,
    volume,
    pages,
    key: shortKey
  });
}

// Sort by year descending
entities.sort((a, b) => b.year - a.year);

// Re-assign ids sequentially starting at 1
entities.forEach((entity, index) => {
  entity.id = index + 1;
});

// Take top 25 recent publications to populate data.json
const selectedEntities = entities.slice(0, 25);

const dataJson = {
  entities: selectedEntities,
  classes: [
    "ArticuloJournal",
    "ArticuloConferencia",
    "Autor",
    "RevistaConferencia"
  ],
  properties: [
    "titulo",
    "autor",
    "venue",
    "año",
    "volumen",
    "paginas",
    "key"
  ]
};

const outputPath = path.join(__dirname, 'data.json');
fs.writeFileSync(outputPath, JSON.stringify(dataJson, null, 2), 'utf8');
console.log(`Successfully written ${selectedEntities.length} entities to data.json`);
