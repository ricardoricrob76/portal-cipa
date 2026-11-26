const GAME_DATA = {
  player: { name: "", points: 0, level: 1, badges: [], lives: 3 },

  levels: [
    {
      id: 1,
      title: "Recruta da Segurança",
      subtitle: "NR-5 · CIPA e Fundamentos",
      icon: "🛡️",
      color: "#2ecc71",
      minPoints: 0,
      missions: [
        {
          id: "m1_1",
          title: "O que é a CIPA?",
          type: "quiz",
          xp: 100,
          question: "Qual é o principal objetivo da CIPA (Comissão Interna de Prevenção de Acidentes)?",
          options: [
            "Organizar festas e eventos da empresa",
            "Prevenir acidentes e doenças relacionadas ao trabalho",
            "Controlar a frequência dos funcionários",
            "Gerenciar o RH da empresa"
          ],
          correct: 1,
          explanation: "A CIPA tem como missão prevenir acidentes e doenças decorrentes do trabalho, preservando a vida e promovendo a saúde dos trabalhadores (NR-5)."
        },
        {
          id: "m1_2",
          title: "EPI Correto",
          type: "quiz",
          xp: 100,
          question: "Ao trabalhar em ambiente com ruído acima de 85 dB, qual EPI é obrigatório?",
          options: [
            "Óculos de proteção",
            "Luvas de borracha",
            "Protetor auricular",
            "Capacete"
          ],
          correct: 2,
          explanation: "O protetor auricular é obrigatório quando o nível de ruído ultrapassa 85 dB, conforme NR-6 e NR-15, para prevenir perda auditiva ocupacional."
        },
        {
          id: "m1_3",
          title: "Sinalização de Emergência",
          type: "scenario",
          xp: 150,
          question: "Você percebe que a placa de saída de emergência está apagada. O que você deve fazer?",
          options: [
            "Ignorar, pois raramente há emergências",
            "Comunicar imediatamente ao responsável pela segurança",
            "Tentar consertar sozinho",
            "Esperar a próxima reunião para mencionar"
          ],
          correct: 1,
          explanation: "Sinalização de emergência é item crítico de segurança. Deve ser comunicado imediatamente para correção, conforme NR-23 (Proteção Contra Incêndios)."
        }
      ],
      badge: { icon: "🥉", name: "Recruta Certificado", desc: "Concluiu os fundamentos da CIPA" }
    },
    {
      id: 2,
      title: "Agente de Prevenção",
      subtitle: "NR-9 · Riscos Ambientais",
      icon: "⚗️",
      color: "#3498db",
      minPoints: 350,
      missions: [
        {
          id: "m2_1",
          title: "Identificando Riscos",
          type: "quiz",
          xp: 120,
          question: "Segundo o PPRA (NR-9), quais são os agentes de risco ambientais?",
          options: [
            "Apenas riscos físicos como ruído e calor",
            "Físicos, químicos, biológicos, ergonômicos e de acidentes",
            "Somente riscos químicos e biológicos",
            "Apenas riscos visíveis a olho nu"
          ],
          correct: 1,
          explanation: "O PPRA classifica os riscos em: físicos (ruído, calor, radiação), químicos (poeiras, gases), biológicos (vírus, bactérias), ergonômicos e de acidentes."
        },
        {
          id: "m2_2",
          title: "Qualidade do Ar",
          type: "scenario",
          xp: 150,
          question: "Colegas relatam dores de cabeça frequentes no escritório. Qual pode ser a causa relacionada à saúde ocupacional?",
          options: [
            "Excesso de trabalho apenas",
            "Má ventilação e qualidade do ar interior (CO₂ elevado)",
            "Uso excessivo de celular",
            "Alimentação inadequada"
          ],
          correct: 1,
          explanation: "Ambientes fechados com ventilação inadequada acumulam CO₂ e poluentes, causando dores de cabeça e fadiga. A NR-17 e normas de higiene ocupacional regulam isso."
        },
        {
          id: "m2_3",
          title: "Mapa de Riscos",
          type: "quiz",
          xp: 130,
          question: "O Mapa de Riscos é uma representação gráfica dos riscos do ambiente de trabalho. Quem deve participar de sua elaboração?",
          options: [
            "Apenas a diretoria",
            "Somente o SESMT",
            "Os próprios trabalhadores com apoio da CIPA",
            "Apenas consultores externos"
          ],
          correct: 2,
          explanation: "O Mapa de Riscos deve ser elaborado pelos trabalhadores com apoio da CIPA, pois são eles que conhecem melhor os riscos do seu ambiente de trabalho (NR-5)."
        }
      ],
      badge: { icon: "🔬", name: "Analista de Riscos", desc: "Dominou a identificação de riscos ambientais" }
    },
    {
      id: 3,
      title: "Guardião Ergonômico",
      subtitle: "NR-17 · Ergonomia",
      icon: "💺",
      color: "#9b59b6",
      minPoints: 750,
      missions: [
        {
          id: "m3_1",
          title: "Postura Correta",
          type: "quiz",
          xp: 140,
          question: "Segundo a NR-17, qual é a posição correta dos braços ao digitar no computador?",
          options: [
            "Braços esticados para frente",
            "Cotovelos em ângulo de 90° e pulsos retos",
            "Braços levantados acima dos ombros",
            "Qualquer posição que seja confortável"
          ],
          correct: 1,
          explanation: "A NR-17 determina que os cotovelos devem estar em ângulo de 90° e os pulsos retos para evitar LER/DORT (Lesões por Esforço Repetitivo)."
        },
        {
          id: "m3_2",
          title: "Pausas Obrigatórias",
          type: "scenario",
          xp: 160,
          question: "Um colaborador trabalha 8h por dia em digitação contínua sem pausas. Qual o risco principal?",
          options: [
            "Nenhum risco, pois é trabalho de escritório",
            "Desenvolvimento de LER/DORT como tendinite e síndrome do túnel do carpo",
            "Apenas cansaço visual",
            "Risco de incêndio"
          ],
          correct: 1,
          explanation: "Trabalho repetitivo sem pausas causa LER/DORT. A NR-17 exige pausas regulares para recuperação muscular e prevenção dessas doenças ocupacionais."
        },
        {
          id: "m3_3",
          title: "Iluminação Adequada",
          type: "quiz",
          xp: 150,
          question: "Qual o nível mínimo de iluminância recomendado para trabalho em escritório com leitura e digitação?",
          options: [
            "100 lux",
            "200 lux",
            "500 lux",
            "1000 lux"
          ],
          correct: 2,
          explanation: "A NBR 5413 e NR-17 recomendam 500 lux para tarefas de escritório com leitura e digitação, garantindo conforto visual e prevenindo fadiga ocular."
        }
      ],
      badge: { icon: "🏆", name: "Especialista Ergonômico", desc: "Mestre em ergonomia e prevenção de LER/DORT" }
    },
    {
      id: 4,
      title: "Guardião da Saúde Mental",
      subtitle: "Saúde Mental Ocupacional",
      icon: "🧠",
      color: "#e67e22",
      minPoints: 1200,
      missions: [
        {
          id: "m4_1",
          title: "Reconhecendo o Burnout",
          type: "quiz",
          xp: 180,
          question: "Quais são os três pilares do Burnout reconhecido pela OMS como doença ocupacional?",
          options: [
            "Tristeza, raiva e ansiedade",
            "Exaustão emocional, despersonalização e baixa realização profissional",
            "Insônia, dor de cabeça e tontura",
            "Falta de motivação, preguiça e desinteresse"
          ],
          correct: 1,
          explanation: "O Burnout (CID-11) é caracterizado por exaustão emocional, despersonalização (cinismo) e baixa realização profissional, causado por estresse crônico no trabalho."
        },
        {
          id: "m4_2",
          title: "Assédio Moral",
          type: "scenario",
          xp: 200,
          question: "Um gestor humilha repetidamente um colaborador na frente da equipe. Isso caracteriza:",
          options: [
            "Gestão rigorosa, mas normal",
            "Assédio moral, que deve ser denunciado ao RH e CIPA",
            "Problema pessoal entre os dois",
            "Apenas um estilo de liderança diferente"
          ],
          correct: 1,
          explanation: "Humilhação repetida caracteriza assédio moral, que é ilegal e prejudica gravemente a saúde mental. Deve ser denunciado ao RH, CIPA ou canal de ética da empresa."
        },
        {
          id: "m4_3",
          title: "Autocuidado no Trabalho",
          type: "quiz",
          xp: 170,
          question: "Qual prática NÃO contribui para a saúde mental no ambiente de trabalho?",
          options: [
            "Fazer pausas regulares durante o expediente",
            "Comunicar sobrecarga ao gestor",
            "Trabalhar além do horário todos os dias sem compensação",
            "Participar de atividades de integração da equipe"
          ],
          correct: 2,
          explanation: "Trabalho excessivo e contínuo sem compensação é fator de risco para Burnout e outros transtornos. Pausas, comunicação e integração são práticas saudáveis."
        }
      ],
      badge: { icon: "🧠", name: "Guardião Mental", desc: "Promotor da saúde mental no trabalho" }
    },
    {
      id: 5,
      title: "Mestre CIPA",
      subtitle: "Integração · Todos os Temas",
      icon: "⭐",
      color: "#e74c3c",
      minPoints: 1750,
      missions: [
        {
          id: "m5_1",
          title: "Acidente de Trabalho",
          type: "scenario",
          xp: 220,
          question: "Um colega sofre um acidente leve no trabalho. Qual é o procedimento correto?",
          options: [
            "Ignorar se for leve",
            "Prestar primeiros socorros, comunicar ao superior e registrar a CAT",
            "Apenas registrar no caderno pessoal",
            "Esperar o colaborador se recuperar para registrar"
          ],
          correct: 1,
          explanation: "Todo acidente deve ser comunicado, prestados primeiros socorros e emitida a CAT (Comunicação de Acidente de Trabalho), mesmo que leve, conforme legislação trabalhista."
        },
        {
          id: "m5_2",
          title: "SIPAT",
          type: "quiz",
          xp: 200,
          question: "O que é a SIPAT e qual sua periodicidade obrigatória?",
          options: [
            "Sistema de Pagamento Anual de Trabalhadores, mensal",
            "Semana Interna de Prevenção de Acidentes do Trabalho, anual",
            "Seminário Internacional de Proteção Ambiental, bienal",
            "Sistema Integrado de Proteção ao Trabalhador, trimestral"
          ],
          correct: 1,
          explanation: "A SIPAT (Semana Interna de Prevenção de Acidentes do Trabalho) é obrigatória anualmente, organizada pela CIPA para promover cultura de segurança (NR-5)."
        },
        {
          id: "m5_3",
          title: "Desafio Final",
          type: "scenario",
          xp: 300,
          question: "Como Mestre CIPA, você deve promover uma cultura de segurança. Qual ação tem MAIOR impacto?",
          options: [
            "Distribuir cartazes de segurança",
            "Engajar os trabalhadores como protagonistas da própria segurança através de treinamentos e participação ativa",
            "Aumentar as punições por descumprimento",
            "Contratar mais fiscais de segurança"
          ],
          correct: 1,
          explanation: "A cultura de segurança mais eficaz é aquela em que os próprios trabalhadores são protagonistas. Engajamento, educação e participação ativa superam punições e fiscalização."
        }
      ],
      badge: { icon: "⭐", name: "Mestre CIPA", desc: "Embaixador da segurança e saúde na DATAPREV" }
    }
  ]
};
