// Sistema de tradução PT-BR / EN
const translations = {
  pt: {
    // Navigation
    nav_home: "Início",
    nav_about: "Sobre",
    nav_areas: "Áreas de Atuação",
    nav_team: "Equipe",
    nav_contact: "Contato",
    nav_articles: "Artigos", // Adicionando tradução para artigos

    // Index.html - Hero
    hero_title_1: "Excelência",
    hero_title_2: "em Advocacia",
    hero_subtitle: "Defendendo seus direitos com expertise, ética e dedicação há mais de 25 anos",
    hero_cta: "Agende uma Consulta",
    hero_scroll: "Role para descobrir",

    // About Section
    about_number: "01",
    about_title: "Sobre o Escritório",
    about_lead:
      "O escritório Egas Viegas é referência em advocacia de excelência, oferecendo soluções jurídicas personalizadas e estratégicas para empresas e pessoas físicas.",
    about_p1:
      "Fundado em 1998, nosso escritório construiu uma sólida reputação baseada em resultados excepcionais, atendimento personalizado e profundo conhecimento técnico. Nossa equipe multidisciplinar está preparada para enfrentar os desafios jurídicos mais complexos com criatividade e precisão.",
    about_p2:
      "Acreditamos que cada cliente merece atenção exclusiva e soluções sob medida. Por isso, combinamos tradição e inovação para oferecer serviços jurídicos que superam expectativas.",
    about_stat1: "Anos de Experiência",
    about_stat2: "Casos de Sucesso",
    about_stat3: "% Satisfação",

    // Values
    values_title: "Nossos Princípios",
    value1_title: "Ética",
    value1_text:
      "Conduta irrepreensível e transparência em todas as nossas ações, respeitando os mais altos padrões profissionais.",
    value2_title: "Excelência",
    value2_text:
      "Busca constante pela perfeição técnica e atualização contínua para oferecer as melhores soluções jurídicas.",
    value3_title: "Compromisso",
    value3_text:
      "Dedicação integral aos interesses de nossos clientes, tratando cada caso com a importância que merece.",
    value4_title: "Inovação",
    value4_text:
      "Utilização de tecnologia e métodos modernos para otimizar processos e alcançar resultados superiores.",

    // Areas
    areas_number: "02",
    areas_title: "Áreas de Atuação",
    area1_title: "Direito Empresarial",
    area1_text:
      "Assessoria jurídica completa para empresas de todos os portes, incluindo constituição societária, contratos comerciais, fusões e aquisições, compliance e governança corporativa.",
    area1_item1: "Contratos e Negociações",
    area1_item2: "Fusões e Aquisições",
    area1_item3: "Compliance Corporativo",
    area1_item4: "Recuperação Judicial",
    area2_title: "Direito Civil",
    area2_text:
      "Atuação em questões cíveis complexas, incluindo responsabilidade civil, contratos, direito imobiliário, sucessões e planejamento patrimonial com foco em soluções eficientes.",
    area2_item1: "Contratos e Obrigações",
    area2_item2: "Direito Imobiliário",
    area2_item3: "Responsabilidade Civil",
    area2_item4: "Inventários e Sucessões",
    area3_title: "Direito Trabalhista",
    area3_text:
      "Consultoria preventiva e contenciosa em relações de trabalho, tanto para empregadores quanto empregados, com foco em compliance trabalhista e resolução de conflitos.",
    area3_item1: "Consultoria Preventiva",
    area3_item2: "Ações Trabalhistas",
    area3_item3: "Compliance Trabalhista",
    area3_item4: "Negociações Sindicais",
    area4_title: "Direito Tributário",
    area4_text:
      "Planejamento tributário estratégico, defesas administrativas e judiciais, recuperação de créditos tributários e consultoria em questões fiscais complexas.",
    area4_item1: "Planejamento Tributário",
    area4_item2: "Defesas Fiscais",
    area4_item3: "Recuperação de Créditos",
    area4_item4: "Consultoria Fiscal",
    area5_title: "Direito de Família",
    area5_text:
      "Atendimento humanizado em questões familiares, incluindo divórcios, guarda de filhos, pensão alimentícia e partilha de bens, priorizando soluções consensuais.",
    area5_item1: "Divórcios e Separações",
    area5_item2: "Guarda e Visitação",
    area5_item3: "Pensão Alimentícia",
    area5_item4: "Partilha de Bens",
    area6_title: "Direito Penal",
    area6_text:
      "Defesa criminal estratégica em todas as instâncias, incluindo crimes empresariais, econômicos e contra a pessoa, com atuação preventiva e contenciosa.",
    area6_item1: "Defesa Criminal",
    area6_item2: "Crimes Empresariais",
    area6_item3: "Habeas Corpus",
    area6_item4: "Assistência de Acusação",
    area_link: "Saiba mais →",

    // Team
    team_number: "03",
    team_title: "Nossa Equipe",
    team_intro: "Profissionais altamente qualificados e comprometidos com a excelência",
    team1_name: "Dr. Eduardo Egas Viegas",
    team1_role: "Sócio Fundador",
    team1_bio:
      "Especialista em Direito Empresarial e Tributário com mais de 25 anos de experiência. Mestre em Direito pela USP e professor convidado em diversas instituições.",
    team1_oab: "OAB/SP 123.456",
    team1_degree: "Mestre em Direito - USP",
    team2_name: "Dra. Mariana Viegas",
    team2_role: "Sócia",
    team2_bio:
      "Especialista em Direito Civil e Família, com atuação destacada em casos complexos de sucessões e planejamento patrimonial. Doutora em Direito Civil pela PUC-SP.",
    team2_oab: "OAB/SP 234.567",
    team2_degree: "Doutora em Direito - PUC-SP",
    team3_name: "Dr. Rafael Mendes",
    team3_role: "Advogado Associado",
    team3_bio:
      "Especialista em Direito Trabalhista e Previdenciário, com ampla experiência em consultoria preventiva e contencioso estratégico para empresas.",
    team3_oab: "OAB/SP 345.678",
    team3_degree: "Especialista em Direito do Trabalho",
    team4_name: "Dra. Juliana Costa",
    team4_role: "Advogada Associada",
    team4_bio:
      "Especialista em Direito Penal Empresarial e Compliance, com foco em prevenção e defesa em crimes econômicos e contra a ordem tributária.",
    team4_oab: "OAB/SP 456.789",
    team4_degree: "Especialista em Direito Penal",

    // Testimonials
    testimonials_title: "O Que Dizem Nossos Clientes",
    testimonial1_text:
      '"O escritório Egas Viegas foi fundamental para o sucesso da reestruturação da nossa empresa. Profissionalismo e competência excepcionais."',
    testimonial1_author: "Carlos Mendes",
    testimonial1_role: "CEO, TechCorp Brasil",
    testimonial2_text:
      '"Atendimento humanizado e soluções eficientes. Resolveram meu caso de família com sensibilidade e profissionalismo."',
    testimonial2_author: "Ana Paula Silva",
    testimonial2_role: "Empresária",
    testimonial3_text:
      '"Expertise tributária incomparável. Conseguiram uma economia significativa através de um planejamento tributário inteligente."',
    testimonial3_author: "Roberto Almeida",
    testimonial3_role: "Diretor Financeiro, Grupo Almeida",

    // Contact
    contact_number: "04",
    contact_title: "Entre em Contato",
    contact_heading: "Agende uma Consulta",
    contact_intro:
      "Estamos prontos para ouvir seu caso e oferecer as melhores soluções jurídicas. Entre em contato conosco.",
    contact_address_label: "Endereço",
    contact_address: "Av. Paulista, 1500 - 15º andar<br>Bela Vista, São Paulo - SP<br>CEP: 01310-100",
    contact_phone_label: "Telefone",
    contact_phone: "(11) 3456-7890<br>(11) 98765-4321",
    contact_email_label: "E-mail",
    contact_email: "contato@egasviegas.com.br<br>atendimento@egasviegas.com.br",
    contact_hours_label: "Horário de Atendimento",
    contact_hours: "Segunda a Sexta: 9h às 18h<br>Sábado: 9h às 13h",
    form_name: "Nome Completo",
    form_email: "E-mail",
    form_phone: "Telefone",
    form_subject: "Área de Interesse",
    form_subject_placeholder: "Selecione o assunto",
    form_subject_opt1: "Direito Empresarial",
    form_subject_opt2: "Direito Civil",
    form_subject_opt3: "Direito Trabalhista",
    form_subject_opt4: "Direito Tributário",
    form_subject_opt5: "Direito de Família",
    form_subject_opt6: "Direito Penal",
    form_subject_opt7: "Outro",
    form_message: "Mensagem",
    form_submit: "Enviar Mensagem",

    // Footer
    footer_tagline: "Advocacia de excelência com tradição e inovação desde 1998.",
    footer_areas_title: "Áreas de Atuação",
    footer_institutional: "Institucional",
    footer_about: "Sobre Nós",
    footer_team: "Nossa Equipe",
    footer_contact: "Contato",
    footer_careers: "Trabalhe Conosco",
    footer_privacy: "Política de Privacidade",
    footer_newsletter_title: "Newsletter",
    footer_newsletter_text: "Receba atualizações jurídicas e novidades do escritório.",
    footer_newsletter_placeholder: "Seu e-mail",
    footer_newsletter_button: "Inscrever",
    footer_rights: "© 2025 Egas Viegas Advocacia. Todos os direitos reservados.",
    footer_oab: "OAB/SP - Registro de Sociedade de Advogados nº 12.345",

    // Articles page
    articles_hero_title: "Artigos Jurídicos",
    articles_hero_subtitle: "Análises aprofundadas, insights e atualizações sobre o mundo jurídico",
    articles_filter_all: "Todos",
    articles_filter_corporate: "Direito Empresarial",
    articles_filter_tax: "Direito Tributário",
    articles_filter_labor: "Direito Trabalhista",
    articles_filter_civil: "Direito Civil",
    articles_filter_criminal: "Direito Penal",
    articles_search_placeholder: "Buscar artigos...",
    articles_featured: "Artigo em Destaque",
    articles_cat_corporate: "Direito Empresarial",
    articles_cat_tax: "Direito Tributário",
    articles_cat_labor: "Direito Trabalhista",
    articles_cat_civil: "Direito Civil",
    articles_cat_criminal: "Direito Penal",
    articles_author: "Por Dr. Eduardo Egas Viegas",
    articles_date1: "15 de Janeiro, 2025",
    articles_read_time: "12 min de leitura",
    articles_featured_title: "A Nova Lei das Sociedades Anônimas: Impactos e Oportunidades para 2025",
    articles_featured_excerpt:
      "A recente reforma na Lei das S.A. traz mudanças significativas para a governança corporativa no Brasil. Analisamos os principais pontos da nova legislação e como as empresas devem se preparar para as novas exigências de compliance e transparência.",
    articles_read_more: "Ler Artigo Completo",

    // Individual articles
    article1_title: "Reforma Tributária: Guia Completo para Empresas",
    article1_author: "Dra. Mariana Viegas",
    article1_date: "10 Jan 2025",
    article1_excerpt:
      "Entenda como a reforma tributária afetará sua empresa e quais medidas tomar para se adequar às novas regras do IVA dual.",

    article2_title: "Home Office e Direitos Trabalhistas: O Que Mudou",
    article2_author: "Dr. Rafael Mendes",
    article2_date: "08 Jan 2025",
    article2_excerpt:
      "Análise das novas regulamentações sobre trabalho remoto e suas implicações para empregadores e empregados.",

    article3_title: "M&A no Brasil: Tendências e Oportunidades em 2025",
    article3_author: "Dr. Eduardo Egas Viegas",
    article3_date: "05 Jan 2025",
    article3_excerpt:
      "O mercado de fusões e aquisições aquece em 2025. Conheça as principais tendências e como estruturar operações de sucesso.",

    article4_title: "Contratos Imobiliários: Cláusulas Essenciais e Armadilhas",
    article4_author: "Dra. Mariana Viegas",
    article4_date: "03 Jan 2025",
    article4_excerpt: "Guia prático sobre os pontos críticos em contratos de compra, venda e locação de imóveis.",

    article5_title: "Compliance Penal: Prevenção de Crimes Empresariais",
    article5_author: "Dra. Juliana Costa",
    article5_date: "28 Dez 2024",
    article5_excerpt:
      "Como implementar programas eficazes de compliance para prevenir responsabilização criminal da empresa.",

    article6_title: "Planejamento Tributário Estratégico para 2025",
    article6_author: "Dr. Eduardo Egas Viegas",
    article6_date: "20 Dez 2024",
    article6_excerpt: "Estratégias legais para otimização tributária e redução da carga fiscal empresarial.",

    article7_title: "Aspectos Jurídicos para Startups: Do MVP ao IPO",
    article7_author: "Dr. Rafael Mendes",
    article7_date: "15 Dez 2024",
    article7_excerpt:
      "Guia completo sobre estruturação jurídica, captação de investimentos e proteção de propriedade intelectual.",

    article8_title: "Benefícios Flexíveis: Vantagens e Aspectos Legais",
    article8_author: "Dr. Rafael Mendes",
    article8_date: "10 Dez 2024",
    article8_excerpt:
      "Como implementar programas de benefícios flexíveis em conformidade com a legislação trabalhista.",

    article9_title: "Planejamento Sucessório: Protegendo o Patrimônio Familiar",
    article9_author: "Dra. Mariana Viegas",
    article9_date: "05 Dez 2024",
    article9_excerpt: "Estratégias para organizar a sucessão patrimonial e evitar conflitos familiares.",

    articles_prev: "Anterior",
    articles_next: "Próximo",
    articles_newsletter_title: "Receba Nossos Artigos por E-mail",
    articles_newsletter_text:
      "Inscreva-se para receber análises jurídicas, atualizações legislativas e insights exclusivos.",
    articles_newsletter_placeholder: "Digite seu e-mail",
    articles_newsletter_button: "Inscrever-se Gratuitamente",
  },

  en: {
    // Navigation
    nav_home: "Home",
    nav_about: "About",
    nav_areas: "Practice Areas",
    nav_team: "Team",
    nav_contact: "Contact",
    nav_articles: "Articles", // Adicionando tradução para artigos

    // Index.html - Hero
    hero_title_1: "Excellence",
    hero_title_2: "in Law",
    hero_subtitle: "Defending your rights with expertise, ethics and dedication for over 25 years",
    hero_cta: "Schedule a Consultation",
    hero_scroll: "Scroll to discover",

    // About Section
    about_number: "01",
    about_title: "About the Firm",
    about_lead:
      "Egas Viegas law firm is a reference in legal excellence, offering personalized and strategic legal solutions for companies and individuals.",
    about_p1:
      "Founded in 1998, our firm has built a solid reputation based on exceptional results, personalized service and deep technical knowledge. Our multidisciplinary team is prepared to face the most complex legal challenges with creativity and precision.",
    about_p2:
      "We believe that each client deserves exclusive attention and tailor-made solutions. Therefore, we combine tradition and innovation to offer legal services that exceed expectations.",
    about_stat1: "Years of Experience",
    about_stat2: "Success Cases",
    about_stat3: "% Satisfaction",

    // Values
    values_title: "Our Principles",
    value1_title: "Ethics",
    value1_text:
      "Irreproachable conduct and transparency in all our actions, respecting the highest professional standards.",
    value2_title: "Excellence",
    value2_text: "Constant pursuit of technical perfection and continuous updating to offer the best legal solutions.",
    value3_title: "Commitment",
    value3_text: "Full dedication to our clients' interests, treating each case with the importance it deserves.",
    value4_title: "Innovation",
    value4_text: "Use of technology and modern methods to optimize processes and achieve superior results.",

    // Areas
    areas_number: "02",
    areas_title: "Practice Areas",
    area1_title: "Corporate Law",
    area1_text:
      "Complete legal advice for companies of all sizes, including corporate formation, commercial contracts, mergers and acquisitions, compliance and corporate governance.",
    area1_item1: "Contracts and Negotiations",
    area1_item2: "Mergers and Acquisitions",
    area1_item3: "Corporate Compliance",
    area1_item4: "Bankruptcy and Restructuring",
    area2_title: "Civil Law",
    area2_text:
      "Acting on complex civil matters, including civil liability, contracts, real estate law, successions and estate planning with a focus on efficient solutions.",
    area2_item1: "Contracts and Obligations",
    area2_item2: "Real Estate Law",
    area2_item3: "Civil Liability",
    area2_item4: "Estates and Successions",
    area3_title: "Labor Law",
    area3_text:
      "Preventive and contentious consulting in labor relations, for both employers and employees, focusing on labor compliance and conflict resolution.",
    area3_item1: "Preventive Consulting",
    area3_item2: "Labor Lawsuits",
    area3_item3: "Labor Compliance",
    area3_item4: "Union Negotiations",
    area4_title: "Tax Law",
    area4_text:
      "Strategic tax planning, administrative and judicial defenses, tax credit recovery and consulting on complex tax matters.",
    area4_item1: "Tax Planning",
    area4_item2: "Tax Defenses",
    area4_item3: "Credit Recovery",
    area4_item4: "Tax Consulting",
    area5_title: "Family Law",
    area5_text:
      "Humanized service in family matters, including divorces, child custody, alimony and property division, prioritizing consensual solutions.",
    area5_item1: "Divorces and Separations",
    area5_item2: "Custody and Visitation",
    area5_item3: "Alimony",
    area5_item4: "Property Division",
    area6_title: "Criminal Law",
    area6_text:
      "Strategic criminal defense at all levels, including corporate, economic and personal crimes, with preventive and contentious action.",
    area6_item1: "Criminal Defense",
    area6_item2: "Corporate Crimes",
    area6_item3: "Habeas Corpus",
    area6_item4: "Prosecution Assistance",
    area_link: "Learn more →",

    // Team
    team_number: "03",
    team_title: "Our Team",
    team_intro: "Highly qualified professionals committed to excellence",
    team1_name: "Dr. Eduardo Egas Viegas",
    team1_role: "Founding Partner",
    team1_bio:
      "Specialist in Corporate and Tax Law with over 25 years of experience. Master in Law from USP and guest professor at several institutions.",
    team1_oab: "OAB/SP 123.456",
    team1_degree: "Master in Law - USP",
    team2_name: "Dr. Mariana Viegas",
    team2_role: "Partner",
    team2_bio:
      "Specialist in Civil and Family Law, with outstanding performance in complex succession and estate planning cases. PhD in Civil Law from PUC-SP.",
    team2_oab: "OAB/SP 234.567",
    team2_degree: "PhD in Law - PUC-SP",
    team3_name: "Dr. Rafael Mendes",
    team3_role: "Associate Attorney",
    team3_bio:
      "Specialist in Labor and Social Security Law, with extensive experience in preventive consulting and strategic litigation for companies.",
    team3_oab: "OAB/SP 345.678",
    team3_degree: "Specialist in Labor Law",
    team4_name: "Dr. Juliana Costa",
    team4_role: "Associate Attorney",
    team4_bio:
      "Specialist in Corporate Criminal Law and Compliance, focusing on prevention and defense in economic crimes and tax offenses.",
    team4_oab: "OAB/SP 456.789",
    team4_degree: "Specialist in Criminal Law",

    // Testimonials
    testimonials_title: "What Our Clients Say",
    testimonial1_text:
      '"Egas Viegas law firm was fundamental to the success of our company\'s restructuring. Exceptional professionalism and competence."',
    testimonial1_author: "Carlos Mendes",
    testimonial1_role: "CEO, TechCorp Brasil",
    testimonial2_text:
      '"Humanized service and efficient solutions. They resolved my family case with sensitivity and professionalism."',
    testimonial2_author: "Ana Paula Silva",
    testimonial2_role: "Entrepreneur",
    testimonial3_text:
      '"Incomparable tax expertise. They achieved significant savings through intelligent tax planning."',
    testimonial3_author: "Roberto Almeida",
    testimonial3_role: "CFO, Grupo Almeida",

    // Contact
    contact_number: "04",
    contact_title: "Get in Touch",
    contact_heading: "Schedule a Consultation",
    contact_intro: "We are ready to hear your case and offer the best legal solutions. Contact us.",
    contact_address_label: "Address",
    contact_address: "Av. Paulista, 1500 - 15th floor<br>Bela Vista, São Paulo - SP<br>ZIP: 01310-100",
    contact_phone_label: "Phone",
    contact_phone: "+55 (11) 3456-7890<br>+55 (11) 98765-4321",
    contact_email_label: "Email",
    contact_email: "contact@egasviegas.com.br<br>service@egasviegas.com.br",
    contact_hours_label: "Business Hours",
    contact_hours: "Monday to Friday: 9am to 6pm<br>Saturday: 9am to 1pm",
    form_name: "Full Name",
    form_email: "Email",
    form_phone: "Phone",
    form_subject: "Area of Interest",
    form_subject_placeholder: "Select subject",
    form_subject_opt1: "Corporate Law",
    form_subject_opt2: "Civil Law",
    form_subject_opt3: "Labor Law",
    form_subject_opt4: "Tax Law",
    form_subject_opt5: "Family Law",
    form_subject_opt6: "Criminal Law",
    form_subject_opt7: "Other",
    form_message: "Message",
    form_submit: "Send Message",

    // Footer
    footer_tagline: "Legal excellence with tradition and innovation since 1998.",
    footer_areas_title: "Practice Areas",
    footer_institutional: "Institutional",
    footer_about: "About Us",
    footer_team: "Our Team",
    footer_contact: "Contact",
    footer_careers: "Careers",
    footer_privacy: "Privacy Policy",
    footer_newsletter_title: "Newsletter",
    footer_newsletter_text: "Receive legal updates and firm news.",
    footer_newsletter_placeholder: "Your email",
    footer_newsletter_button: "Subscribe",
    footer_rights: "© 2025 Egas Viegas Law Firm. All rights reserved.",
    footer_oab: "OAB/SP - Law Firm Registration No. 12.345",

    // Articles page
    articles_hero_title: "Legal Articles",
    articles_hero_subtitle: "In-depth analysis, insights and updates on the legal world",
    articles_filter_all: "All",
    articles_filter_corporate: "Corporate Law",
    articles_filter_tax: "Tax Law",
    articles_filter_labor: "Labor Law",
    articles_filter_civil: "Civil Law",
    articles_filter_criminal: "Criminal Law",
    articles_search_placeholder: "Search articles...",
    articles_featured: "Featured Article",
    articles_cat_corporate: "Corporate Law",
    articles_cat_tax: "Tax Law",
    articles_cat_labor: "Labor Law",
    articles_cat_civil: "Civil Law",
    articles_cat_criminal: "Criminal Law",
    articles_author: "By Dr. Eduardo Egas Viegas",
    articles_date1: "January 15, 2025",
    articles_read_time: "12 min read",
    articles_featured_title: "The New Corporate Law: Impacts and Opportunities for 2025",
    articles_featured_excerpt:
      "The recent reform in Corporate Law brings significant changes to corporate governance in Brazil. We analyze the main points of the new legislation and how companies should prepare for new compliance and transparency requirements.",
    articles_read_more: "Read Full Article",

    // Individual articles
    article1_title: "Tax Reform: Complete Guide for Companies",
    article1_author: "Dr. Mariana Viegas",
    article1_date: "Jan 10, 2025",
    article1_excerpt:
      "Understand how tax reform will affect your company and what measures to take to comply with the new dual VAT rules.",

    article2_title: "Home Office and Labor Rights: What Changed",
    article2_author: "Dr. Rafael Mendes",
    article2_date: "Jan 08, 2025",
    article2_excerpt: "Analysis of new regulations on remote work and their implications for employers and employees.",

    article3_title: "M&A in Brazil: Trends and Opportunities in 2025",
    article3_author: "Dr. Eduardo Egas Viegas",
    article3_date: "Jan 05, 2025",
    article3_excerpt:
      "The mergers and acquisitions market heats up in 2025. Learn about the main trends and how to structure successful operations.",

    article4_title: "Real Estate Contracts: Essential Clauses and Pitfalls",
    article4_author: "Dr. Mariana Viegas",
    article4_date: "Jan 03, 2025",
    article4_excerpt: "Practical guide on critical points in purchase, sale and lease contracts.",

    article5_title: "Criminal Compliance: Prevention of Corporate Crimes",
    article5_author: "Dr. Juliana Costa",
    article5_date: "Dec 28, 2024",
    article5_excerpt: "How to implement effective compliance programs to prevent corporate criminal liability.",

    article6_title: "Strategic Tax Planning for 2025",
    article6_author: "Dr. Eduardo Egas Viegas",
    article6_date: "Dec 20, 2024",
    article6_excerpt: "Legal strategies for tax optimization and reduction of corporate tax burden.",

    article7_title: "Legal Aspects for Startups: From MVP to IPO",
    article7_author: "Dr. Rafael Mendes",
    article7_date: "Dec 15, 2024",
    article7_excerpt: "Complete guide on legal structuring, fundraising and intellectual property protection.",

    article8_title: "Flexible Benefits: Advantages and Legal Aspects",
    article8_author: "Dr. Rafael Mendes",
    article8_date: "Dec 10, 2024",
    article8_excerpt: "How to implement flexible benefits programs in compliance with labor legislation.",

    article9_title: "Estate Planning: Protecting Family Wealth",
    article9_author: "Dr. Mariana Viegas",
    article9_date: "Dec 05, 2024",
    article9_excerpt: "Strategies to organize estate succession and avoid family conflicts.",

    articles_prev: "Previous",
    articles_next: "Next",
    articles_newsletter_title: "Receive Our Articles by Email",
    articles_newsletter_text: "Subscribe to receive legal analysis, legislative updates and exclusive insights.",
    articles_newsletter_placeholder: "Enter your email",
    articles_newsletter_button: "Subscribe for Free",
  },
}

// Função para trocar idioma
function changeLanguage(lang) {
  localStorage.setItem("language", lang)
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en"

  // Atualizar todos os elementos com data-i18n
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n")
    if (translations[lang][key]) {
      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        element.placeholder = translations[lang][key]
      } else if (element.innerHTML.includes("<br>")) {
        element.innerHTML = translations[lang][key]
      } else {
        element.textContent = translations[lang][key]
      }
    }
  })

  // Atualizar botão ativo
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.remove("active")
  })
  document.querySelector(`[data-lang="${lang}"]`).classList.add("active")
}

// Inicializar idioma ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("language") || "pt"
  changeLanguage(savedLang)

  // Event listeners para botões de idioma
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang")
      changeLanguage(lang)
    })
  })
})
