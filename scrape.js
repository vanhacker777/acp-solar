const scrape = require('website-scraper').default;

const options = {
  urls: ['https://acp-solar.com/'],
  directory: './plesk-clone',
  recursive: true,
  maxRecursiveDepth: 1, // keep it simple, level 1 (home and direct links)
  filenameGenerator: 'bySiteStructure',
};

console.log("Iniciando el clonado. Esto puede tardar un poco...");

scrape(options).then((result) => {
    console.log("Clonado completado exitosamente en ./plesk-clone");
}).catch((err) => {
    console.error("Ocurrió un error al clonar", err);
});
