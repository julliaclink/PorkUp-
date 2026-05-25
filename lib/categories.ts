export interface CategoryConfig {
  name: string;
  icon: string;
  color: string;
  keywords: string[];
}

export const DEFAULT_CATEGORIES: CategoryConfig[] = [
  {
    name: "Alimentação",
    icon: "utensils",
    color: "#BA7517",
    keywords: [
      "ifood", "rappi", "delivery", "restaurante", "lanche", "pizza", "sushi",
      "açaí", "padaria", "supermercado", "mercado", "carrefour", "pão de açúcar",
      "extra", "hortifruti", "feira", "hamburguer", "burger", "comida", "almoço",
      "janta", "café", "sorveteria", "bakery", "grocery",
    ],
  },
  {
    name: "Transporte",
    icon: "car",
    color: "#185FA5",
    keywords: [
      "uber", "99", "cabify", "taxi", "táxi", "ônibus", "metrô", "metro",
      "trem", "passagem", "combustível", "gasolina", "etanol", "estacionamento",
      "pedágio", "bike", "scooter", "99pop", "blablacar", "transporte",
    ],
  },
  {
    name: "Lazer",
    icon: "gamepad-2",
    color: "#993556",
    keywords: [
      "netflix", "spotify", "disney", "amazon prime", "hbo", "paramount",
      "cinema", "teatro", "show", "festa", "bar", "balada", "happy hour",
      "jogo", "game", "steam", "playstation", "xbox", "switch", "parque",
      "museu", "stand-up", "evento", "ingresso", "entretenimento",
    ],
  },
  {
    name: "Saúde",
    icon: "heart-pulse",
    color: "#3B6D11",
    keywords: [
      "farmácia", "farmacia", "drogaria", "remédio", "remedio", "medicamento",
      "hospital", "clínica", "clinica", "médico", "medico", "dentista",
      "psicólogo", "psicologo", "terapeuta", "academia", "gym", "fitness",
      "pilates", "yoga", "natação", "exame", "laboratório", "laboratorio",
      "plano de saúde", "vitamina", "suplemento",
    ],
  },
  {
    name: "Moradia",
    icon: "home",
    color: "#534AB7",
    keywords: [
      "aluguel", "condomínio", "condominio", "iptu", "água", "agua", "luz",
      "energia", "gás", "gas", "internet", "telefone", "tv a cabo", "seguro",
      "manutenção", "manutencao", "reforma", "móveis", "moveis", "eletrodoméstico",
      "conta de", "celular",
    ],
  },
  {
    name: "Educação",
    icon: "book",
    color: "#0F6E56",
    keywords: [
      "escola", "faculdade", "universidade", "curso", "udemy", "coursera",
      "alura", "dio", "rocketseat", "livro", "material escolar", "mensalidade",
      "matrícula", "certificação", "workshop", "palestra", "treinamento",
      "inglês", "ingles", "idioma",
    ],
  },
  {
    name: "Receita",
    icon: "trending-up",
    color: "#3B6D11",
    keywords: [
      "salário", "salario", "freelance", "freela", "bônus", "bonus",
      "reembolso", "dividendo", "rendimento", "renda", "pagamento", "pix recebido",
      "venda", "comissão", "comissao", "13o", "décimo terceiro",
    ],
  },
];

export function categorizeByKeyword(description: string): string {
  const lower = description.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  for (const category of DEFAULT_CATEGORIES) {
    const normalizedKeywords = category.keywords.map((k) =>
      k.normalize("NFD").replace(/[̀-ͯ]/g, "")
    );
    if (normalizedKeywords.some((keyword) => lower.includes(keyword))) {
      return category.name;
    }
  }

  return "Outros";
}

export function getCategoryConfig(name: string): CategoryConfig {
  return (
    DEFAULT_CATEGORIES.find((c) => c.name === name) || {
      name: "Outros",
      icon: "circle-dot",
      color: "#5F5E5A",
      keywords: [],
    }
  );
}

export function getCategoryColor(name: string): string {
  return getCategoryConfig(name).color;
}

export function getCategoryIcon(name: string): string {
  return getCategoryConfig(name).icon;
}

export const ALL_CATEGORY_NAMES = [
  "Alimentação",
  "Transporte",
  "Lazer",
  "Saúde",
  "Moradia",
  "Educação",
  "Receita",
  "Outros",
];
