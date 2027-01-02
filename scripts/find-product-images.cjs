
const fs = require('fs');
const path = require('path');

const SOURCE = path.join(__dirname, '../src/lib/pg-store.ts');
const OUTPUT = path.join(__dirname, '../reports/commons-candidates.json');

const START_ID = 12;
const LIMIT = 10;

function getProducts() {
  const source = fs.readFileSync(SOURCE, 'utf8');
  const lines = source.split(/\r?\n/);
  const products = [];
  let section = '';

  for (const line of lines) {
    const sectionMatch = line.match(/^\s*\['([^']+)',\s*'[^']+',\s*`/);

    if (sectionMatch) {
      section = sectionMatch[1];
      continue;
    }

    const match = line.match(/^\s*(\d+)\|([^|]+)\|(\d+)/);

    if (match) {
      products.push({
        id: `pg${match[1]}`,
        section,
        name: match[2].trim(),
        price: Number(match[3])
      });
    }
  }

  return products;
}

async function searchCommons(product) {
  const query = product.name
    .replace(/\b\d+\s*(g|kg|ml|l)\b/gi, '')
    .replace(/\b(sachet|tin|refill|pack|combo)\b/gi, '')
    .trim();

  const url = new URL('https://commons.wikimedia.org/w/api.php');

  url.searchParams.set('action', 'query');
  url.searchParams.set('generator', 'search');
  url.searchParams.set('gsrsearch', query);
  url.searchParams.set('gsrnamespace', '6');
  url.searchParams.set('gsrlimit', '8');
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|extmetadata');
  url.searchParams.set('iiurlwidth', '600');
  url.searchParams.set('format', 'json');
  url.searchParams.set('origin', '*');

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'PGMartImageResearch/1.0 (product catalogue)'
    }
  });

  if (!response.ok) {
    throw new Error(`Wikimedia HTTP ${response.status}`);
  }

  const data = await response.json();

  return Object.values(data.query?.pages || {}).map(page => {
    const info = page.imageinfo?.[0] || {};
    const meta = info.extmetadata || {};

    return {
      title: page.title,
      imageUrl: info.thumburl || info.url || '',
      sourcePage: info.descriptionurl || '',
      license: meta.LicenseShortName?.value || 'Check license',
      artist: meta.Artist?.value || 'Not listed',
      description: meta.ImageDescription?.value || '',
    };
  }).filter(item => item.imageUrl);
}

async function main() {
  const products = getProducts().filter(product => {
    const number = Number(product.id.replace('pg', ''));
    return number >= START_ID && number < START_ID + LIMIT;
  });

  const results = [];

  for (const product of products) {
    console.log(`Searching ${product.id}: ${product.name}`);

    try {
      const candidates = await searchCommons(product);

      results.push({ ...product, candidates });

      console.log(`Found ${candidates.length} candidates.`);
    } catch (error) {
      results.push({
        ...product,
        candidates: [],
        error: error.message
      });

      console.log(`Search failed: ${error.message}`);
    }

    await new Promise(resolve => setTimeout(resolve, 1500));
  }

  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, JSON.stringify(results, null, 2));

  console.log('\nSearch finished.');
  console.log(`Saved results to: ${OUTPUT}`);
  console.log('No images were downloaded.');
}

main();
