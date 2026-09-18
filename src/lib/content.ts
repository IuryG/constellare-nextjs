export const navLinks = [
  { label: "Início", href: "#hero" },
  { label: "Sobre nós", href: "#philosophy" },
  { label: "Nossos Quartos", href: "#rooms" },
  { label: "Artigos", href: "#articles" },
] as const;

export const ui = {
  bookStay: "Reserve sua estadia",
  openMenu: "Abrir menu",
  closeMenu: "Fechar menu",
  mainNav: "Navegação principal",
  perNight: ["POR", "NOITE"] as const,
  playVideo: "Reproduzir vídeo",
  pauseVideo: "Pausar vídeo",
  guestReviews: "Avaliações de hóspedes",
};

export const hero = {
  wordmark: "Constellare",
  rating: "4,9",
  ratingLabel: "Excelente",
  ratingAvatars: [
    "/img/avatar-jessica.webp",
    "/img/avatar-hero-2.webp",
    "/img/avatar-priya.webp",
  ],
  paragraph:
    "No Constellare, cada estadia é moldada por um design cuidadoso, um serviço intuitivo e um percurso leve da primeira consulta ao check-out.",
};

export const philosophy = {
  title: "Nossa Filosofia",
  reveal:
    "Acreditamos que uma boa estadia é silenciosa, pensada e completamente sua. Cada quarto, cada detalhe e cada interação são organizados para que chegar tenha o alívio de soltar o ar.",
  cta: "Saiba mais sobre nós",
  images: [
    { src: "/img/philosophy-1.webp", alt: "Quarto com iluminação quente ao anoitecer" },
    { src: "/img/philosophy-2.webp", alt: "Suíte com moldura de gesso e janelas para a cidade" },
  ],
};

export const whyStay = {
  title: "Por Que Ficar Conosco",
  description:
    "Cada estadia no Constellare é moldada por um design tranquilo, um serviço atencioso e uma reserva que continua simples da primeira consulta ao check-out.",
  image: {
    src: "/img/why-center.webp",
    alt: "Lobby do Constellare com lustre e piso de mármore",
  },
  left: [
    {
      icon: "calendar" as const,
      title: "Reserva Sem Esforço",
      body: "Veja a disponibilidade real, compare quartos e confirme sua estadia em minutos, com tarifas claras, datas flexíveis e nenhuma cobrança escondida.",
    },
    {
      icon: "bed" as const,
      title: "Quartos de Descanso",
      body: "Cada quarto é preparado para o descanso de verdade, com roupa de cama premium, interiores silenciosos, iluminação pensada e vista para a cidade.",
    },
  ],
  right: [
    {
      icon: "bell" as const,
      title: "Atendimento Pessoal",
      body: "Nossa equipe lembra suas preferências, atende pedidos especiais e fica disponível 24 horas para que o apoio nunca esteja longe.",
    },
    {
      icon: "pin" as const,
      title: "Localização Central",
      body: "Fique a minutos da gastronomia, da cultura e dos centros de negócios da cidade, com orientação do concierge e transfers sempre que precisar.",
    },
  ],
};

export const howWeHost = {
  title: "Como Recebemos",
  description:
    "A arte de uma estadia memorável está nos detalhes: reserva clara, quartos pensados e uma equipe que antecipa o que você vai precisar.",
  points: [
    {
      title: "Anfitriões Atentos",
      body: "Nossa recepção e nosso concierge são treinados em hospitalidade de verdade, prontos para chegadas tardias, reservas em restaurantes e qualquer pedido durante a sua estadia.",
      image: "/img/host-1.webp",
      alt: "Recepcionista recebendo um hóspede na portaria",
    },
    {
      title: "Quartos Preparados Para Você",
      body: "Conte suas preferências na reserva (tipo de cama, andar, lado silencioso, comemorações) e deixamos o quarto pronto antes de você chegar.",
      image: "/img/host-2.webp",
      alt: "Arrumação finalizando o quarto antes da chegada",
    },
    {
      title: "Conforto e Segurança",
      body: "Acesso por chave segura, recepção 24 horas e quartos bem cuidados: você se instala, descansa fundo e explora a cidade com confiança.",
      image: "/img/host-3.webp",
      alt: "Câmera de segurança vigiando um corredor do hotel",
    },
    {
      title: "Estadias Flexíveis",
      body: "Estenda uma noite, ajuste o horário de chegada ou mude as datas quando houver disponibilidade. Nossas condições são escritas para serem claras e razoáveis.",
      image: "/img/host-4.webp",
      alt: "Toalhas limpas sendo colocadas sobre a cama arrumada",
    },
    {
      title: "Da Reserva ao Check-out",
      body: "Uma experiência única e contínua: tarifas transparentes, confirmação rápida, check-in tranquilo e uma saída leve, com a conta em ordem.",
      image: "/img/host-5.webp",
      alt: "Hóspedes fazendo o check-out na recepção",
    },
  ],
};

export const rooms = {
  eyebrow: "Nossos Quartos",
  title: "Estadias para cada tipo de visita",
  description:
    "Oito quartos e suítes desenhados com cuidado, prontos para reservar com estadias flexíveis e atendimento personalizado.",
  items: [
    {
      name: "Suíte Vega",
      price: "$189",
      image: "/img/room-vega.webp",
      alt: "Quarto clássico e amplo com vista noturna da cidade",
    },
    {
      name: "Quarto Altair",
      price: "$129",
      image: "/img/room-altair.webp",
      alt: "Quarto contemporâneo com escrivaninha e cabeceira capitonê",
    },
    {
      name: "Suíte Antares",
      price: "$235",
      image: "/img/room-antares.webp",
      alt: "Suíte com vidro do piso ao teto abrindo para um terraço com plantas",
    },
    {
      name: "Capella King",
      price: "$155",
      image: "/img/room-capella.webp",
      alt: "Quarto em tons de creme e dourado com poltrona de encosto alto",
    },
  ],
};

export const testimonials = {
  title: "Depoimentos",
  description:
    "Ouça quem já se hospedou conosco: como a reserva foi simples e como os quartos renderam um descanso de verdade.",
  ratingAvatars: ["/img/rating-1.png", "/img/rating-2.png", "/img/rating-3.png"],
  items: [
    {
      title: "A reserva levou dois minutos",
      quote:
        "Comparei os quartos, escolhi a suíte de canto e recebi a confirmação na hora. O check-in foi igualmente tranquilo e o quarto era idêntico às fotos.",
      name: "Jessica Turner",
      avatar: "/img/avatar-jessica.webp",
    },
    {
      title: "Quartos de descanso de verdade",
      quote:
        "Silencioso, muito bem acabado e com uma cama excelente. Eu estava viajando a trabalho e ainda assim dormi melhor do que nos últimos meses.",
      name: "Marcus Williams",
      avatar: "/img/avatar-marcus.webp",
    },
    {
      title: "Um serviço que antecipa",
      quote:
        "Perceberam nas observações da reserva que era nosso aniversário de casamento e prepararam uma mesa com vista. Um gesto pequeno que marcou a estadia inteira.",
      name: "Sofia Martinez",
      avatar: "/img/avatar-sofia.webp",
    },
    {
      title: "Flexíveis quando os planos mudaram",
      quote:
        "Meu voo mudou e eles remarcaram a reserva sem burocracia nem cobrança extra. Esse tipo de flexibilidade é raro e tranquiliza de verdade.",
      name: "Priya Raman",
      avatar: "/img/avatar-priya.webp",
    },
    {
      title: "A suíte superou as expectativas",
      quote:
        "Reservamos a suíte de canto para um fim de semana e ficamos bem mais tempo do que havíamos planejado. A luz, a vista, a calma, tudo.",
      name: "Elena Kovacs",
      avatar: "/img/avatar-elena.webp",
    },
  ],
};

export const interiorVideo = {
  headline: "Entre no Constellare, onde o design silencioso encontra o serviço atento",
};

export const articles = {
  title: "Artigos",
  description:
    "Ouça quem já se hospedou conosco: como a reserva foi simples e como os quartos renderam um descanso de verdade.",
  cta: "Ver todos os artigos",
  items: [
    {
      date: "6 de set de 2025",
      title: "Como Escolher o Quarto Certo Para a Viagem Que Você Vai Fazer",
      image: "/img/blog-1.webp",
    },
    {
      date: "8 de fev de 2025",
      title: "O Que Reservar Direto Oferece e um Site de Buscas Não",
      image: "/img/blog-2.webp",
    },
    {
      date: "7 de set de 2025",
      title: "Chegar Bem: A Primeira Hora Define o Resto da Estadia",
      image: "/img/blog-3.webp",
    },
  ],
};

export const faq = {
  title: "Perguntas Frequentes",
  description:
    "Tudo o que você precisa saber para reservar, chegar e se instalar no Constellare. Se a sua pergunta não estiver aqui, nossa recepção está sempre a uma mensagem de distância.",
  items: [
    {
      q: "Quais são os horários de check-in e check-out?",
      a: "O check-in começa às 15h e o check-out é até as 11h. Chegada antecipada e saída mais tarde costumam ser possíveis: avise na reserva e seguramos o quarto sempre que houver disponibilidade.",
    },
    {
      q: "Posso alterar ou cancelar uma reserva já confirmada?",
      a: "Sim. Tarifas flexíveis podem ser alteradas ou canceladas sem custo até 48 horas antes da chegada. Tarifas promocionais não são reembolsáveis, e as condições exatas aparecem sempre antes de você confirmar.",
    },
    {
      q: "Como escolho o quarto ou a suíte certa?",
      a: "Nossos oito quartos e suítes vão de duplos compactos, para estadias curtas na cidade, a suítes com jardim, feitas para visitas mais longas. Cada opção mostra a configuração das camas, a vista e a ocupação máxima, e nossa equipe recomenda com prazer.",
    },
    {
      q: "O café da manhã está incluso? O que mais posso usar na estadia?",
      a: "O café da manhã está incluso em todas as suítes e pode ser adicionado a qualquer quarto no momento da reserva. Os hóspedes também têm acesso completo ao restaurante, ao bar, às salas de tratamento do spa e ao lounge da biblioteca durante toda a estadia.",
    },
    {
      q: "Vocês oferecem estacionamento, transfer do aeroporto e quartos acessíveis?",
      a: "Estacionamento no local e transfers privativos do aeroporto podem ser combinados na reserva ou a qualquer momento antes da chegada. Também temos quartos acessíveis sem degraus. Fale com a gente e indicamos o mais adequado.",
    },
  ],
};

export const follow = {
  title: "Siga @Constellare",
  description:
    "Um olhar mais de perto sobre nossos quartos, nossas suítes e os momentos que fazem uma estadia no Constellare parecer simples.",
  images: [
    { src: "/img/follow-1.webp", alt: "Suíte que se abre para um terraço com plantas" },
    { src: "/img/follow-2.webp", alt: "Cabeceira em arco iluminada por uma luz quente" },
    { src: "/img/follow-3.webp", alt: "Quarto com boiserie iluminado por um lustre" },
  ],
};

export const footer = {
  columns: [
    {
      title: "Explorar",
      links: ["Início", "Sobre Nós", "Nossos Quartos", "Artigos"],
    },
    {
      title: "Legal",
      links: [
        "Política de Privacidade",
        "Termos e Condições",
        "Pagamentos e Cancelamentos",
        "Reserve Sua Estadia",
      ],
    },
    {
      title: "Siga",
      links: ["Instagram", "Facebook", "LinkedIn", "X"],
    },
  ],
  reception: {
    title: "Recepção",
    lines: [
      "Aberta 24 horas, todos os dias do ano",
      "Check-in a partir das 15h · Check-out até as 11h",
    ],
    address: "12 Lantern Street, Nova York, NY 10013",
    phone: "+1 212 555 0148",
    email: "stay@constellare.com",
  },
  copyright: "© 2026 Constellare. Todos os direitos reservados.",
  wordmark: "Constellare",
};
