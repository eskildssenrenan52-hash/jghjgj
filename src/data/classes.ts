import tankImg from "@/assets/class-tank.png";
import damageImg from "@/assets/class-damage.png";
import assassinImg from "@/assets/class-assassin.png";
import supportImg from "@/assets/class-support.png";
import marksmanImg from "@/assets/class-marksman.png";
import controllerImg from "@/assets/class-controller.png";

export type Rarity = "Comum" | "Raro" | "Épico" | "Lendário" | "Mítico";

export interface Attack {
  name: string;
  description: string;
  damage: string;
  cooldown: string;
}

export interface Ability {
  name: string;
  description: string;
  type: "Passiva" | "Ativa" | "Definitiva";
  demo: string; // short demo / how it would play
}

export interface GameClass {
  slug: string;
  name: string;
  title: string;
  role: string;
  rarity: Rarity;
  rarityColor: string; // hex
  cardGradient: [string, string]; // top, bottom
  accent: string;
  bgGlow: string;
  image: string;
  lore: string;
  stats: {
    health: number;
    attack: number;
    speed: number;
    defense: number;
    range: number;
    skill: number;
  };
  power: number;
  trophies: number;
  attacks: Attack[];
  abilities: Ability[];
  super: { name: string; description: string; demo: string };
}

export const CLASSES: GameClass[] = [
  {
    slug: "guardian",
    name: "GUARDIÃO",
    title: "MURO DE FERRO",
    role: "TANQUE",
    rarity: "Épico",
    rarityColor: "#a855f7",
    cardGradient: ["#3b82f6", "#1e3a8a"],
    accent: "#60a5fa",
    bgGlow: "#1e40af",
    image: tankImg,
    lore: "Forjado nas guerras do norte, o Guardião jurou nunca recuar. Sua armadura carrega as marcas de mil batalhas e seu escudo já parou avalanches inteiras. Diz a lenda que ele dormiu em pé por sete anos esperando o inimigo voltar.",
    stats: { health: 9, attack: 5, speed: 3, defense: 10, range: 3, skill: 6 },
    power: 11,
    trophies: 824,
    attacks: [
      {
        name: "Golpe de Aço",
        description: "Investida frontal com o ombro reforçado que empurra inimigos para trás.",
        damage: "1.200",
        cooldown: "0.8s",
      },
      {
        name: "Martelo do Juízo",
        description: "Ergue o martelo gigante e desce em uma área circular, causando dano em todos próximos.",
        damage: "2.400",
        cooldown: "3.5s",
      },
    ],
    abilities: [
      {
        name: "Pele de Pedra",
        type: "Passiva",
        description: "Reduz em 25% todo dano recebido quando a vida está abaixo de 40%.",
        demo: "Quando entra em perigo, brilha em azul e ignora golpes pesados.",
      },
      {
        name: "Parede Viva",
        type: "Ativa",
        description: "Crava o escudo no chão criando uma barreira que bloqueia projéteis por 4s.",
        demo: "Aliados se escondem atrás dele para se curar com segurança.",
      },
    ],
    super: {
      name: "FORTALEZA INVICTA",
      description: "Cria uma cúpula de aço gigante que protege todos os aliados dentro dela por 6 segundos.",
      demo: "A equipe inteira se reúne na cúpula enquanto inimigos batem em vão do lado de fora.",
    },
  },
  {
    slug: "ranger",
    name: "PISTOLEIRO",
    title: "GATILHO RÁPIDO",
    role: "ATIRADOR",
    rarity: "Raro",
    rarityColor: "#f97316",
    cardGradient: ["#ef4444", "#7f1d1d"],
    accent: "#fb923c",
    bgGlow: "#b91c1c",
    image: damageImg,
    lore: "Foragido do deserto de cinzas, troca chumbo por respeito. Cada bala que ele atira leva o nome de um traidor. Ninguém viu ele recarregar — alguns juram que ele simplesmente nunca erra.",
    stats: { health: 5, attack: 9, speed: 8, defense: 4, range: 7, skill: 8 },
    power: 9,
    trophies: 612,
    attacks: [
      {
        name: "Rajada Dupla",
        description: "Atira com as duas pistolas em sequência rápida, com leve dispersão.",
        damage: "6 x 320",
        cooldown: "0.5s",
      },
      {
        name: "Tiro Certeiro",
        description: "Mira por meio segundo e dispara uma bala perfurante que atravessa inimigos.",
        damage: "1.800",
        cooldown: "2.0s",
      },
    ],
    abilities: [
      {
        name: "Mãos Quentes",
        type: "Passiva",
        description: "Cada acerto consecutivo aumenta a cadência de tiro em 5%, até 30%.",
        demo: "Quanto mais ele atira, mais rápido fica — vira uma metralhadora ambulante.",
      },
      {
        name: "Rolar e Atirar",
        type: "Ativa",
        description: "Faz uma cambalhota recarregando instantaneamente e ganhando 1s de invencibilidade.",
        demo: "Esquiva de granadas com estilo e já volta atirando.",
      },
    ],
    super: {
      name: "CHUVA DE CHUMBO",
      description: "Saca as duas pistolas e dispara 24 balas em leque, cobrindo toda a frente.",
      demo: "Tudo na linha de tiro vira poeira em um segundo de cinema.",
    },
  },
  {
    slug: "shadow",
    name: "LÂMINA",
    title: "SOMBRA SILENCIOSA",
    role: "ASSASSINO",
    rarity: "Lendário",
    rarityColor: "#fbbf24",
    cardGradient: ["#a855f7", "#3b0764"],
    accent: "#c084fc",
    bgGlow: "#6b21a8",
    image: assassinImg,
    lore: "Treinada desde criança no clã da Lua Roxa, Lâmina vê no escuro como gato e se move como vento. Seus alvos só percebem que ela esteve ali quando já estão caindo.",
    stats: { health: 4, attack: 10, speed: 10, defense: 3, range: 2, skill: 10 },
    power: 10,
    trophies: 1450,
    attacks: [
      {
        name: "Corte Cruzado",
        description: "Dois ataques rápidos com as adagas gêmeas, o segundo causa sangramento.",
        damage: "2 x 540",
        cooldown: "0.4s",
      },
      {
        name: "Adaga Lançada",
        description: "Arremessa uma adaga à distância que marca o inimigo por 3s.",
        damage: "900",
        cooldown: "1.8s",
      },
    ],
    abilities: [
      {
        name: "Passos de Sombra",
        type: "Passiva",
        description: "Fica invisível por 1.5s ao sair do campo de visão dos inimigos.",
        demo: "Some atrás de um arbusto e reaparece nas costas do inimigo.",
      },
      {
        name: "Teletransporte",
        type: "Ativa",
        description: "Pula para qualquer inimigo marcado em até 8 metros de distância.",
        demo: "Marca o sniper inimigo, pisca para perto e elimina antes que ele atire.",
      },
    ],
    super: {
      name: "DANÇA DAS LÂMINAS",
      description: "Gira em alta velocidade cortando todos os inimigos próximos por 2 segundos.",
      demo: "Entra no meio do time inimigo e sai do outro lado com a tela cheia de eliminações.",
    },
  },
  {
    slug: "oracle",
    name: "ORÁCULO",
    title: "LUZ DA AURORA",
    role: "SUPORTE",
    rarity: "Épico",
    rarityColor: "#a855f7",
    cardGradient: ["#22c55e", "#14532d"],
    accent: "#4ade80",
    bgGlow: "#15803d",
    image: supportImg,
    lore: "A última herdeira do bosque de cristal. Conversa com plantas, lê o futuro nas folhas e tem um coração tão grande que cura inimigos por engano às vezes.",
    stats: { health: 6, attack: 4, speed: 6, defense: 5, range: 8, skill: 9 },
    power: 10,
    trophies: 980,
    attacks: [
      {
        name: "Faísca Verde",
        description: "Lança três faíscas que perseguem o inimigo mais próximo.",
        damage: "3 x 280",
        cooldown: "0.9s",
      },
      {
        name: "Bênção do Cajado",
        description: "Toca um aliado curando 1.500 de vida instantâneo.",
        damage: "Cura",
        cooldown: "2.5s",
      },
    ],
    abilities: [
      {
        name: "Aura Vital",
        type: "Passiva",
        description: "Aliados próximos regeneram 80 de vida por segundo.",
        demo: "Onde ela passa, o time recupera vida sozinho durante a briga.",
      },
      {
        name: "Raízes Protetoras",
        type: "Ativa",
        description: "Cria um círculo de raízes que prende inimigos e cura aliados dentro.",
        demo: "Trava o assassino inimigo no chão enquanto cura o tanque do time.",
      },
    ],
    super: {
      name: "FLORESCER ETERNO",
      description: "Invoca uma árvore mágica que cura todos os aliados em uma grande área por 5s.",
      demo: "O time inteiro fica em volta da árvore e recupera vida cheia em segundos.",
    },
  },
  {
    slug: "sniper",
    name: "FRANCO",
    title: "OLHO DE ÁGUIA",
    role: "FRANCO-ATIRADOR",
    rarity: "Raro",
    rarityColor: "#f97316",
    cardGradient: ["#eab308", "#713f12"],
    accent: "#facc15",
    bgGlow: "#854d0e",
    image: marksmanImg,
    lore: "Vinte anos numa colina, esperando o tiro certo. Franco não fala muito, mas a mira dele diz tudo. Atirou na própria sombra uma vez só pra praticar.",
    stats: { health: 4, attack: 10, speed: 4, defense: 3, range: 10, skill: 8 },
    power: 9,
    trophies: 745,
    attacks: [
      {
        name: "Tiro Longo",
        description: "Dispara um projétil de altíssimo alcance e velocidade.",
        damage: "1.600",
        cooldown: "1.2s",
      },
      {
        name: "Bala Perfurante",
        description: "Bala carregada que atravessa todos os inimigos em linha.",
        damage: "2.200",
        cooldown: "3.0s",
      },
    ],
    abilities: [
      {
        name: "Foco Total",
        type: "Passiva",
        description: "Dano aumenta em 50% contra inimigos a mais de 8 metros.",
        demo: "Quanto mais longe, mais letal — vira execução pura.",
      },
      {
        name: "Marca de Caça",
        type: "Ativa",
        description: "Marca um inimigo na mira; o próximo tiro causa crítico garantido.",
        demo: "Aponta no chefe inimigo e elimina em uma bala antes dele atravessar o mapa.",
      },
    ],
    super: {
      name: "DISPARO DA MORTE",
      description: "Carrega uma única bala que atravessa o mapa inteiro causando dano colossal.",
      demo: "Mira de um lado do mapa, atira, e o inimigo do outro lado simplesmente cai.",
    },
  },
  {
    slug: "mystic",
    name: "ARCANO",
    title: "TECEDOR DE RUNAS",
    role: "CONTROLADOR",
    rarity: "Mítico",
    rarityColor: "#ec4899",
    cardGradient: ["#06b6d4", "#164e63"],
    accent: "#22d3ee",
    bgGlow: "#0e7490",
    image: controllerImg,
    lore: "Estudou nas torres flutuantes do Mar do Norte. Lê o destino na bola de cristal e dobra a realidade com runas que ninguém mais entende. Sussurra para o vento e o vento responde.",
    stats: { health: 5, attack: 7, speed: 5, defense: 4, range: 9, skill: 10 },
    power: 11,
    trophies: 1820,
    attacks: [
      {
        name: "Pulso Arcano",
        description: "Onda de energia em cone que diminui a velocidade dos inimigos.",
        damage: "750",
        cooldown: "0.8s",
      },
      {
        name: "Runa Explosiva",
        description: "Planta uma runa no chão que explode ao ser pisada.",
        damage: "1.500",
        cooldown: "2.5s",
      },
    ],
    abilities: [
      {
        name: "Visão da Esfera",
        type: "Passiva",
        description: "Revela inimigos invisíveis em um raio de 5 metros.",
        demo: "Nenhum assassino consegue se esconder perto dele — tudo aparece marcado.",
      },
      {
        name: "Campo de Lentidão",
        type: "Ativa",
        description: "Cria uma zona que reduz movimento e ataque dos inimigos em 60%.",
        demo: "Joga a zona em cima do tanque inimigo e o time todo abate sem reação.",
      },
    ],
    super: {
      name: "COLAPSO DIMENSIONAL",
      description: "Distorce o espaço em uma área enorme puxando todos os inimigos para o centro e atordoando.",
      demo: "Suga 3 inimigos para o mesmo ponto e o time inteiro despeja dano nesse buraco.",
    },
  },
];

export const getClass = (slug: string) => CLASSES.find((c) => c.slug === slug);
