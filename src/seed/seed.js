import { Lesson, Rule, History, Category, Article } from "../models/index.js";

export default async function seed() {
  console.log("🌱 Carregando dados completos e visuais da Revista de Golfe...");

  if (await Category.count() === 0) {
    const [news, tips, culture] = await Promise.all([
      Category.create({ name: "Notícias" }),
      Category.create({ name: "Dicas" }),
      Category.create({ name: "Cultura" }),
    ]);

    await Article.bulkCreate([
      {
        title: "Golfe em Ascensão em Moçambique",
        content: `
### O renascimento esportivo
O golfe está florescendo em Moçambique. Clubes locais relatam crescimento expressivo, motivado por jovens entusiastas e novas competições escolares.

### Investimentos e inclusão
A Federação Moçambicana de Golfe anunciou planos para construir três novos campos até 2026, com foco em acessibilidade e turismo.`,
        author: "Redação",
        category_id: news.id,
        image_url: "https://images.unsplash.com/photo-1502877338535-766e1452684a",
        tags: "noticias,moçambique,golfe,esporte",
        views: 258,
        likes: 44,
      },
      {
        title: "Como Escolher Seu Primeiro Taco",
        content: `
### Ferramenta essencial
O taco certo é a alma do seu jogo. Iniciantes devem priorizar conforto e controle, não potência.

- Madeiras: para tacadas longas.
- Ferros: intermediárias.
- Putter: finalização.

Evite conjuntos caros logo no início; comece com o essencial.`,
        author: "Equipe Técnica",
        category_id: tips.id,
        image_url: "https://images.unsplash.com/photo-1617284716071-3c1f79c84d76",
        tags: "dicas,tacos,iniciantes",
        views: 321,
        likes: 60,
      },
      {
        title: "A História do Golfe na África",
        content: `
### Raízes profundas
O golfe chegou ao continente no século XIX, trazido por colonizadores britânicos.

### Um símbolo de progresso
Hoje, o esporte representa elegância, técnica e equilíbrio mental. Grandes nomes africanos vêm surgindo em torneios internacionais.`,
        author: "Arquivo Histórico",
        category_id: culture.id,
        image_url: "https://images.unsplash.com/photo-1591200889934-4e31c9b3fdf9",
        tags: "cultura,africa,historia",
        views: 412,
        likes: 91,
      },
      {
        title: "Golfe Feminino em Alta",
        content: `
### Quebrando barreiras
Mulheres estão dominando os campos e inspirando novas gerações. O golfe feminino cresce 50% ao ano em Moçambique.

### Representatividade
Clubes locais oferecem bolsas e treinos gratuitos para meninas entre 10 e 18 anos.`,
        author: "Joana Matola",
        category_id: news.id,
        image_url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7",
        tags: "mulheres,golfe,inclusao,noticias",
        views: 186,
        likes: 70,
      },
    ]);
  }

  if (await Lesson.count() === 0) {
    await Lesson.bulkCreate([
      {
        title: "Postura e Grip Básico",
        level: "iniciante",
        content: `
### Fundamento do swing
A postura correta é essencial: coluna ereta, joelhos flexionados e olhar fixo na bola.

### Empunhadura
Experimente grips interlock ou overlap e sinta qual dá mais controle.`,
        image_url: "https://images.unsplash.com/photo-1591200889934-4e31c9b3fdf9",
        tags: "iniciante,tecnica,postura",
        views: 640,
        likes: 120,
      },
      {
        title: "Controle de Distância",
        level: "intermediario",
        content: `
### O segredo do ritmo
Não é sobre força — é sobre tempo. Domine a aceleração constante até o impacto.`,
        image_url: "https://images.unsplash.com/photo-1518187960709-1c1fdd6b7043",
        tags: "intermediario,controle,distancia",
        views: 530,
        likes: 90,
      },
      {
        title: "Etiqueta no Campo",
        level: "curioso",
        content: `
### Educação é parte do jogo
O respeito e o silêncio são regras de ouro no golfe.`,
        image_url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77",
        tags: "regras,etiqueta,golfe",
        views: 720,
        likes: 140,
      },
    ]);
  }

  if (await Rule.count() === 0) {
    await Rule.bulkCreate([
      {
        title: "Pontuação Básica",
        description:
          "Cada buraco tem um par definido. Birdie significa uma tacada a menos, Bogey uma a mais. O objetivo é terminar o percurso com o menor número possível.",
      },
      {
        title: "Bunker e Hazard",
        description:
          "Nunca encoste o taco antes da tacada em áreas de areia. Em hazards (água), o drop deve respeitar o ponto de entrada da bola com penalidade de uma tacada.",
      },
    ]);
  }

  if (await History.count() === 0) {
    await History.bulkCreate([
      {
        title: "Origens do Golfe",
        content:
          "O golfe moderno nasceu na Escócia no século XV. O campo de St Andrews é reconhecido como o berço do esporte.",
        image_url:
          "https://images.unsplash.com/photo-1520975698519-59b50b1e5b43",
      },
      {
        title: "O Golfe no Século XXI",
        content:
          "Com o avanço das transmissões e tecnologia, o esporte tornou-se global. Hoje é símbolo de paciência, precisão e elegância competitiva.",
        image_url:
          "https://images.unsplash.com/photo-1502877338535-766e1452684a",
      },
    ]);
  }

  console.log("✅ Dados visuais carregados com sucesso!");
}
