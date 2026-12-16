// Converte as imagens originais em WebP redimensionado.
// Uso: npm run imagens. Fontes ausentes são ignoradas quando a saída já existe,
// o que permite apagar os originais pesados depois da primeira execução.
import { existsSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import sharp from "sharp";

const tarefas = [
  { origem: "src/images/antonio.png", destino: "public/images/avatar.webp", largura: 560 },
  { origem: "src/images/antonio.png", destino: "public/images/avatar-320.webp", largura: 320, fonteAlternativa: "public/images/avatar.webp" },
  { origem: "src/images/starlight2.jpg", destino: "public/images/ceu-estrelado.webp", largura: 1920, qualidade: 60 },
  { origem: "src/images/10030610.png", destino: "src/assets/servicos-modelo.webp", altura: 820 },
  { origem: "src/images/site.png", destino: "src/assets/icone-site.webp", largura: 128 },
  { origem: "src/images/design.png", destino: "src/assets/icone-design.webp", largura: 128 },
  { origem: "src/images/app.png", destino: "src/assets/icone-app.webp", largura: 128 },
  { origem: "src/images/logoCvtrsy.png", destino: "src/assets/logo-cvtrsy.webp", largura: 160 },
  // Prints de página inteira: recorta o topo (proporção 16:10) para o card do projeto.
  ...["citsmart", "transparencia", "sinajuve", "idjovem", "aprimora"].map((nome) => ({
    origem: `public/images/${nome}.png`,
    destino: `public/images/${nome}.webp`,
    recorteTopo: { largura: 960, altura: 600 },
  })),
];

async function processar({ origem, destino, largura, altura, qualidade = 75, recorteTopo, fonteAlternativa }) {
  if (!existsSync(origem) && fonteAlternativa && existsSync(fonteAlternativa) && !existsSync(destino)) {
    origem = fonteAlternativa;
  }
  if (!existsSync(origem)) {
    if (existsSync(destino)) return console.log(`ignorado (já gerado): ${destino}`);
    throw new Error(`Imagem de origem não encontrada: ${origem}`);
  }
  mkdirSync(dirname(destino), { recursive: true });

  let imagem = sharp(origem);
  if (recorteTopo) {
    imagem = imagem.resize(recorteTopo.largura, recorteTopo.altura, { fit: "cover", position: "top" });
  } else {
    imagem = imagem.resize({ width: largura, height: altura, withoutEnlargement: true });
  }
  const info = await imagem.webp({ quality: qualidade, effort: 6 }).toFile(destino);
  console.log(`${destino}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}

async function gerarImagemOpenGraph() {
  const destino = "public/og-image.png";
  const avatar = "public/images/avatar.webp";
  if (!existsSync(avatar)) return;

  const texto = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#000000"/>
      <text x="80" y="290" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="700" fill="#70FF00">&lt; Antonio Vieira /&gt;</text>
      <text x="80" y="370" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#F5F5F5">Desenvolvedor Full Stack</text>
      <text x="80" y="420" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#9A9AA3">Java · Spring Boot · React · PostgreSQL</text>
    </svg>`);
  const foto = await sharp(avatar).resize(420, 420).toBuffer();

  await sharp(texto)
    .composite([{ input: foto, left: 740, top: 105 }])
    .png({ compressionLevel: 9, palette: true })
    .toFile(destino);
  console.log(`${destino}  1200x630`);
}

for (const tarefa of tarefas) {
  await processar(tarefa);
}
await gerarImagemOpenGraph();
