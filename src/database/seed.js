import { Lesson, Rule, History, Category, Article } from "../models/index.js";

export default async function seed() {
  if (await Category.count() === 0) {
    const [news, tips, culture] = await Promise.all([
      Category.create({ name: "Notícias" }),
      Category.create({ name: "Dicas" }),
      Category.create({ name: "Cultura" }),
    ]);
    await Article.bulkCreate([
      { title:"Golfe em Ascensão em Moçambique",
        content:"### Crescimento\nClubes relatam novos jogadores e torneios escolares.",
        author:"Redação", category_id: news.id,
        image_url:"https://images.unsplash.com/photo-1502877338535-766e1452684a",
        tags:"noticias,moçambique,golfe", views:258, likes:44
      },
      { title:"Como escolher seu primeiro taco",
        content:"### Essencial\nComece por ferro 7, 9, wedge e putter.",
        author:"Equipe", category_id: tips.id,
        image_url:"https://images.unsplash.com/photo-1617284716071-3c1f79c84d76",
        tags:"dicas,iniciantes,tacos", views:321, likes:60
      },
      { title:"A história do golfe na África",
        content:"### Origens\nDo século XIX aos torneios modernos.",
        author:"Arquivo", category_id: culture.id,
        image_url:"https://images.unsplash.com/photo-1591200889934-4e31c9b3fdf9",
        tags:"cultura,africa,historia", views:412, likes:91
      }
    ]);
  }

  if (await Lesson.count() === 0) {
    await Lesson.bulkCreate([
      { title:"Postura e Grip Básico", level:"iniciante",
        content:"### Postura\nPés paralelos, joelhos flexionados.\n### Grip\nInterlock, overlap ou baseball.",
        image_url:"https://images.unsplash.com/photo-1591200889934-4e31c9b3fdf9",
        tags:"iniciante,postura,grip", views:640, likes:120 },
      { title:"Controle de Distância", level:"intermediario",
        content:"### Ritmo\nCadência constante, swings 50/75/100%.",
        image_url:"https://images.unsplash.com/photo-1518187960709-1c1fdd6b7043",
        tags:"intermediario,distancia,controle", views:530, likes:90 },
      { title:"Etiqueta no Campo", level:"curioso",
        content:"### Respeito\nSilêncio no swing alheio e reparar divots.",
        image_url:"https://images.unsplash.com/photo-1593079831268-3381b0db4a77",
        tags:"regras,etiqueta", views:720, likes:140 }
    ]);
  }

  if (await Rule.count() === 0) {
    await Rule.bulkCreate([
      { title:"Pontuação Básica", description:"Par é a referência; birdie (−1), bogey (+1)." },
      { title:"Bunker e Hazard", description:"Sem tocar a areia antes da tacada; drop com penalidade." }
    ]);
  }

  if (await History.count() === 0) {
    await History.bulkCreate([
      { title:"Origens do Golfe", content:"Escócia (séc. XV); St Andrews é o berço.", image_url:"https://images.unsplash.com/photo-1520975698519-59b50b1e5b43" },
      { title:"O Golfe no Século XXI", content:"Mais global e técnico; retorno às Olimpíadas.", image_url:"https://images.unsplash.com/photo-1502877338535-766e1452684a" }
    ]);
  }
}
