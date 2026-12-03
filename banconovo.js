/* Banco offline QuestLab: questões autorais por matéria e concurso. */
const BANCO = {
  "ESA": [
    {
      "materia": "Matemática",
      "assunto": "Razão e proporção",
      "enunciado": "Uma equipe de 12 militares conclui uma tarefa em 15 horas. Mantido o mesmo ritmo, quanto tempo 18 militares levariam?",
      "alternativas": [
        "8 h",
        "9 h",
        "10 h",
        "12 h",
        "14 h"
      ],
      "correta": 2,
      "explicacao": "Grandezas inversamente proporcionais: 12·15 = 18·t; t = 10 horas.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Porcentagem",
      "enunciado": "Um material de R$ 400 recebe desconto de 15%. Qual é o preço final?",
      "alternativas": [
        "R$ 320",
        "R$ 330",
        "R$ 340",
        "R$ 350",
        "R$ 360"
      ],
      "correta": 2,
      "explicacao": "15% de 400 = 60; 400 − 60 = R$ 340.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A soma de um número com seu triplo é 52. Qual é esse número?",
      "alternativas": [
        "10",
        "11",
        "12",
        "13",
        "14"
      ],
      "correta": 3,
      "explicacao": "x + 3x = 52; 4x = 52; x = 13.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 2º grau",
      "enunciado": "As raízes de x² − 9x + 20 = 0 são:",
      "alternativas": [
        "2 e 10",
        "4 e 5",
        "3 e 6",
        "−4 e −5",
        "1 e 20"
      ],
      "correta": 1,
      "explicacao": "Fatorando: (x − 4)(x − 5) = 0.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Função afim",
      "enunciado": "Se f(x) = 2x + 7, então f(6) é:",
      "alternativas": [
        "12",
        "13",
        "17",
        "19",
        "21"
      ],
      "correta": 3,
      "explicacao": "f(6) = 2·6 + 7 = 19.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Sistema linear",
      "enunciado": "A solução do sistema x + y = 11 e x − y = 3 é:",
      "alternativas": [
        "x=6, y=5",
        "x=7, y=4",
        "x=8, y=3",
        "x=5, y=6",
        "x=4, y=7"
      ],
      "correta": 1,
      "explicacao": "Somando as equações: 2x = 14, x = 7; então y = 4.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Progressão aritmética",
      "enunciado": "Em uma PA, a₁ = 7 e razão 3. O 12º termo é:",
      "alternativas": [
        "37",
        "40",
        "43",
        "46",
        "49"
      ],
      "correta": 1,
      "explicacao": "a₁₂ = 7 + 11·3 = 40.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Progressão geométrica",
      "enunciado": "Na PG (2, 6, 18, ...), o sexto termo é:",
      "alternativas": [
        "162",
        "243",
        "324",
        "486",
        "729"
      ],
      "correta": 3,
      "explicacao": "a₆ = 2·3⁵ = 486.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Geometria plana",
      "enunciado": "Um retângulo tem lados 8 cm e 5 cm. Seu perímetro é:",
      "alternativas": [
        "13 cm",
        "26 cm",
        "32 cm",
        "40 cm",
        "45 cm"
      ],
      "correta": 1,
      "explicacao": "P = 2(8 + 5) = 26 cm.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Teorema de Pitágoras",
      "enunciado": "Os catetos de um triângulo retângulo medem 9 cm e 12 cm. A hipotenusa mede:",
      "alternativas": [
        "13 cm",
        "14 cm",
        "15 cm",
        "16 cm",
        "18 cm"
      ],
      "correta": 2,
      "explicacao": "h² = 9² + 12² = 225; h = 15 cm.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Áreas",
      "enunciado": "A área de um círculo de raio 4 cm é:",
      "alternativas": [
        "4π cm²",
        "8π cm²",
        "12π cm²",
        "16π cm²",
        "32π cm²"
      ],
      "correta": 3,
      "explicacao": "A = πr² = 16π cm².",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Trigonometria",
      "enunciado": "Em um triângulo retângulo, para um ângulo agudo, seno é a razão entre:",
      "alternativas": [
        "cateto adjacente e hipotenusa",
        "cateto oposto e hipotenusa",
        "catetos",
        "hipotenusa e cateto oposto",
        "cateto oposto e adjacente"
      ],
      "correta": 1,
      "explicacao": "sen θ = cateto oposto/hipotenusa.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Análise combinatória",
      "enunciado": "Quantos anagramas distintos podem ser formados com as letras de SOL?",
      "alternativas": [
        "3",
        "4",
        "5",
        "6",
        "9"
      ],
      "correta": 3,
      "explicacao": "As três letras são distintas: 3! = 6.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Probabilidade",
      "enunciado": "Em uma urna há 3 bolas verdes e 7 amarelas. A probabilidade de retirar uma verde é:",
      "alternativas": [
        "10%",
        "20%",
        "30%",
        "40%",
        "70%"
      ],
      "correta": 2,
      "explicacao": "Há 3 casos favoráveis em 10 possíveis: 3/10 = 30%.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Estatística",
      "enunciado": "As notas 5, 7, 8 e 10 têm média aritmética igual a:",
      "alternativas": [
        "6",
        "7",
        "7,5",
        "8",
        "8,5"
      ],
      "correta": 2,
      "explicacao": "(5 + 7 + 8 + 10)/4 = 30/4 = 7,5.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Conjuntos",
      "enunciado": "Se A={1,2,3,4} e B={3,4,5}, então A∩B é:",
      "alternativas": [
        "{1,2}",
        "{3,4}",
        "{1,2,3,4,5}",
        "{5}",
        "vazio"
      ],
      "correta": 1,
      "explicacao": "A interseção reúne os elementos comuns aos dois conjuntos: 3 e 4.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Potenciação",
      "enunciado": "O valor de 2⁵ · 2³ é:",
      "alternativas": [
        "64",
        "128",
        "256",
        "512",
        "1 024"
      ],
      "correta": 2,
      "explicacao": "Na multiplicação de potências de mesma base, somam-se os expoentes: 2⁸ = 256.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Radiciação",
      "enunciado": "A simplificação de √72 é:",
      "alternativas": [
        "2√6",
        "3√8",
        "6√2",
        "8√2",
        "12√2"
      ],
      "correta": 2,
      "explicacao": "√72 = √(36·2) = 6√2.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática financeira",
      "enunciado": "Um capital de R$ 500 é aplicado a juros simples de 2% ao mês por 3 meses. O juro é:",
      "alternativas": [
        "R$ 20",
        "R$ 25",
        "R$ 30",
        "R$ 35",
        "R$ 40"
      ],
      "correta": 2,
      "explicacao": "J = C·i·t = 500·0,02·3 = R$ 30.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Polinômios",
      "enunciado": "O valor de (x + 2)(x − 2) é:",
      "alternativas": [
        "x² + 4",
        "x² − 4",
        "x² − 2x + 4",
        "x² + 2x − 4",
        "x² − 4x"
      ],
      "correta": 1,
      "explicacao": "Produto da soma pela diferença: x² − 2² = x² − 4.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Interpretação de texto",
      "enunciado": "Em um texto argumentativo, a tese corresponde:",
      "alternativas": [
        "ao exemplo final",
        "à ideia central defendida",
        "à lista de referências",
        "à descrição do cenário",
        "à fala de uma personagem"
      ],
      "correta": 1,
      "explicacao": "A tese é o posicionamento central que o autor procura defender.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Classes de palavras",
      "enunciado": "Na frase “O candidato respondeu rapidamente”, a palavra “rapidamente” é:",
      "alternativas": [
        "substantivo",
        "adjetivo",
        "advérbio",
        "pronome",
        "preposição"
      ],
      "correta": 2,
      "explicacao": "O termo modifica o verbo “respondeu” e indica modo.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Concordância verbal",
      "enunciado": "Assinale a frase correta:",
      "alternativas": [
        "Houveram dúvidas na prova.",
        "Fazem três meses que estudo.",
        "Existem bons motivos para revisar.",
        "Deve haverem candidatos.",
        "Aconteceu muitas mudanças."
      ],
      "correta": 2,
      "explicacao": "O verbo existir concorda com o sujeito plural: “bons motivos”.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Concordância nominal",
      "enunciado": "Assinale a alternativa correta:",
      "alternativas": [
        "É proibido a entrada.",
        "Seguem anexo os documentos.",
        "As alunas estavam bastante preparadas.",
        "Meio-dia e meia.",
        "Muito obrigada, disse o rapaz."
      ],
      "correta": 2,
      "explicacao": "“Bastante”, como advérbio de intensidade, permanece invariável.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Regência verbal",
      "enunciado": "Assinale a construção de acordo com a norma-padrão:",
      "alternativas": [
        "Assisti o filme ontem.",
        "Obedeço o regulamento.",
        "Prefiro estudar a improvisar.",
        "Cheguei no quartel cedo.",
        "Aspiro ao ar puro (no sentido de desejar)."
      ],
      "correta": 2,
      "explicacao": "Preferir rege a estrutura “preferir uma coisa a outra”, sem “mais/ do que”.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Crase",
      "enunciado": "O emprego da crase está correto em:",
      "alternativas": [
        "Saiu à cavalo.",
        "Entregou o formulário à candidata.",
        "Começou à estudar.",
        "Referiu-se à pessoas ausentes.",
        "Ficou cara à cara."
      ],
      "correta": 1,
      "explicacao": "O verbo entregar pede preposição “a” e “candidata” admite artigo feminino.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Pontuação",
      "enunciado": "A vírgula está corretamente empregada em:",
      "alternativas": [
        "Os alunos, chegaram cedo.",
        "Durante a prova, todos permaneceram em silêncio.",
        "O instrutor explicou, o exercício.",
        "A equipe treinou, e venceu.",
        "O candidato que estudou, foi aprovado."
      ],
      "correta": 1,
      "explicacao": "A vírgula separa adjunto adverbial deslocado no início da oração.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Colocação pronominal",
      "enunciado": "Assinale a frase correta:",
      "alternativas": [
        "Nunca disseram-me isso.",
        "Não me disseram isso.",
        "Me avisaram ontem.",
        "Jamais contaram-me a verdade.",
        "Quem contou-me?"
      ],
      "correta": 1,
      "explicacao": "A palavra negativa “não” atrai o pronome: próclise.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Pronomes",
      "enunciado": "Em “Entreguei-lhe o documento”, o pronome “lhe” exerce função de:",
      "alternativas": [
        "sujeito",
        "objeto direto",
        "objeto indireto",
        "predicativo",
        "adjunto adnominal"
      ],
      "correta": 2,
      "explicacao": "“Lhe” funciona como complemento indireto do verbo entregar.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Vozes verbais",
      "enunciado": "A forma passiva de “A comissão analisou os recursos” é:",
      "alternativas": [
        "Os recursos analisaram a comissão.",
        "A comissão foi analisada pelos recursos.",
        "Os recursos foram analisados pela comissão.",
        "Analisaram-se a comissão.",
        "Os recursos são analisar."
      ],
      "correta": 2,
      "explicacao": "O objeto direto passa a sujeito paciente: “foram analisados”.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Período composto",
      "enunciado": "Em “Estudou bastante, portanto foi aprovado”, a conjunção expressa:",
      "alternativas": [
        "oposição",
        "conclusão",
        "explicação",
        "alternância",
        "condição"
      ],
      "correta": 1,
      "explicacao": "“Portanto” é conjunção coordenativa conclusiva.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Figuras de linguagem",
      "enunciado": "Em “A cidade acordou apressada”, ocorre:",
      "alternativas": [
        "hipérbole",
        "prosopopeia",
        "eufemismo",
        "antítese",
        "onomatopeia"
      ],
      "correta": 1,
      "explicacao": "Atribui-se ação humana (“acordou”) à cidade: personificação.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Ortografia",
      "enunciado": "Assinale a palavra escrita corretamente:",
      "alternativas": [
        "excessão",
        "previlégio",
        "empecilho",
        "beneficiente",
        "paralização"
      ],
      "correta": 2,
      "explicacao": "A grafia correta é “empecilho”.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Acentuação",
      "enunciado": "A palavra “herói” é acentuada porque é:",
      "alternativas": [
        "paroxítona terminada em a",
        "oxítona com ditongo aberto tônico",
        "proparoxítona",
        "monossílabo átono",
        "paroxítona terminada em l"
      ],
      "correta": 1,
      "explicacao": "“Herói” é oxítona com ditongo aberto “ói”.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Formação de palavras",
      "enunciado": "A palavra “infelizmente” é formada por:",
      "alternativas": [
        "composição por justaposição",
        "derivação prefixal e sufixal",
        "derivação regressiva",
        "abreviação",
        "hibridismo"
      ],
      "correta": 1,
      "explicacao": "Há prefixo “in-” e sufixo “-mente” agregados a “feliz”.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Semântica",
      "enunciado": "A palavra “iminente” significa:",
      "alternativas": [
        "ilustre",
        "que está prestes a acontecer",
        "que não tem importância",
        "muito distante",
        "que foi eliminado"
      ],
      "correta": 1,
      "explicacao": "Iminente indica algo próximo de ocorrer; não confundir com “eminente”.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Tipos textuais",
      "enunciado": "Um texto que apresenta etapas para executar uma tarefa é predominantemente:",
      "alternativas": [
        "narrativo",
        "descritivo",
        "injuntivo",
        "lírico",
        "dialogal"
      ],
      "correta": 2,
      "explicacao": "O tipo injuntivo instrui, orienta ou ordena ações.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Coesão textual",
      "enunciado": "A expressão “Além disso” estabelece relação de:",
      "alternativas": [
        "oposição",
        "adição",
        "conclusão",
        "causa",
        "concessão"
      ],
      "correta": 1,
      "explicacao": "“Além disso” acrescenta uma informação ao que foi dito.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Sujeito e predicado",
      "enunciado": "Em “Chegaram os reforços”, o sujeito é:",
      "alternativas": [
        "oculto",
        "indeterminado",
        "os reforços",
        "inexistente",
        "chegaram"
      ],
      "correta": 2,
      "explicacao": "O sujeito simples é “os reforços”, posposto ao verbo.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Orações subordinadas",
      "enunciado": "Em “Espero que você consiga”, a oração “que você consiga” é:",
      "alternativas": [
        "subordinada substantiva objetiva direta",
        "subordinada adverbial causal",
        "coordenada explicativa",
        "subordinada adjetiva restritiva",
        "subordinada temporal"
      ],
      "correta": 0,
      "explicacao": "Completa o sentido do verbo “espero” sem preposição: objeto direto.",
      "nivel": "difícil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Brasil Colonial",
      "enunciado": "O sistema de capitanias hereditárias foi implantado pela Coroa portuguesa principalmente para:",
      "alternativas": [
        "abolir a escravidão",
        "promover a ocupação e defesa do território",
        "declarar a independência",
        "criar universidades",
        "transferir a capital para Salvador"
      ],
      "correta": 1,
      "explicacao": "A Coroa delegou a particulares a colonização, defesa e exploração de parcelas do território.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Economia colonial",
      "enunciado": "A principal atividade econômica do Nordeste açucareiro nos séculos XVI e XVII baseava-se:",
      "alternativas": [
        "na mineração de ouro",
        "na produção de açúcar em engenhos",
        "na cafeicultura",
        "na borracha",
        "na indústria automobilística"
      ],
      "correta": 1,
      "explicacao": "A produção açucareira, baseada no latifúndio e no trabalho escravizado, marcou a economia colonial.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Invasões holandesas",
      "enunciado": "A ocupação holandesa de Pernambuco no século XVII esteve ligada ao interesse no comércio de:",
      "alternativas": [
        "café",
        "açúcar",
        "borracha",
        "ouro amazônico",
        "charque"
      ],
      "correta": 1,
      "explicacao": "Os holandeses buscavam controlar a produção e o comércio do açúcar.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Bandeirismo",
      "enunciado": "As bandeiras paulistas contribuíram para:",
      "alternativas": [
        "reduzir o território português",
        "expandir a ocupação para o interior",
        "proclamar a República",
        "abolir o tráfico negreiro",
        "fundar Brasília"
      ],
      "correta": 1,
      "explicacao": "As expedições penetraram o interior em busca de indígenas, metais e pedras preciosas.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Inconfidência Mineira",
      "enunciado": "A Inconfidência Mineira de 1789 foi influenciada por ideias:",
      "alternativas": [
        "absolutistas",
        "iluministas",
        "fascistas",
        "corporativistas",
        "medievais"
      ],
      "correta": 1,
      "explicacao": "Ideias iluministas e exemplos de independência atlântica influenciaram os conspiradores.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Independência",
      "enunciado": "A Independência do Brasil foi proclamada em:",
      "alternativas": [
        "7 de setembro de 1822",
        "15 de novembro de 1889",
        "21 de abril de 1792",
        "13 de maio de 1888",
        "9 de janeiro de 1822"
      ],
      "correta": 0,
      "explicacao": "O 7 de setembro de 1822 é a data tradicional da proclamação da Independência.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Primeiro Reinado",
      "enunciado": "A Constituição de 1824 estabeleceu, além dos três poderes tradicionais, o Poder:",
      "alternativas": [
        "Moderador",
        "Popular",
        "Sindical",
        "Militar",
        "Provincial"
      ],
      "correta": 0,
      "explicacao": "A Carta de 1824 instituiu o Poder Moderador, exercido pelo imperador.",
      "nivel": "média"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Período Regencial",
      "enunciado": "A Cabanagem ocorreu principalmente na província do:",
      "alternativas": [
        "Pará",
        "Rio Grande do Sul",
        "Maranhão",
        "Pernambuco",
        "Rio de Janeiro"
      ],
      "correta": 0,
      "explicacao": "A Cabanagem (1835–1840) foi uma revolta popular ocorrida no Grão-Pará.",
      "nivel": "média"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Segundo Reinado",
      "enunciado": "A Lei Eusébio de Queirós, de 1850, determinou:",
      "alternativas": [
        "o fim imediato da escravidão",
        "a proibição do tráfico transatlântico de escravizados",
        "a proclamação da República",
        "a criação do voto feminino",
        "a abolição da monarquia"
      ],
      "correta": 1,
      "explicacao": "A lei reprimiu o tráfico transatlântico de africanos escravizados.",
      "nivel": "média"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Abolicionismo",
      "enunciado": "A Lei Áurea, assinada em 1888, foi responsável por:",
      "alternativas": [
        "instituir o voto secreto",
        "abolir juridicamente a escravidão no Brasil",
        "criar a República",
        "proibir a imigração",
        "criar a CLT"
      ],
      "correta": 1,
      "explicacao": "A Lei Áurea declarou extinta a escravidão, sem estabelecer políticas amplas de integração.",
      "nivel": "média"
    },
    {
      "materia": "História do Brasil",
      "assunto": "República Velha",
      "enunciado": "A política dos governadores caracterizou-se por:",
      "alternativas": [
        "centralização democrática plena",
        "alianças entre governo federal e oligarquias estaduais",
        "fim do poder dos coronéis",
        "voto universal secreto",
        "industrialização socialista"
      ],
      "correta": 1,
      "explicacao": "O arranjo sustentava a estabilidade política por meio de acordos com oligarquias estaduais.",
      "nivel": "média"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Revoltas da República",
      "enunciado": "A Guerra de Canudos ocorreu no atual estado da:",
      "alternativas": [
        "Bahia",
        "Paraíba",
        "Amazonas",
        "São Paulo",
        "Santa Catarina"
      ],
      "correta": 0,
      "explicacao": "Canudos foi um arraial no sertão baiano, destruído pelo Exército em 1897.",
      "nivel": "média"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Era Vargas",
      "enunciado": "A Revolução de 1930 levou ao poder:",
      "alternativas": [
        "Juscelino Kubitschek",
        "Getúlio Vargas",
        "Jânio Quadros",
        "Deodoro da Fonseca",
        "Floriano Peixoto"
      ],
      "correta": 1,
      "explicacao": "O movimento de 1930 encerrou a Primeira República e levou Vargas ao governo.",
      "nivel": "média"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Estado Novo",
      "enunciado": "O Estado Novo (1937–1945) foi marcado por:",
      "alternativas": [
        "ampla autonomia partidária",
        "autoritarismo e centralização do poder",
        "parlamentarismo estável",
        "fim da censura",
        "eleições presidenciais anuais"
      ],
      "correta": 1,
      "explicacao": "Vargas fechou o Congresso, reprimiu opositores e estabeleceu censura.",
      "nivel": "difícil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Segunda Guerra",
      "enunciado": "A Força Expedicionária Brasileira combateu na Segunda Guerra Mundial principalmente:",
      "alternativas": [
        "na Itália",
        "no Japão",
        "na Noruega",
        "na Rússia",
        "no Egito"
      ],
      "correta": 0,
      "explicacao": "A FEB integrou a campanha aliada na Itália.",
      "nivel": "difícil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Ditadura Militar",
      "enunciado": "O golpe de 1964 resultou na instalação de um regime:",
      "alternativas": [
        "monárquico",
        "militar autoritário",
        "parlamentarista",
        "anarquista",
        "colonial"
      ],
      "correta": 1,
      "explicacao": "As Forças Armadas assumiram o poder e instauraram um regime autoritário.",
      "nivel": "difícil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "AI-5",
      "enunciado": "O Ato Institucional nº 5, de 1968, ampliou:",
      "alternativas": [
        "as liberdades civis",
        "os poderes repressivos do regime",
        "a autonomia sindical irrestrita",
        "o voto direto para presidente",
        "a liberdade de imprensa"
      ],
      "correta": 1,
      "explicacao": "O AI-5 permitiu medidas como cassações, fechamento do Congresso e suspensão de garantias.",
      "nivel": "difícil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Redemocratização",
      "enunciado": "A Constituição Federal atualmente em vigor foi promulgada em:",
      "alternativas": [
        "1967",
        "1979",
        "1985",
        "1988",
        "1992"
      ],
      "correta": 3,
      "explicacao": "A Constituição Cidadã foi promulgada em 5 de outubro de 1988.",
      "nivel": "difícil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "República",
      "enunciado": "A Proclamação da República, em 15 de novembro de 1889, encerrou:",
      "alternativas": [
        "o período colonial",
        "o Império brasileiro",
        "o Estado Novo",
        "a ditadura militar",
        "a Regência"
      ],
      "correta": 1,
      "explicacao": "O movimento militar de 1889 derrubou a monarquia e instituiu a República.",
      "nivel": "difícil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "Movimentos sociais",
      "enunciado": "A Revolta da Vacina, em 1904, ocorreu na cidade do Rio de Janeiro e esteve relacionada:",
      "alternativas": [
        "à vacinação obrigatória e reformas urbanas",
        "à abolição da escravidão",
        "à Guerra do Paraguai",
        "à criação da Petrobras",
        "à transferência da capital"
      ],
      "correta": 0,
      "explicacao": "A imposição da vacinação, em contexto de reformas urbanas autoritárias, desencadeou a revolta.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Cartografia",
      "enunciado": "A escala 1:100 000 significa que 1 cm no mapa representa, no terreno:",
      "alternativas": [
        "100 m",
        "500 m",
        "1 km",
        "10 km",
        "100 km"
      ],
      "correta": 2,
      "explicacao": "100 000 cm correspondem a 1 000 m, ou 1 km.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Coordenadas geográficas",
      "enunciado": "A latitude é medida a partir:",
      "alternativas": [
        "do Meridiano de Greenwich",
        "da Linha do Equador",
        "do Trópico de Capricórnio",
        "do Círculo Polar Ártico",
        "da Linha Internacional de Data"
      ],
      "correta": 1,
      "explicacao": "A latitude é a distância angular ao norte ou ao sul do Equador.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Fusos horários",
      "enunciado": "A Terra gira 360° em aproximadamente 24 horas. Assim, cada fuso teórico corresponde a:",
      "alternativas": [
        "5°",
        "10°",
        "15°",
        "20°",
        "30°"
      ],
      "correta": 2,
      "explicacao": "360° ÷ 24 = 15° por hora.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Relevo brasileiro",
      "enunciado": "As planícies são formas de relevo caracterizadas predominantemente por:",
      "alternativas": [
        "processos de sedimentação",
        "dobramentos modernos",
        "vulcanismo ativo",
        "altitudes sempre superiores a 2 000 m",
        "ausência de rios"
      ],
      "correta": 0,
      "explicacao": "Planícies são áreas relativamente planas onde predomina a deposição de sedimentos.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Clima",
      "enunciado": "O clima equatorial brasileiro apresenta, em geral:",
      "alternativas": [
        "baixas temperaturas o ano todo",
        "elevadas temperaturas e chuvas abundantes",
        "longa estação seca e frio intenso",
        "neve frequente",
        "chuvas apenas no inverno"
      ],
      "correta": 1,
      "explicacao": "A baixa latitude e a umidade amazônica favorecem calor e precipitação elevada.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Biomas",
      "enunciado": "A vegetação típica da Caatinga apresenta adaptações:",
      "alternativas": [
        "à elevada salinidade marinha",
        "à escassez de água",
        "ao frio polar",
        "às inundações permanentes",
        "à altitude alpina"
      ],
      "correta": 1,
      "explicacao": "Plantas xerófitas possuem adaptações para sobreviver à irregularidade das chuvas.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Amazônia",
      "enunciado": "Uma função ambiental importante da Floresta Amazônica é:",
      "alternativas": [
        "impedir qualquer evaporação",
        "participar dos ciclos de água e carbono",
        "eliminar os ventos alísios",
        "produzir correntes oceânicas",
        "reduzir a biodiversidade global"
      ],
      "correta": 1,
      "explicacao": "A floresta armazena carbono e influencia a evapotranspiração e os regimes de chuva.",
      "nivel": "média"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "População",
      "enunciado": "O crescimento vegetativo corresponde à diferença entre:",
      "alternativas": [
        "imigração e emigração",
        "natalidade e mortalidade",
        "população urbana e rural",
        "exportação e importação",
        "nascimentos e migração"
      ],
      "correta": 1,
      "explicacao": "Crescimento vegetativo = taxa de natalidade menos taxa de mortalidade.",
      "nivel": "média"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Urbanização",
      "enunciado": "A conurbação ocorre quando:",
      "alternativas": [
        "uma cidade perde toda a população",
        "manchas urbanas de municípios vizinhos se unem fisicamente",
        "a população retorna ao campo",
        "uma cidade deixa de ter serviços",
        "há redução da malha viária"
      ],
      "correta": 1,
      "explicacao": "Conurbação é a integração física de áreas urbanizadas contíguas.",
      "nivel": "média"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Industrialização",
      "enunciado": "A concentração industrial histórica no Sudeste brasileiro relaciona-se, entre outros fatores:",
      "alternativas": [
        "à inexistência de mercado consumidor",
        "à infraestrutura, capital e mercado consumidor",
        "à ausência de ferrovias",
        "à proibição da energia elétrica",
        "ao clima polar"
      ],
      "correta": 1,
      "explicacao": "Infraestrutura, capital acumulado e mercado consumidor favoreceram a concentração industrial.",
      "nivel": "média"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Agropecuária",
      "enunciado": "A expansão da fronteira agrícola no Cerrado foi favorecida por:",
      "alternativas": [
        "correção de solos e mecanização",
        "ausência de tecnologia",
        "clima polar",
        "proibição de fertilizantes",
        "relevo exclusivamente montanhoso"
      ],
      "correta": 0,
      "explicacao": "Tecnologias de correção da acidez do solo e mecanização ampliaram a produção agrícola.",
      "nivel": "média"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Hidrografia",
      "enunciado": "A Bacia Amazônica destaca-se por apresentar:",
      "alternativas": [
        "pequena extensão e baixo volume",
        "grande extensão e elevada disponibilidade hídrica",
        "rios temporários em toda a área",
        "ausência de afluentes",
        "drenagem exclusivamente endorreica"
      ],
      "correta": 1,
      "explicacao": "É a maior bacia hidrográfica do mundo em volume de água.",
      "nivel": "média"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Energia",
      "enunciado": "A fonte renovável que historicamente possui grande participação na matriz elétrica brasileira é:",
      "alternativas": [
        "carvão mineral",
        "energia hidrelétrica",
        "xisto betuminoso",
        "turfa",
        "urânio exclusivamente"
      ],
      "correta": 1,
      "explicacao": "A geração hidrelétrica tem participação histórica relevante na eletricidade brasileira.",
      "nivel": "média"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Globalização",
      "enunciado": "Uma característica da globalização econômica é:",
      "alternativas": [
        "isolamento completo dos mercados",
        "integração de fluxos de mercadorias, capitais e informações",
        "fim das redes de transporte",
        "eliminação das empresas transnacionais",
        "ausência de comércio internacional"
      ],
      "correta": 1,
      "explicacao": "A globalização intensifica conexões econômicas, financeiras, tecnológicas e culturais.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geopolítica",
      "enunciado": "O Mercosul é um bloco de integração regional criado inicialmente pelo:",
      "alternativas": [
        "Tratado de Assunção",
        "Tratado de Versalhes",
        "Acordo de Bretton Woods",
        "Tratado de Tordesilhas",
        "Pacto de Varsóvia"
      ],
      "correta": 0,
      "explicacao": "O Tratado de Assunção, de 1991, instituiu o Mercosul.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Regiões brasileiras",
      "enunciado": "O estado de Santa Catarina pertence à região:",
      "alternativas": [
        "Norte",
        "Nordeste",
        "Centro-Oeste",
        "Sudeste",
        "Sul"
      ],
      "correta": 4,
      "explicacao": "Santa Catarina integra a Região Sul, junto com Paraná e Rio Grande do Sul.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Migrações",
      "enunciado": "Êxodo rural é o deslocamento:",
      "alternativas": [
        "da cidade para o exterior",
        "do campo para a cidade",
        "entre países vizinhos",
        "da cidade para o campo",
        "entre capitais"
      ],
      "correta": 1,
      "explicacao": "Êxodo rural é a migração da população do campo para áreas urbanas.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Problemas ambientais",
      "enunciado": "O desmatamento pode contribuir diretamente para:",
      "alternativas": [
        "aumento da biodiversidade local",
        "erosão do solo e perda de habitats",
        "redução da emissão de carbono",
        "estabilização de todas as nascentes",
        "fim das ilhas de calor"
      ],
      "correta": 1,
      "explicacao": "A retirada da cobertura vegetal expõe o solo e reduz habitats naturais.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Climatologia",
      "enunciado": "O fenômeno El Niño está associado ao aquecimento anormal das águas superficiais do:",
      "alternativas": [
        "Atlântico Norte",
        "Pacífico Equatorial",
        "Oceano Índico Sul",
        "Mar Mediterrâneo",
        "Ártico"
      ],
      "correta": 1,
      "explicacao": "El Niño envolve aquecimento anormal das águas do Pacífico Equatorial central e oriental.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Território brasileiro",
      "enunciado": "O Brasil é atravessado pelos paralelos:",
      "alternativas": [
        "Equador e Trópico de Capricórnio",
        "Greenwich e Círculo Polar Ártico",
        "Trópico de Câncer e Círculo Polar Antártico",
        "Equador e Trópico de Câncer",
        "Greenwich e Equador"
      ],
      "correta": 0,
      "explicacao": "A Linha do Equador atravessa o norte do país e o Trópico de Capricórnio atravessa a porção sul.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Verb to be",
      "enunciado": "Choose the correct option: “The soldiers ___ ready.”",
      "alternativas": [
        "am",
        "is",
        "are",
        "be",
        "was"
      ],
      "correta": 2,
      "explicacao": "The subject “soldiers” is plural, so the correct form is “are”.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Simple Present",
      "enunciado": "Choose the correct option: “She ___ English every day.”",
      "alternativas": [
        "study",
        "studies",
        "studying",
        "studied",
        "is study"
      ],
      "correta": 1,
      "explicacao": "With he/she/it, the simple present usually takes -s or -es.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Present Continuous",
      "enunciado": "Complete: “They ___ training now.”",
      "alternativas": [
        "is",
        "am",
        "are",
        "be",
        "was"
      ],
      "correta": 2,
      "explicacao": "Present continuous uses am/is/are + verb-ing; “they are training”.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Simple Past",
      "enunciado": "Complete: “We ___ the museum yesterday.”",
      "alternativas": [
        "visit",
        "visits",
        "visited",
        "visiting",
        "are visit"
      ],
      "correta": 2,
      "explicacao": "“Yesterday” indicates past time; the regular past form is “visited”.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Future",
      "enunciado": "Choose the correct form: “I think it ___ rain tomorrow.”",
      "alternativas": [
        "will",
        "was",
        "has",
        "did",
        "would have"
      ],
      "correta": 0,
      "explicacao": "“Will” is commonly used for predictions about the future.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Pronouns",
      "enunciado": "Complete: “This is Maria. ___ is my sister.”",
      "alternativas": [
        "He",
        "She",
        "It",
        "They",
        "We"
      ],
      "correta": 1,
      "explicacao": "“She” is the subject pronoun used for a female person.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Possessive adjectives",
      "enunciado": "Complete: “The cadet forgot ___ notebook.”",
      "alternativas": [
        "he",
        "him",
        "his",
        "hers",
        "they"
      ],
      "correta": 2,
      "explicacao": "“His” is the possessive adjective referring to a male owner.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Articles",
      "enunciado": "Choose the correct article: “He is ___ honest man.”",
      "alternativas": [
        "a",
        "an",
        "the",
        "no article",
        "some"
      ],
      "correta": 1,
      "explicacao": "“Honest” begins with a vowel sound, so “an” is used.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Prepositions",
      "enunciado": "Complete: “The class starts ___ 8 o’clock.”",
      "alternativas": [
        "in",
        "on",
        "at",
        "by",
        "from"
      ],
      "correta": 2,
      "explicacao": "Use “at” with specific clock times.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Comparatives",
      "enunciado": "Choose the correct form: “This exercise is ___ than the previous one.”",
      "alternativas": [
        "easy",
        "easier",
        "easiest",
        "more easy",
        "most easy"
      ],
      "correta": 1,
      "explicacao": "For a short adjective ending in consonant + y, change y to i and add -er.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Superlatives",
      "enunciado": "Complete: “Mount Everest is the ___ mountain above sea level.”",
      "alternativas": [
        "high",
        "higher",
        "highest",
        "most high",
        "more high"
      ],
      "correta": 2,
      "explicacao": "The superlative form of “high” is “highest”.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the best option: “You ___ wear a helmet; it is mandatory.”",
      "alternativas": [
        "might",
        "must",
        "could",
        "would",
        "may"
      ],
      "correta": 1,
      "explicacao": "“Must” expresses obligation or necessity.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "There is / There are",
      "enunciado": "Complete: “___ many books on the table.”",
      "alternativas": [
        "There is",
        "There are",
        "It is",
        "They is",
        "There be"
      ],
      "correta": 1,
      "explicacao": "Use “there are” with the plural noun “books”.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Quantifiers",
      "enunciado": "Complete: “There isn’t ___ water left.”",
      "alternativas": [
        "many",
        "a few",
        "much",
        "several",
        "few"
      ],
      "correta": 2,
      "explicacao": "“Much” is used with uncountable nouns such as “water”.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Conditionals",
      "enunciado": "Complete: “If it rains, we ___ at home.”",
      "alternativas": [
        "stay",
        "stayed",
        "will stay",
        "would stayed",
        "staying"
      ],
      "correta": 2,
      "explicacao": "First conditional: if + present simple, will + base verb.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Passive voice",
      "enunciado": "Choose the correct passive form: “The orders ___ by the officer.”",
      "alternativas": [
        "gave",
        "was give",
        "were given",
        "are giving",
        "has gave"
      ],
      "correta": 2,
      "explicacao": "Past simple passive: was/were + past participle; “orders” is plural.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Relative pronouns",
      "enunciado": "Complete: “The man ___ teaches us is from Brazil.”",
      "alternativas": [
        "which",
        "where",
        "who",
        "when",
        "whose"
      ],
      "correta": 2,
      "explicacao": "“Who” refers to a person functioning as the subject of the relative clause.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Reading comprehension",
      "enunciado": "Read: “The library closes at 6 p.m.” What time does it close?",
      "alternativas": [
        "At 4 p.m.",
        "At 5 p.m.",
        "At 6 p.m.",
        "At 7 p.m.",
        "At 8 p.m."
      ],
      "correta": 2,
      "explicacao": "The sentence explicitly states that the library closes at 6 p.m.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Adverbs",
      "enunciado": "Choose the correct word: “She speaks English ___.”",
      "alternativas": [
        "fluent",
        "fluently",
        "fluency",
        "more fluent",
        "fluentest"
      ],
      "correta": 1,
      "explicacao": "An adverb of manner modifies “speaks”; “fluently” is the adverb.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Phrasal verbs",
      "enunciado": "In “Please turn off the lights”, “turn off” means:",
      "alternativas": [
        "increase",
        "switch off",
        "look for",
        "put on",
        "take after"
      ],
      "correta": 1,
      "explicacao": "“Turn off” means to switch a device or light off.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "Quanto é 25% de 200?",
      "alternativas": [
        "25",
        "40",
        "50",
        "60",
        "75"
      ],
      "correta": 2,
      "explicacao": "25% = 1/4; 200 ÷ 4 = 50.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "Resolva: 3x + 5 = 20.",
      "alternativas": [
        "3",
        "4",
        "5",
        "6",
        "7"
      ],
      "correta": 2,
      "explicacao": "3x = 20 − 5 = 15; x = 5.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "A fração 3/4 corresponde a qual porcentagem?",
      "alternativas": [
        "25%",
        "50%",
        "60%",
        "75%",
        "80%"
      ],
      "correta": 3,
      "explicacao": "3 ÷ 4 = 0,75 = 75%.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "Qual é a raiz quadrada de 144?",
      "alternativas": [
        "10",
        "11",
        "12",
        "13",
        "14"
      ],
      "correta": 2,
      "explicacao": "12 × 12 = 144.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "Um produto de R$ 80 teve aumento de 10%. Qual o novo preço?",
      "alternativas": [
        "R$ 82",
        "R$ 86",
        "R$ 88",
        "R$ 90",
        "R$ 92"
      ],
      "correta": 2,
      "explicacao": "10% de 80 é 8; 80 + 8 = 88.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "A soma dos ângulos internos de um triângulo é:",
      "alternativas": [
        "90°",
        "120°",
        "180°",
        "270°",
        "360°"
      ],
      "correta": 2,
      "explicacao": "A soma dos ângulos internos de qualquer triângulo é 180°.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "Se 5 cadernos custam R$ 30, quanto custam 2 cadernos iguais?",
      "alternativas": [
        "R$ 10",
        "R$ 12",
        "R$ 15",
        "R$ 18",
        "R$ 20"
      ],
      "correta": 1,
      "explicacao": "Cada caderno custa 30 ÷ 5 = 6 reais; 2 custam 12 reais.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "Qual é o valor de 2³ + 3²?",
      "alternativas": [
        "13",
        "15",
        "17",
        "18",
        "20"
      ],
      "correta": 2,
      "explicacao": "2³ = 8 e 3² = 9; 8 + 9 = 17.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "Um terreno retangular mede 10 m por 6 m. Qual é sua área?",
      "alternativas": [
        "16 m²",
        "30 m²",
        "40 m²",
        "60 m²",
        "80 m²"
      ],
      "correta": 3,
      "explicacao": "Área do retângulo = base × altura = 10 × 6 = 60 m².",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática básica",
      "enunciado": "Em uma PA de primeiro termo 4 e razão 2, o quinto termo é:",
      "alternativas": [
        "8",
        "10",
        "12",
        "14",
        "16"
      ],
      "correta": 2,
      "explicacao": "a5 = 4 + (5 − 1) × 2 = 12.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Qual é o valor de x na equação 3x + 7 = 28?",
      "alternativas": [
        "5",
        "6",
        "7",
        "8",
        "9"
      ],
      "correta": 2,
      "explicacao": "3x = 28 − 7 = 21; x = 7.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva a equação 5x − 12 = 3x + 8.",
      "alternativas": [
        "4",
        "5",
        "8",
        "10",
        "12"
      ],
      "correta": 3,
      "explicacao": "5x − 3x = 8 + 12; 2x = 20; x = 10.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "O valor de x em (x + 3)/2 = 9 é:",
      "alternativas": [
        "9",
        "12",
        "15",
        "18",
        "21"
      ],
      "correta": 2,
      "explicacao": "x + 3 = 18; x = 15.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva 2(x − 4) = 18.",
      "alternativas": [
        "9",
        "13",
        "15",
        "18",
        "22"
      ],
      "correta": 1,
      "explicacao": "2x − 8 = 18; 2x = 26; x = 13.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "O triplo de um número, diminuído de 5, é igual a 22. Qual é esse número?",
      "alternativas": [
        "7",
        "8",
        "9",
        "10",
        "27"
      ],
      "correta": 2,
      "explicacao": "3x − 5 = 22; 3x = 27; x = 9.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva x/3 + x/2 = 10.",
      "alternativas": [
        "6",
        "8",
        "10",
        "12",
        "15"
      ],
      "correta": 3,
      "explicacao": "mmc = 6: 2x + 3x = 60; 5x = 60; x = 12.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A soma de dois números inteiros consecutivos é 59. Qual é o maior deles?",
      "alternativas": [
        "26",
        "27",
        "28",
        "29",
        "30"
      ],
      "correta": 4,
      "explicacao": "x + (x + 1) = 59; 2x = 58; x = 29. O maior é 30.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva 4(x + 1) − 3(x − 2) = 15.",
      "alternativas": [
        "-1",
        "1",
        "3",
        "4",
        "5"
      ],
      "correta": 4,
      "explicacao": "4x + 4 − 3x + 6 = 15; x + 10 = 15; x = 5.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A idade de um pai é o triplo da idade de seu filho. Juntos, têm 48 anos. Qual é a idade do pai?",
      "alternativas": [
        "12",
        "24",
        "30",
        "36",
        "40"
      ],
      "correta": 3,
      "explicacao": "f + 3f = 48; f = 12; pai = 3·12 = 36.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Qual é a solução de 6x + 9 = 4x − 3?",
      "alternativas": [
        "-6",
        "-3",
        "3",
        "6",
        "12"
      ],
      "correta": 0,
      "explicacao": "6x − 4x = −3 − 9; 2x = −12; x = −6.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um soldado percorreu 45 km em três dias: x km no 1º dia, x + 5 km no 2º e 2x km no 3º. Quantos quilômetros percorreu no 1º dia?",
      "alternativas": [
        "6",
        "8",
        "9",
        "10",
        "12"
      ],
      "correta": 3,
      "explicacao": "x + (x + 5) + 2x = 45; 4x = 40; x = 10.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Qual é o valor de x em 0,5x + 1,5 = 4?",
      "alternativas": [
        "5",
        "6",
        "8",
        "10",
        "12"
      ],
      "correta": 0,
      "explicacao": "0,5x = 4 − 1,5 = 2,5; x = 2,5 ÷ 0,5 = 5.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um caderno custa R$ x e uma caneta custa R$ 3 a menos que o caderno. Se 2 cadernos e 3 canetas custam R$ 36, qual é o preço do caderno?",
      "alternativas": [
        "R$ 3",
        "R$ 5",
        "R$ 6",
        "R$ 8",
        "R$ 9"
      ],
      "correta": 4,
      "explicacao": "2x + 3(x − 3) = 36; 5x − 9 = 36; 5x = 45; x = 9.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Qual é a raiz da equação (2x − 1)/3 = (x + 4)/2?",
      "alternativas": [
        "14",
        "16",
        "18",
        "20",
        "22"
      ],
      "correta": 0,
      "explicacao": "2(2x − 1) = 3(x + 4); 4x − 2 = 3x + 12; x = 14.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A metade de um número, somada a 7, resulta em 19. Qual é esse número?",
      "alternativas": [
        "12",
        "24",
        "26",
        "31",
        "38"
      ],
      "correta": 1,
      "explicacao": "x/2 + 7 = 19; x/2 = 12; x = 24.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um terreno retangular tem comprimento igual ao dobro da largura e perímetro de 54 m. Qual é a largura?",
      "alternativas": [
        "6",
        "9",
        "12",
        "18",
        "27"
      ],
      "correta": 1,
      "explicacao": "2(2x + x) = 54; 6x = 54; x = 9 m.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Se 3(2x − 1) = 5x + 4, então x é igual a:",
      "alternativas": [
        "1",
        "3",
        "5",
        "7",
        "9"
      ],
      "correta": 3,
      "explicacao": "6x − 3 = 5x + 4; x = 7.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Em uma turma, 2/5 dos alunos são mulheres e os outros 18 são homens. Quantos alunos há na turma?",
      "alternativas": [
        "24",
        "30",
        "36",
        "45",
        "50"
      ],
      "correta": 1,
      "explicacao": "Os homens são 3/5 do total: 3x/5 = 18; x = 30.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Se 2x − 3 = −x + 9, qual é o valor de x²?",
      "alternativas": [
        "4",
        "8",
        "9",
        "12",
        "16"
      ],
      "correta": 4,
      "explicacao": "3x = 12; x = 4; logo x² = 16.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Uma corrida de táxi custa R$ 5,00 de bandeirada mais R$ 2,00 por quilômetro rodado. Se o passageiro pagou R$ 29,00, quantos quilômetros percorreu?",
      "alternativas": [
        "10",
        "11",
        "12",
        "14",
        "17"
      ],
      "correta": 2,
      "explicacao": "5 + 2x = 29; 2x = 24; x = 12 km.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva a equação 2x + 9 = 25.",
      "alternativas": [
        "2",
        "5",
        "6",
        "7",
        "8"
      ],
      "correta": 4,
      "explicacao": "2x = 25 − 9 = 16; x = 8.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Qual é o valor de x em x − 14 = 6?",
      "alternativas": [
        "-8",
        "8",
        "14",
        "20",
        "84"
      ],
      "correta": 3,
      "explicacao": "x = 6 + 14 = 20.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva 4x = 36 − 2x.",
      "alternativas": [
        "6",
        "9",
        "12",
        "18",
        "36"
      ],
      "correta": 0,
      "explicacao": "4x + 2x = 36; 6x = 36; x = 6.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "O dobro de um número, somado a 6, é igual a 20. Qual é esse número?",
      "alternativas": [
        "4",
        "7",
        "10",
        "13",
        "14"
      ],
      "correta": 1,
      "explicacao": "2x + 6 = 20; 2x = 14; x = 7.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um número somado à sua metade resulta em 27. Qual é esse número?",
      "alternativas": [
        "9",
        "13",
        "15",
        "18",
        "27"
      ],
      "correta": 3,
      "explicacao": "x + x/2 = 27; 3x/2 = 27; x = 18.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Se 7x − 3 = 4x + 12, então x é igual a:",
      "alternativas": [
        "3",
        "5",
        "8",
        "9",
        "15"
      ],
      "correta": 1,
      "explicacao": "7x − 4x = 12 + 3; 3x = 15; x = 5.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Em um quartel, o número de soldados é o quádruplo do número de cabos. Se há 75 militares no total (soldados e cabos), quantos são os soldados?",
      "alternativas": [
        "15",
        "45",
        "50",
        "60",
        "75"
      ],
      "correta": 3,
      "explicacao": "c + 4c = 75; c = 15; soldados = 4·15 = 60.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva (3x − 2)/4 = 4.",
      "alternativas": [
        "2",
        "3",
        "4",
        "5",
        "6"
      ],
      "correta": 4,
      "explicacao": "3x − 2 = 16; 3x = 18; x = 6.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva 3(x + 2) = 2(x + 9).",
      "alternativas": [
        "6",
        "9",
        "12",
        "15",
        "18"
      ],
      "correta": 2,
      "explicacao": "3x + 6 = 2x + 18; x = 12.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Uma caixa tem 48 balas. Dão-se x balas a Ana, 2x a Bia e sobram 12 na caixa. Quantas balas recebeu Bia?",
      "alternativas": [
        "12",
        "16",
        "24",
        "30",
        "36"
      ],
      "correta": 2,
      "explicacao": "x + 2x + 12 = 48; 3x = 36; x = 12. Bia recebeu 2·12 = 24.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A soma de três números inteiros consecutivos é 96. Qual é o menor deles?",
      "alternativas": [
        "30",
        "31",
        "32",
        "33",
        "34"
      ],
      "correta": 1,
      "explicacao": "x + (x + 1) + (x + 2) = 96; 3x = 93; x = 31.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um pai tem 40 anos e o filho tem 10. Daqui a quantos anos a idade do pai será o triplo da idade do filho?",
      "alternativas": [
        "5",
        "6",
        "8",
        "10",
        "15"
      ],
      "correta": 0,
      "explicacao": "40 + t = 3(10 + t); 40 + t = 30 + 3t; 2t = 10; t = 5.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Qual é o valor de x em 1,2x − 0,8 = 0,4x + 2,4?",
      "alternativas": [
        "3",
        "4",
        "5",
        "8",
        "16"
      ],
      "correta": 1,
      "explicacao": "1,2x − 0,4x = 2,4 + 0,8; 0,8x = 3,2; x = 4.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um reservatório perdeu 30% da água e restaram 140 litros. Quantos litros havia inicialmente?",
      "alternativas": [
        "100",
        "120",
        "180",
        "200",
        "420"
      ],
      "correta": 3,
      "explicacao": "0,7x = 140; x = 200.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva x/4 − 1 = x/6 + 1.",
      "alternativas": [
        "12",
        "18",
        "24",
        "36",
        "48"
      ],
      "correta": 2,
      "explicacao": "x/4 − x/6 = 2; (3x − 2x)/12 = 2; x = 24.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Dois números somam 40 e um deles excede o outro em 8 unidades. Qual é o maior?",
      "alternativas": [
        "16",
        "18",
        "20",
        "22",
        "24"
      ],
      "correta": 4,
      "explicacao": "x + (x + 8) = 40; 2x = 32; x = 16. O maior é 24.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva (x + 2)/3 + (x + 1)/4 = 5.",
      "alternativas": [
        "7",
        "9",
        "11",
        "12",
        "14"
      ],
      "correta": 0,
      "explicacao": "mmc = 12: 4(x + 2) + 3(x + 1) = 60; 7x + 11 = 60; 7x = 49; x = 7.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Para que valor de m a equação (m − 2)x = 8 tem solução x = 4?",
      "alternativas": [
        "-4",
        "-2",
        "0",
        "2",
        "4"
      ],
      "correta": 4,
      "explicacao": "(m − 2)·4 = 8; m − 2 = 2; m = 4.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Para que valor de k a equação 2x + k = 3x − 4 admite x = −2 como solução?",
      "alternativas": [
        "-10",
        "-6",
        "-2",
        "2",
        "6"
      ],
      "correta": 1,
      "explicacao": "2(−2) + k = 3(−2) − 4; −4 + k = −10; k = −6.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Quantas soluções reais tem a equação 2(x + 3) = 2x + 5?",
      "alternativas": [
        "nenhuma",
        "uma",
        "duas",
        "três",
        "infinitas"
      ],
      "correta": 0,
      "explicacao": "2x + 6 = 2x + 5 leva a 6 = 5, que é impossível. A equação não tem solução.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Os 3/5 de um número, aumentados de 4, resultam em esse número diminuído de 6. Qual é o número?",
      "alternativas": [
        "20",
        "25",
        "30",
        "40",
        "50"
      ],
      "correta": 1,
      "explicacao": "3x/5 + 4 = x − 6; 10 = 2x/5; x = 25.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um comerciante vendeu uma mercadoria por R$ 150,00, obtendo lucro de 25% sobre o custo. Qual foi o custo?",
      "alternativas": [
        "R$ 100,00",
        "R$ 112,50",
        "R$ 120,00",
        "R$ 125,00",
        "R$ 187,50"
      ],
      "correta": 2,
      "explicacao": "1,25·c = 150; c = 120.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Em uma prova de 60 questões, Marcos acertou o triplo do número de questões que errou (todas foram respondidas). Quantas questões ele acertou?",
      "alternativas": [
        "15",
        "30",
        "40",
        "45",
        "60"
      ],
      "correta": 3,
      "explicacao": "e + 3e = 60; e = 15; acertos = 3·15 = 45.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A soma das idades de Pedro e João é 36. Há 3 anos, Pedro tinha o dobro da idade de João. Qual é a idade atual de Pedro?",
      "alternativas": [
        "13",
        "20",
        "23",
        "26",
        "36"
      ],
      "correta": 2,
      "explicacao": "p + j = 36 e p − 3 = 2(j − 3), logo p = 2j − 3. Então 3j − 3 = 36; j = 13 e p = 23.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Dois trens partem ao mesmo tempo de cidades distantes 450 km, em sentidos contrários, a 40 km/h e 50 km/h. Depois de quanto tempo se cruzam?",
      "alternativas": [
        "2 h",
        "3 h",
        "4 h",
        "4 h 30 min",
        "5 h"
      ],
      "correta": 4,
      "explicacao": "Velocidade de aproximação: 40 + 50 = 90 km/h; t = 450/90 = 5 h.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Uma torneira despeja 12 litros por minuto em um tanque de 600 litros que já contém 120 litros. Em quantos minutos o tanque ficará cheio?",
      "alternativas": [
        "30",
        "40",
        "45",
        "50",
        "60"
      ],
      "correta": 1,
      "explicacao": "120 + 12t = 600; 12t = 480; t = 40 min.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "O perímetro de um retângulo é 40 cm e o comprimento excede a largura em 4 cm. Qual é a área desse retângulo?",
      "alternativas": [
        "60",
        "72",
        "80",
        "84",
        "96"
      ],
      "correta": 4,
      "explicacao": "2(w + w + 4) = 40; 4w + 8 = 40; w = 8 e comprimento 12. Área = 8·12 = 96 cm².",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva (2/3)x − 1/2 = (1/6)x + 2.",
      "alternativas": [
        "2",
        "4",
        "5",
        "6",
        "10"
      ],
      "correta": 2,
      "explicacao": "Multiplicando por 6: 4x − 3 = x + 12; 3x = 15; x = 5.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Em um teste de 20 questões, cada acerto vale 5 pontos e cada erro desconta 2 pontos. Lucas fez 65 pontos. Quantas questões acertou?",
      "alternativas": [
        "10",
        "12",
        "14",
        "15",
        "16"
      ],
      "correta": 3,
      "explicacao": "5a − 2(20 − a) = 65; 7a − 40 = 65; a = 15.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Qual palavra é um substantivo?",
      "alternativas": [
        "correr",
        "bonito",
        "mesa",
        "rapidamente",
        "entre"
      ],
      "correta": 2,
      "explicacao": "Mesa nomeia um ser/objeto, portanto é substantivo.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Na frase 'O aluno estudou muito', o sujeito é:",
      "alternativas": [
        "estudou",
        "muito",
        "O aluno",
        "aluno estudou",
        "inexistente"
      ],
      "correta": 2,
      "explicacao": "O termo sobre o qual se declara algo é 'O aluno'.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "O plural de 'cidadão' é:",
      "alternativas": [
        "cidadões",
        "cidadães",
        "cidadãos",
        "cidadãoses",
        "cidadans"
      ],
      "correta": 2,
      "explicacao": "O plural consagrado de cidadão é cidadãos.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Qual alternativa apresenta um verbo no passado?",
      "alternativas": [
        "estudo",
        "estudarei",
        "estudava",
        "estudar",
        "estudando"
      ],
      "correta": 2,
      "explicacao": "Estudava é forma verbal do pretérito imperfeito.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "A palavra 'felizmente' é classificada como:",
      "alternativas": [
        "substantivo",
        "advérbio",
        "pronome",
        "artigo",
        "preposição"
      ],
      "correta": 1,
      "explicacao": "O sufixo -mente forma advérbios de modo.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Assinale o antônimo de 'generoso'.",
      "alternativas": [
        "bondoso",
        "solidário",
        "egoísta",
        "amável",
        "gentil"
      ],
      "correta": 2,
      "explicacao": "Egoísta expressa sentido contrário a generoso.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Qual frase apresenta pontuação adequada?",
      "alternativas": [
        "Vamos estudar pessoal.",
        "Vamos estudar, pessoal!",
        "Vamos, estudar pessoal.",
        "Vamos estudar pessoal,",
        "Vamos estudar; pessoal?"
      ],
      "correta": 1,
      "explicacao": "A vírgula separa o vocativo 'pessoal'.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Em 'Ela é tão rápida quanto o irmão', há ideia de:",
      "alternativas": [
        "causa",
        "comparação",
        "oposição",
        "conclusão",
        "dúvida"
      ],
      "correta": 1,
      "explicacao": "A expressão 'tão... quanto' estabelece comparação.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Qual palavra está acentuada corretamente?",
      "alternativas": [
        "lapis",
        "arvore",
        "também",
        "voce",
        "cafe"
      ],
      "correta": 2,
      "explicacao": "Também é oxítona terminada em -em e recebe acento.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "A palavra 'mas' pode ser substituída, mantendo o sentido, por:",
      "alternativas": [
        "portanto",
        "porém",
        "porque",
        "quando",
        "logo"
      ],
      "correta": 1,
      "explicacao": "Mas é conjunção adversativa, equivalente a porém.",
      "nivel": "média"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "Quem chegou à região que hoje corresponde ao Brasil em 1500, segundo a narrativa tradicional?",
      "alternativas": [
        "Cristóvão Colombo",
        "Pedro Álvares Cabral",
        "Vasco da Gama",
        "Martim Afonso",
        "Tomé de Sousa"
      ],
      "correta": 1,
      "explicacao": "A expedição portuguesa comandada por Pedro Álvares Cabral chegou em abril de 1500.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "Qual foi a primeira capital do Brasil colonial?",
      "alternativas": [
        "Rio de Janeiro",
        "São Paulo",
        "Salvador",
        "Brasília",
        "Recife"
      ],
      "correta": 2,
      "explicacao": "Salvador foi fundada como capital do Governo-Geral em 1549.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "A atividade econômica que marcou o ciclo do ouro no século XVIII ocorreu principalmente em:",
      "alternativas": [
        "Minas Gerais",
        "Amazonas",
        "Acre",
        "Mato Grosso do Sul",
        "Rio Grande do Norte"
      ],
      "correta": 0,
      "explicacao": "A mineração teve grande destaque na região das Minas Gerais.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "Quem assinou a Lei Áurea?",
      "alternativas": [
        "Dom Pedro I",
        "Dom Pedro II",
        "Princesa Isabel",
        "Getúlio Vargas",
        "Deodoro da Fonseca"
      ],
      "correta": 2,
      "explicacao": "A princesa Isabel assinou a Lei Áurea em 13 de maio de 1888.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "Em que ano ocorreu a Proclamação da República?",
      "alternativas": [
        "1822",
        "1831",
        "1888",
        "1889",
        "1930"
      ],
      "correta": 3,
      "explicacao": "A República foi proclamada em 15 de novembro de 1889.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "A Guerra do Paraguai ocorreu no século:",
      "alternativas": [
        "XVII",
        "XVIII",
        "XIX",
        "XX",
        "XXI"
      ],
      "correta": 2,
      "explicacao": "O conflito ocorreu entre 1864 e 1870, no século XIX.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "A capital brasileira foi transferida para Brasília em:",
      "alternativas": [
        "1945",
        "1950",
        "1960",
        "1964",
        "1988"
      ],
      "correta": 2,
      "explicacao": "Brasília foi inaugurada em 21 de abril de 1960.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "O movimento conhecido como Diretas Já defendia:",
      "alternativas": [
        "voto censitário",
        "eleições diretas para presidente",
        "volta da monarquia",
        "fim do Congresso",
        "fim dos partidos"
      ],
      "correta": 1,
      "explicacao": "A campanha reivindicava eleições diretas para a Presidência da República.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "A Inconfidência Mineira ocorreu em:",
      "alternativas": [
        "1500",
        "1640",
        "1789",
        "1822",
        "1889"
      ],
      "correta": 2,
      "explicacao": "A conspiração ocorreu em 1789, em Minas Gerais.",
      "nivel": "fácil"
    },
    {
      "materia": "História do Brasil",
      "assunto": "História do Brasil",
      "enunciado": "O período do Estado Novo foi governado por:",
      "alternativas": [
        "Juscelino Kubitschek",
        "Getúlio Vargas",
        "Jânio Quadros",
        "João Goulart",
        "Eurico Gaspar Dutra"
      ],
      "correta": 1,
      "explicacao": "Getúlio Vargas instaurou o Estado Novo em 1937.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "Qual é o maior estado brasileiro em extensão territorial?",
      "alternativas": [
        "Amazonas",
        "Pará",
        "Mato Grosso",
        "Minas Gerais",
        "Bahia"
      ],
      "correta": 0,
      "explicacao": "O Amazonas é o maior estado brasileiro em área.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "Qual é a capital de Santa Catarina?",
      "alternativas": [
        "Joinville",
        "Blumenau",
        "Florianópolis",
        "Chapecó",
        "Lages"
      ],
      "correta": 2,
      "explicacao": "Florianópolis é a capital catarinense.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "O rio São Francisco atravessa áreas de qual região brasileira?",
      "alternativas": [
        "Norte",
        "Nordeste",
        "Sul",
        "Centro-Oeste apenas",
        "Sudeste apenas"
      ],
      "correta": 1,
      "explicacao": "O rio percorre áreas do Sudeste e do Nordeste, sendo muito importante para este último.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "O bioma predominante no interior do Nordeste semiárido é:",
      "alternativas": [
        "Pampa",
        "Pantanal",
        "Caatinga",
        "Mata de Araucárias",
        "Amazônia"
      ],
      "correta": 2,
      "explicacao": "A Caatinga é o bioma característico do semiárido nordestino.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "Qual linha imaginária divide a Terra em hemisférios Norte e Sul?",
      "alternativas": [
        "Greenwich",
        "Trópico de Câncer",
        "Linha do Equador",
        "Trópico de Capricórnio",
        "Círculo Polar Ártico"
      ],
      "correta": 2,
      "explicacao": "A Linha do Equador corresponde à latitude 0°.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "A região brasileira com maior número de estados é:",
      "alternativas": [
        "Sul",
        "Sudeste",
        "Centro-Oeste",
        "Nordeste",
        "Norte"
      ],
      "correta": 3,
      "explicacao": "O Nordeste possui nove estados.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "A principal característica do clima semiárido é:",
      "alternativas": [
        "chuvas abundantes o ano todo",
        "baixa umidade e chuvas irregulares",
        "neve frequente",
        "frio constante",
        "chuvas diárias intensas"
      ],
      "correta": 1,
      "explicacao": "O semiárido apresenta precipitações escassas e irregulares.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "O movimento de rotação da Terra está relacionado à ocorrência de:",
      "alternativas": [
        "estações do ano",
        "dias e noites",
        "marés exclusivamente",
        "eclipses solares",
        "terremotos"
      ],
      "correta": 1,
      "explicacao": "A rotação é o giro da Terra em torno do próprio eixo, produzindo dias e noites.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "A atividade econômica ligada ao cultivo de alimentos e criação de animais é:",
      "alternativas": [
        "extrativismo mineral",
        "agropecuária",
        "indústria de base",
        "comércio exterior",
        "turismo"
      ],
      "correta": 1,
      "explicacao": "Agropecuária reúne agricultura e pecuária.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia do Brasil",
      "assunto": "Geografia do Brasil",
      "enunciado": "O processo de crescimento da população que vive nas cidades é chamado de:",
      "alternativas": [
        "ruralização",
        "urbanização",
        "desertificação",
        "industrialização",
        "êxodo internacional"
      ],
      "correta": 1,
      "explicacao": "Urbanização é o aumento da proporção da população urbana.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Choose the correct plural: 'one book, two ___'.",
      "alternativas": [
        "book",
        "books",
        "bookes",
        "bookies",
        "book's"
      ],
      "correta": 1,
      "explicacao": "Regular nouns usually form the plural by adding -s.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "What is the opposite of 'hot'?",
      "alternativas": [
        "warm",
        "cold",
        "high",
        "fast",
        "old"
      ],
      "correta": 1,
      "explicacao": "Cold is the opposite of hot.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Complete: 'I ___ a student.'",
      "alternativas": [
        "am",
        "is",
        "are",
        "be",
        "being"
      ],
      "correta": 0,
      "explicacao": "The pronoun I is used with am.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "What does 'Good morning' mean?",
      "alternativas": [
        "Boa noite",
        "Boa tarde",
        "Bom dia",
        "Até logo",
        "Obrigado"
      ],
      "correta": 2,
      "explicacao": "Good morning is a greeting used in the morning.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Choose the correct option: 'They ___ happy.'",
      "alternativas": [
        "am",
        "is",
        "are",
        "be",
        "was"
      ],
      "correta": 2,
      "explicacao": "They is plural and takes are in the present of to be.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "The word 'teacher' means:",
      "alternativas": [
        "médico",
        "professor",
        "motorista",
        "soldado",
        "engenheiro"
      ],
      "correta": 1,
      "explicacao": "Teacher means professor/professora.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Complete: 'He ___ football on Sundays.'",
      "alternativas": [
        "play",
        "plays",
        "playing",
        "played",
        "are play"
      ],
      "correta": 1,
      "explicacao": "In the simple present, he/she/it normally takes -s on the verb.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "What is the meaning of 'water'?",
      "alternativas": [
        "fogo",
        "terra",
        "água",
        "vento",
        "madeira"
      ],
      "correta": 2,
      "explicacao": "Water means água.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Choose the correct article: '___ apple'.",
      "alternativas": [
        "a",
        "an",
        "thee",
        "some",
        "any"
      ],
      "correta": 1,
      "explicacao": "An is used before a vowel sound; apple begins with a vowel sound.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "What is the past of 'go'?",
      "alternativas": [
        "goed",
        "goes",
        "went",
        "gone",
        "going"
      ],
      "correta": 2,
      "explicacao": "Went is the simple past form of go.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “Passengers ___ fasten their seat belts during take-off.”",
      "alternativas": [
        "can",
        "might",
        "must",
        "would",
        "could"
      ],
      "correta": 2,
      "explicacao": "“Must” expresses obligation: seat belts are mandatory during take-off.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “My little brother is only three, but he ___ already read simple words.”",
      "alternativas": [
        "can",
        "must",
        "shall",
        "ought",
        "need"
      ],
      "correta": 0,
      "explicacao": "“Can” expresses ability in the present.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “___ I come in, sir?”",
      "alternativas": [
        "Must",
        "Ought",
        "May",
        "Will",
        "Dare"
      ],
      "correta": 2,
      "explicacao": "“May” is used to ask for permission politely.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “You ___ smoke in this area. It is forbidden.”",
      "alternativas": [
        "don't have to",
        "mustn't",
        "may",
        "might",
        "would"
      ],
      "correta": 1,
      "explicacao": "“Mustn't” expresses prohibition.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “You ___ come to the meeting if you don't want to. It is optional.”",
      "alternativas": [
        "mustn't",
        "can't",
        "shouldn't",
        "don't have to",
        "couldn't"
      ],
      "correta": 3,
      "explicacao": "“Don't have to” expresses absence of obligation.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “Take your jacket. It ___ rain later.”",
      "alternativas": [
        "can't",
        "mustn't",
        "needn't",
        "might",
        "wouldn't"
      ],
      "correta": 3,
      "explicacao": "“Might” expresses a possibility.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “You have a fever and a cough. You ___ see a doctor.”",
      "alternativas": [
        "can't",
        "mustn't",
        "should",
        "shouldn't",
        "couldn't"
      ],
      "correta": 2,
      "explicacao": "“Should” is used to give advice.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “When I was a child, I ___ swim very well.”",
      "alternativas": [
        "can",
        "could",
        "must",
        "may",
        "shall"
      ],
      "correta": 1,
      "explicacao": "“Could” is the past form of “can” and expresses past ability.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “The lights are on, so he ___ be at home.”",
      "alternativas": [
        "needn't",
        "shouldn't",
        "can't",
        "must",
        "mustn't"
      ],
      "correta": 3,
      "explicacao": "“Must” expresses a logical deduction (strong certainty).",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “That ___ be Paul. He is in Rio this week.”",
      "alternativas": [
        "must",
        "can't",
        "will",
        "shall",
        "ought"
      ],
      "correta": 1,
      "explicacao": "“Can't” expresses certainty that something is impossible.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Which sentence is correct?",
      "alternativas": [
        "She can sings very well.",
        "She cans sing very well.",
        "She can to sing very well.",
        "She is can sing very well.",
        "She can sing very well."
      ],
      "correta": 4,
      "explicacao": "After a modal verb we use the base form of the main verb, without “to” and without -s.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “___ you help me with this exercise, please?”",
      "alternativas": [
        "Could",
        "Must",
        "Ought",
        "Shall",
        "Are"
      ],
      "correta": 0,
      "explicacao": "“Could” is used to make polite requests.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “___ we go to the cinema tonight? I have two tickets.”",
      "alternativas": [
        "Must",
        "Shall",
        "Ought",
        "Did",
        "Are"
      ],
      "correta": 1,
      "explicacao": "“Shall” is used in questions to make suggestions or offers (with I/we).",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “You ___ leave early today; the captain agreed.”",
      "alternativas": [
        "mustn't",
        "can't",
        "shouldn't",
        "needn't",
        "may"
      ],
      "correta": 4,
      "explicacao": "“May” expresses permission.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “I ___ study harder to pass the exam.”",
      "alternativas": [
        "must to",
        "should to",
        "can to",
        "have to",
        "may to"
      ],
      "correta": 3,
      "explicacao": "“Have to” expresses necessity; the other options are ungrammatical because modal verbs are not followed by “to”.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “You ___ better take an umbrella.”",
      "alternativas": [
        "would",
        "should",
        "must",
        "could",
        "had"
      ],
      "correta": 4,
      "explicacao": "The expression is “had better” + base verb, used for strong advice.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Which sentence uses a modal verb correctly?",
      "alternativas": [
        "He must to go home.",
        "She should studies more.",
        "They can swim fast.",
        "We mights arrive late.",
        "I cans help you."
      ],
      "correta": 2,
      "explicacao": "Modal verbs have no -s in the third person and are followed by the base form without “to”.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "In “You ought to respect your superiors”, “ought to” expresses:",
      "alternativas": [
        "ability",
        "advice or moral duty",
        "prohibition",
        "past habit",
        "certainty about the future"
      ],
      "correta": 1,
      "explicacao": "“Ought to” is used for advice, recommendation or moral duty.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “He ___ come tomorrow, but I'm not sure.”",
      "alternativas": [
        "may",
        "must",
        "can't",
        "needn't",
        "mustn't"
      ],
      "correta": 0,
      "explicacao": "“May” expresses possibility: it is not certain that he will come.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “___ you like some coffee?”",
      "alternativas": [
        "Would",
        "Must",
        "Ought",
        "Might",
        "Need"
      ],
      "correta": 0,
      "explicacao": "“Would you like…?” is the polite way to offer something.",
      "nivel": "fácil"
    }
  ],
  "EsPCEx": [
    {
      "materia": "Matemática",
      "assunto": "Razão e proporção",
      "enunciado": "Uma equipe de 12 militares conclui uma tarefa em 15 horas. Mantido o mesmo ritmo, quanto tempo 18 militares levariam?",
      "alternativas": [
        "8 h",
        "9 h",
        "10 h",
        "12 h",
        "14 h"
      ],
      "correta": 2,
      "explicacao": "Grandezas inversamente proporcionais: 12·15 = 18·t; t = 10 horas.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Porcentagem",
      "enunciado": "Um material de R$ 400 recebe desconto de 15%. Qual é o preço final?",
      "alternativas": [
        "R$ 320",
        "R$ 330",
        "R$ 340",
        "R$ 350",
        "R$ 360"
      ],
      "correta": 2,
      "explicacao": "15% de 400 = 60; 400 − 60 = R$ 340.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A soma de um número com seu triplo é 52. Qual é esse número?",
      "alternativas": [
        "10",
        "11",
        "12",
        "13",
        "14"
      ],
      "correta": 3,
      "explicacao": "x + 3x = 52; 4x = 52; x = 13.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 2º grau",
      "enunciado": "As raízes de x² − 9x + 20 = 0 são:",
      "alternativas": [
        "2 e 10",
        "4 e 5",
        "3 e 6",
        "−4 e −5",
        "1 e 20"
      ],
      "correta": 1,
      "explicacao": "Fatorando: (x − 4)(x − 5) = 0.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Função afim",
      "enunciado": "Se f(x) = 2x + 7, então f(6) é:",
      "alternativas": [
        "12",
        "13",
        "17",
        "19",
        "21"
      ],
      "correta": 3,
      "explicacao": "f(6) = 2·6 + 7 = 19.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Sistema linear",
      "enunciado": "A solução do sistema x + y = 11 e x − y = 3 é:",
      "alternativas": [
        "x=6, y=5",
        "x=7, y=4",
        "x=8, y=3",
        "x=5, y=6",
        "x=4, y=7"
      ],
      "correta": 1,
      "explicacao": "Somando as equações: 2x = 14, x = 7; então y = 4.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Progressão aritmética",
      "enunciado": "Em uma PA, a₁ = 7 e razão 3. O 12º termo é:",
      "alternativas": [
        "37",
        "40",
        "43",
        "46",
        "49"
      ],
      "correta": 1,
      "explicacao": "a₁₂ = 7 + 11·3 = 40.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Progressão geométrica",
      "enunciado": "Na PG (2, 6, 18, ...), o sexto termo é:",
      "alternativas": [
        "162",
        "243",
        "324",
        "486",
        "729"
      ],
      "correta": 3,
      "explicacao": "a₆ = 2·3⁵ = 486.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Geometria plana",
      "enunciado": "Um retângulo tem lados 8 cm e 5 cm. Seu perímetro é:",
      "alternativas": [
        "13 cm",
        "26 cm",
        "32 cm",
        "40 cm",
        "45 cm"
      ],
      "correta": 1,
      "explicacao": "P = 2(8 + 5) = 26 cm.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Teorema de Pitágoras",
      "enunciado": "Os catetos de um triângulo retângulo medem 9 cm e 12 cm. A hipotenusa mede:",
      "alternativas": [
        "13 cm",
        "14 cm",
        "15 cm",
        "16 cm",
        "18 cm"
      ],
      "correta": 2,
      "explicacao": "h² = 9² + 12² = 225; h = 15 cm.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Áreas",
      "enunciado": "A área de um círculo de raio 4 cm é:",
      "alternativas": [
        "4π cm²",
        "8π cm²",
        "12π cm²",
        "16π cm²",
        "32π cm²"
      ],
      "correta": 3,
      "explicacao": "A = πr² = 16π cm².",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Trigonometria",
      "enunciado": "Em um triângulo retângulo, para um ângulo agudo, seno é a razão entre:",
      "alternativas": [
        "cateto adjacente e hipotenusa",
        "cateto oposto e hipotenusa",
        "catetos",
        "hipotenusa e cateto oposto",
        "cateto oposto e adjacente"
      ],
      "correta": 1,
      "explicacao": "sen θ = cateto oposto/hipotenusa.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Análise combinatória",
      "enunciado": "Quantos anagramas distintos podem ser formados com as letras de SOL?",
      "alternativas": [
        "3",
        "4",
        "5",
        "6",
        "9"
      ],
      "correta": 3,
      "explicacao": "As três letras são distintas: 3! = 6.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Probabilidade",
      "enunciado": "Em uma urna há 3 bolas verdes e 7 amarelas. A probabilidade de retirar uma verde é:",
      "alternativas": [
        "10%",
        "20%",
        "30%",
        "40%",
        "70%"
      ],
      "correta": 2,
      "explicacao": "Há 3 casos favoráveis em 10 possíveis: 3/10 = 30%.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Estatística",
      "enunciado": "As notas 5, 7, 8 e 10 têm média aritmética igual a:",
      "alternativas": [
        "6",
        "7",
        "7,5",
        "8",
        "8,5"
      ],
      "correta": 2,
      "explicacao": "(5 + 7 + 8 + 10)/4 = 30/4 = 7,5.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Conjuntos",
      "enunciado": "Se A={1,2,3,4} e B={3,4,5}, então A∩B é:",
      "alternativas": [
        "{1,2}",
        "{3,4}",
        "{1,2,3,4,5}",
        "{5}",
        "vazio"
      ],
      "correta": 1,
      "explicacao": "A interseção reúne os elementos comuns aos dois conjuntos: 3 e 4.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Potenciação",
      "enunciado": "O valor de 2⁵ · 2³ é:",
      "alternativas": [
        "64",
        "128",
        "256",
        "512",
        "1 024"
      ],
      "correta": 2,
      "explicacao": "Na multiplicação de potências de mesma base, somam-se os expoentes: 2⁸ = 256.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Radiciação",
      "enunciado": "A simplificação de √72 é:",
      "alternativas": [
        "2√6",
        "3√8",
        "6√2",
        "8√2",
        "12√2"
      ],
      "correta": 2,
      "explicacao": "√72 = √(36·2) = 6√2.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Matemática financeira",
      "enunciado": "Um capital de R$ 500 é aplicado a juros simples de 2% ao mês por 3 meses. O juro é:",
      "alternativas": [
        "R$ 20",
        "R$ 25",
        "R$ 30",
        "R$ 35",
        "R$ 40"
      ],
      "correta": 2,
      "explicacao": "J = C·i·t = 500·0,02·3 = R$ 30.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Polinômios",
      "enunciado": "O valor de (x + 2)(x − 2) é:",
      "alternativas": [
        "x² + 4",
        "x² − 4",
        "x² − 2x + 4",
        "x² + 2x − 4",
        "x² − 4x"
      ],
      "correta": 1,
      "explicacao": "Produto da soma pela diferença: x² − 2² = x² − 4.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Interpretação de texto",
      "enunciado": "Em um texto argumentativo, a tese corresponde:",
      "alternativas": [
        "ao exemplo final",
        "à ideia central defendida",
        "à lista de referências",
        "à descrição do cenário",
        "à fala de uma personagem"
      ],
      "correta": 1,
      "explicacao": "A tese é o posicionamento central que o autor procura defender.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Classes de palavras",
      "enunciado": "Na frase “O candidato respondeu rapidamente”, a palavra “rapidamente” é:",
      "alternativas": [
        "substantivo",
        "adjetivo",
        "advérbio",
        "pronome",
        "preposição"
      ],
      "correta": 2,
      "explicacao": "O termo modifica o verbo “respondeu” e indica modo.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Concordância verbal",
      "enunciado": "Assinale a frase correta:",
      "alternativas": [
        "Houveram dúvidas na prova.",
        "Fazem três meses que estudo.",
        "Existem bons motivos para revisar.",
        "Deve haverem candidatos.",
        "Aconteceu muitas mudanças."
      ],
      "correta": 2,
      "explicacao": "O verbo existir concorda com o sujeito plural: “bons motivos”.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Concordância nominal",
      "enunciado": "Assinale a alternativa correta:",
      "alternativas": [
        "É proibido a entrada.",
        "Seguem anexo os documentos.",
        "As alunas estavam bastante preparadas.",
        "Meio-dia e meia.",
        "Muito obrigada, disse o rapaz."
      ],
      "correta": 2,
      "explicacao": "“Bastante”, como advérbio de intensidade, permanece invariável.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Regência verbal",
      "enunciado": "Assinale a construção de acordo com a norma-padrão:",
      "alternativas": [
        "Assisti o filme ontem.",
        "Obedeço o regulamento.",
        "Prefiro estudar a improvisar.",
        "Cheguei no quartel cedo.",
        "Aspiro ao ar puro (no sentido de desejar)."
      ],
      "correta": 2,
      "explicacao": "Preferir rege a estrutura “preferir uma coisa a outra”, sem “mais/ do que”.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Crase",
      "enunciado": "O emprego da crase está correto em:",
      "alternativas": [
        "Saiu à cavalo.",
        "Entregou o formulário à candidata.",
        "Começou à estudar.",
        "Referiu-se à pessoas ausentes.",
        "Ficou cara à cara."
      ],
      "correta": 1,
      "explicacao": "O verbo entregar pede preposição “a” e “candidata” admite artigo feminino.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Pontuação",
      "enunciado": "A vírgula está corretamente empregada em:",
      "alternativas": [
        "Os alunos, chegaram cedo.",
        "Durante a prova, todos permaneceram em silêncio.",
        "O instrutor explicou, o exercício.",
        "A equipe treinou, e venceu.",
        "O candidato que estudou, foi aprovado."
      ],
      "correta": 1,
      "explicacao": "A vírgula separa adjunto adverbial deslocado no início da oração.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Colocação pronominal",
      "enunciado": "Assinale a frase correta:",
      "alternativas": [
        "Nunca disseram-me isso.",
        "Não me disseram isso.",
        "Me avisaram ontem.",
        "Jamais contaram-me a verdade.",
        "Quem contou-me?"
      ],
      "correta": 1,
      "explicacao": "A palavra negativa “não” atrai o pronome: próclise.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Pronomes",
      "enunciado": "Em “Entreguei-lhe o documento”, o pronome “lhe” exerce função de:",
      "alternativas": [
        "sujeito",
        "objeto direto",
        "objeto indireto",
        "predicativo",
        "adjunto adnominal"
      ],
      "correta": 2,
      "explicacao": "“Lhe” funciona como complemento indireto do verbo entregar.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Vozes verbais",
      "enunciado": "A forma passiva de “A comissão analisou os recursos” é:",
      "alternativas": [
        "Os recursos analisaram a comissão.",
        "A comissão foi analisada pelos recursos.",
        "Os recursos foram analisados pela comissão.",
        "Analisaram-se a comissão.",
        "Os recursos são analisar."
      ],
      "correta": 2,
      "explicacao": "O objeto direto passa a sujeito paciente: “foram analisados”.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Período composto",
      "enunciado": "Em “Estudou bastante, portanto foi aprovado”, a conjunção expressa:",
      "alternativas": [
        "oposição",
        "conclusão",
        "explicação",
        "alternância",
        "condição"
      ],
      "correta": 1,
      "explicacao": "“Portanto” é conjunção coordenativa conclusiva.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Figuras de linguagem",
      "enunciado": "Em “A cidade acordou apressada”, ocorre:",
      "alternativas": [
        "hipérbole",
        "prosopopeia",
        "eufemismo",
        "antítese",
        "onomatopeia"
      ],
      "correta": 1,
      "explicacao": "Atribui-se ação humana (“acordou”) à cidade: personificação.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Ortografia",
      "enunciado": "Assinale a palavra escrita corretamente:",
      "alternativas": [
        "excessão",
        "previlégio",
        "empecilho",
        "beneficiente",
        "paralização"
      ],
      "correta": 2,
      "explicacao": "A grafia correta é “empecilho”.",
      "nivel": "média"
    },
    {
      "materia": "Português",
      "assunto": "Acentuação",
      "enunciado": "A palavra “herói” é acentuada porque é:",
      "alternativas": [
        "paroxítona terminada em a",
        "oxítona com ditongo aberto tônico",
        "proparoxítona",
        "monossílabo átono",
        "paroxítona terminada em l"
      ],
      "correta": 1,
      "explicacao": "“Herói” é oxítona com ditongo aberto “ói”.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Formação de palavras",
      "enunciado": "A palavra “infelizmente” é formada por:",
      "alternativas": [
        "composição por justaposição",
        "derivação prefixal e sufixal",
        "derivação regressiva",
        "abreviação",
        "hibridismo"
      ],
      "correta": 1,
      "explicacao": "Há prefixo “in-” e sufixo “-mente” agregados a “feliz”.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Semântica",
      "enunciado": "A palavra “iminente” significa:",
      "alternativas": [
        "ilustre",
        "que está prestes a acontecer",
        "que não tem importância",
        "muito distante",
        "que foi eliminado"
      ],
      "correta": 1,
      "explicacao": "Iminente indica algo próximo de ocorrer; não confundir com “eminente”.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Tipos textuais",
      "enunciado": "Um texto que apresenta etapas para executar uma tarefa é predominantemente:",
      "alternativas": [
        "narrativo",
        "descritivo",
        "injuntivo",
        "lírico",
        "dialogal"
      ],
      "correta": 2,
      "explicacao": "O tipo injuntivo instrui, orienta ou ordena ações.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Coesão textual",
      "enunciado": "A expressão “Além disso” estabelece relação de:",
      "alternativas": [
        "oposição",
        "adição",
        "conclusão",
        "causa",
        "concessão"
      ],
      "correta": 1,
      "explicacao": "“Além disso” acrescenta uma informação ao que foi dito.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Sujeito e predicado",
      "enunciado": "Em “Chegaram os reforços”, o sujeito é:",
      "alternativas": [
        "oculto",
        "indeterminado",
        "os reforços",
        "inexistente",
        "chegaram"
      ],
      "correta": 2,
      "explicacao": "O sujeito simples é “os reforços”, posposto ao verbo.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Orações subordinadas",
      "enunciado": "Em “Espero que você consiga”, a oração “que você consiga” é:",
      "alternativas": [
        "subordinada substantiva objetiva direta",
        "subordinada adverbial causal",
        "coordenada explicativa",
        "subordinada adjetiva restritiva",
        "subordinada temporal"
      ],
      "correta": 0,
      "explicacao": "Completa o sentido do verbo “espero” sem preposição: objeto direto.",
      "nivel": "difícil"
    },
    {
      "materia": "Física",
      "assunto": "Cinemática",
      "enunciado": "Um móvel percorre 150 km em 3 horas, com velocidade escalar média de:",
      "alternativas": [
        "30 km/h",
        "40 km/h",
        "50 km/h",
        "60 km/h",
        "75 km/h"
      ],
      "correta": 2,
      "explicacao": "v = Δs/Δt = 150/3 = 50 km/h.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Movimento uniforme",
      "enunciado": "Um carro a 20 m/s mantém essa velocidade por 15 s. A distância percorrida é:",
      "alternativas": [
        "150 m",
        "200 m",
        "250 m",
        "300 m",
        "350 m"
      ],
      "correta": 3,
      "explicacao": "Δs = v·t = 20·15 = 300 m.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Aceleração",
      "enunciado": "A velocidade aumenta de 5 m/s para 25 m/s em 4 s. A aceleração média é:",
      "alternativas": [
        "2 m/s²",
        "4 m/s²",
        "5 m/s²",
        "6 m/s²",
        "8 m/s²"
      ],
      "correta": 2,
      "explicacao": "a = (25 − 5)/4 = 5 m/s².",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Leis de Newton",
      "enunciado": "A força resultante sobre um corpo de 4 kg que adquire aceleração de 3 m/s² é:",
      "alternativas": [
        "7 N",
        "12 N",
        "16 N",
        "24 N",
        "32 N"
      ],
      "correta": 1,
      "explicacao": "Pela segunda lei de Newton, F = m·a = 4·3 = 12 N.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Peso",
      "enunciado": "Adote g = 10 m/s². O peso de um corpo de massa 8 kg é:",
      "alternativas": [
        "8 N",
        "18 N",
        "40 N",
        "80 N",
        "800 N"
      ],
      "correta": 3,
      "explicacao": "P = m·g = 8·10 = 80 N.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Atrito",
      "enunciado": "A força de atrito cinético, em condições usuais, atua:",
      "alternativas": [
        "no mesmo sentido do deslizamento",
        "em sentido contrário ao movimento relativo",
        "sempre verticalmente",
        "sempre como força centrípeta",
        "apenas no vácuo"
      ],
      "correta": 1,
      "explicacao": "O atrito cinético se opõe ao movimento relativo entre as superfícies.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Trabalho",
      "enunciado": "Uma força constante de 10 N desloca um objeto 5 m na mesma direção. O trabalho é:",
      "alternativas": [
        "2 J",
        "15 J",
        "25 J",
        "50 J",
        "100 J"
      ],
      "correta": 3,
      "explicacao": "W = F·d·cos 0° = 10·5 = 50 J.",
      "nivel": "média"
    },
    {
      "materia": "Física",
      "assunto": "Energia cinética",
      "enunciado": "A energia cinética de um corpo de 2 kg que se move a 6 m/s é:",
      "alternativas": [
        "12 J",
        "18 J",
        "36 J",
        "48 J",
        "72 J"
      ],
      "correta": 2,
      "explicacao": "Ec = mv²/2 = 2·36/2 = 36 J.",
      "nivel": "média"
    },
    {
      "materia": "Física",
      "assunto": "Energia potencial",
      "enunciado": "Um objeto de 3 kg está a 4 m de altura. Com g = 10 m/s², sua energia potencial gravitacional é:",
      "alternativas": [
        "30 J",
        "60 J",
        "90 J",
        "120 J",
        "150 J"
      ],
      "correta": 3,
      "explicacao": "Ep = mgh = 3·10·4 = 120 J.",
      "nivel": "média"
    },
    {
      "materia": "Física",
      "assunto": "Quantidade de movimento",
      "enunciado": "Um corpo de 5 kg move-se a 4 m/s. Seu momento linear é:",
      "alternativas": [
        "9 kg·m/s",
        "15 kg·m/s",
        "20 kg·m/s",
        "25 kg·m/s",
        "40 kg·m/s"
      ],
      "correta": 2,
      "explicacao": "p = m·v = 5·4 = 20 kg·m/s.",
      "nivel": "média"
    },
    {
      "materia": "Física",
      "assunto": "Hidrostática",
      "enunciado": "A pressão hidrostática a 2 m de profundidade na água (ρ=1000 kg/m³, g=10 m/s²) é:",
      "alternativas": [
        "2 000 Pa",
        "5 000 Pa",
        "10 000 Pa",
        "20 000 Pa",
        "40 000 Pa"
      ],
      "correta": 3,
      "explicacao": "p = ρgh = 1000·10·2 = 20 000 Pa.",
      "nivel": "média"
    },
    {
      "materia": "Física",
      "assunto": "Empuxo",
      "enunciado": "O empuxo sobre um corpo imerso em fluido equivale ao peso:",
      "alternativas": [
        "do corpo",
        "do fluido deslocado",
        "do recipiente",
        "da coluna de ar",
        "da parte emersa"
      ],
      "correta": 1,
      "explicacao": "Princípio de Arquimedes: empuxo igual ao peso do fluido deslocado.",
      "nivel": "média"
    },
    {
      "materia": "Física",
      "assunto": "Calorimetria",
      "enunciado": "Para aquecer 100 g de água em 20 °C, usando c=1 cal/(g·°C), o calor necessário é:",
      "alternativas": [
        "500 cal",
        "1 000 cal",
        "2 000 cal",
        "4 000 cal",
        "5 000 cal"
      ],
      "correta": 2,
      "explicacao": "Q = m·c·ΔT = 100·1·20 = 2 000 cal.",
      "nivel": "média"
    },
    {
      "materia": "Física",
      "assunto": "Termodinâmica",
      "enunciado": "Em uma transformação isotérmica de um gás ideal, permanece constante:",
      "alternativas": [
        "a pressão",
        "o volume",
        "a temperatura",
        "a quantidade de calor",
        "a energia cinética total sempre nula"
      ],
      "correta": 2,
      "explicacao": "Isotérmica significa temperatura constante.",
      "nivel": "difícil"
    },
    {
      "materia": "Física",
      "assunto": "Ondulatória",
      "enunciado": "A frequência de uma onda é 5 Hz. Seu período é:",
      "alternativas": [
        "0,1 s",
        "0,2 s",
        "0,5 s",
        "2 s",
        "5 s"
      ],
      "correta": 1,
      "explicacao": "T = 1/f = 1/5 = 0,2 s.",
      "nivel": "difícil"
    },
    {
      "materia": "Física",
      "assunto": "Som",
      "enunciado": "A altura (grave ou agudo) de um som está relacionada principalmente à:",
      "alternativas": [
        "amplitude",
        "frequência",
        "velocidade da luz",
        "intensidade luminosa",
        "massa do instrumento"
      ],
      "correta": 1,
      "explicacao": "A frequência determina a percepção de sons graves ou agudos.",
      "nivel": "difícil"
    },
    {
      "materia": "Física",
      "assunto": "Óptica",
      "enunciado": "Em um espelho plano, a imagem formada é:",
      "alternativas": [
        "real e invertida",
        "virtual e do mesmo tamanho",
        "real e ampliada",
        "virtual e sempre menor",
        "real e sempre maior"
      ],
      "correta": 1,
      "explicacao": "Espelhos planos formam imagem virtual, direita e de mesmo tamanho.",
      "nivel": "difícil"
    },
    {
      "materia": "Física",
      "assunto": "Eletricidade",
      "enunciado": "Uma resistência de 6 Ω é submetida a 12 V. A corrente é:",
      "alternativas": [
        "0,5 A",
        "1 A",
        "2 A",
        "3 A",
        "6 A"
      ],
      "correta": 2,
      "explicacao": "Lei de Ohm: I = U/R = 12/6 = 2 A.",
      "nivel": "difícil"
    },
    {
      "materia": "Física",
      "assunto": "Potência elétrica",
      "enunciado": "Um aparelho ligado a 120 V consome corrente de 2 A. Sua potência é:",
      "alternativas": [
        "60 W",
        "120 W",
        "180 W",
        "240 W",
        "360 W"
      ],
      "correta": 3,
      "explicacao": "P = U·I = 120·2 = 240 W.",
      "nivel": "difícil"
    },
    {
      "materia": "Física",
      "assunto": "Magnetismo",
      "enunciado": "Polos magnéticos iguais:",
      "alternativas": [
        "se atraem",
        "se repelem",
        "não interagem",
        "perdem o magnetismo",
        "se transformam em cargas"
      ],
      "correta": 1,
      "explicacao": "Polos de mesmo nome se repelem; polos opostos se atraem.",
      "nivel": "difícil"
    },
    {
      "materia": "Química",
      "assunto": "Estrutura atômica",
      "enunciado": "O número atômico de um elemento corresponde ao número de:",
      "alternativas": [
        "nêutrons",
        "prótons",
        "prótons mais nêutrons",
        "elétrons mais nêutrons",
        "camadas eletrônicas"
      ],
      "correta": 1,
      "explicacao": "O número atômico Z é a quantidade de prótons no núcleo.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Tabela periódica",
      "enunciado": "Elementos de uma mesma família da tabela periódica tendem a apresentar:",
      "alternativas": [
        "mesmo número de camadas",
        "propriedades químicas semelhantes",
        "mesma massa atômica",
        "mesmo número de nêutrons",
        "mesmo período"
      ],
      "correta": 1,
      "explicacao": "Elementos de uma família possuem configuração semelhante na camada de valência.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Ligações químicas",
      "enunciado": "A ligação predominante entre sódio e cloro no NaCl é:",
      "alternativas": [
        "metálica",
        "covalente apolar",
        "iônica",
        "ponte de hidrogênio",
        "nuclear"
      ],
      "correta": 2,
      "explicacao": "O sódio transfere elétron ao cloro, formando íons de cargas opostas.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Funções inorgânicas",
      "enunciado": "A substância HCl, em solução aquosa, é classificada como:",
      "alternativas": [
        "base",
        "ácido",
        "sal",
        "óxido básico",
        "hidreto metálico"
      ],
      "correta": 1,
      "explicacao": "HCl libera H⁺ em água, sendo um ácido.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "pH",
      "enunciado": "Uma solução com pH = 3 é:",
      "alternativas": [
        "básica",
        "neutra",
        "ácida",
        "sempre saturada",
        "metálica"
      ],
      "correta": 2,
      "explicacao": "Valores de pH inferiores a 7 indicam meio ácido a 25 °C.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Reações químicas",
      "enunciado": "Na reação 2H₂ + O₂ → 2H₂O, o coeficiente estequiométrico do oxigênio é:",
      "alternativas": [
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "correta": 0,
      "explicacao": "A equação balanceada apresenta coeficiente 1 para O₂.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Mol",
      "enunciado": "A quantidade de matéria em 18 g de água (M=18 g/mol) é:",
      "alternativas": [
        "0,5 mol",
        "1 mol",
        "2 mol",
        "18 mol",
        "36 mol"
      ],
      "correta": 1,
      "explicacao": "n = m/M = 18/18 = 1 mol.",
      "nivel": "média"
    },
    {
      "materia": "Química",
      "assunto": "Gases",
      "enunciado": "Mantida a temperatura, se o volume de um gás ideal diminui à metade, sua pressão:",
      "alternativas": [
        "diminui à metade",
        "dobra",
        "permanece constante",
        "quadruplica",
        "torna-se nula"
      ],
      "correta": 1,
      "explicacao": "Lei de Boyle: P·V constante; reduzindo V à metade, P dobra.",
      "nivel": "média"
    },
    {
      "materia": "Química",
      "assunto": "Soluções",
      "enunciado": "Uma solução contém 20 g de soluto em 2 L. Sua concentração comum é:",
      "alternativas": [
        "5 g/L",
        "10 g/L",
        "20 g/L",
        "40 g/L",
        "80 g/L"
      ],
      "correta": 1,
      "explicacao": "C = m/V = 20/2 = 10 g/L.",
      "nivel": "média"
    },
    {
      "materia": "Química",
      "assunto": "Separação de misturas",
      "enunciado": "Para separar areia de água, o método simples mais adequado é:",
      "alternativas": [
        "destilação fracionada",
        "filtração",
        "cromatografia",
        "liquefação",
        "fusão"
      ],
      "correta": 1,
      "explicacao": "A areia é insolúvel e fica retida no filtro.",
      "nivel": "média"
    },
    {
      "materia": "Química",
      "assunto": "Estequiometria",
      "enunciado": "Na reação 2H₂ + O₂ → 2H₂O, 2 mol de H₂ reagem completamente com:",
      "alternativas": [
        "0,5 mol de O₂",
        "1 mol de O₂",
        "2 mol de O₂",
        "3 mol de O₂",
        "4 mol de O₂"
      ],
      "correta": 1,
      "explicacao": "A proporção estequiométrica H₂:O₂ é 2:1.",
      "nivel": "média"
    },
    {
      "materia": "Química",
      "assunto": "Termoquímica",
      "enunciado": "Uma reação exotérmica apresenta variação de entalpia:",
      "alternativas": [
        "positiva",
        "negativa",
        "sempre nula",
        "igual à temperatura",
        "infinita"
      ],
      "correta": 1,
      "explicacao": "Reações exotérmicas liberam calor e têm ΔH negativo.",
      "nivel": "média"
    },
    {
      "materia": "Química",
      "assunto": "Cinética química",
      "enunciado": "Aumentar a temperatura geralmente aumenta a velocidade de reação porque:",
      "alternativas": [
        "diminui todas as colisões",
        "aumenta a energia cinética e colisões eficazes",
        "elimina a energia de ativação",
        "reduz a concentração a zero",
        "impede colisões"
      ],
      "correta": 1,
      "explicacao": "Mais partículas atingem energia suficiente para superar a energia de ativação.",
      "nivel": "média"
    },
    {
      "materia": "Química",
      "assunto": "Equilíbrio químico",
      "enunciado": "Em um sistema em equilíbrio químico dinâmico:",
      "alternativas": [
        "a reação para completamente",
        "as velocidades direta e inversa são iguais",
        "as concentrações são necessariamente iguais",
        "não há moléculas reagindo",
        "a temperatura é sempre zero"
      ],
      "correta": 1,
      "explicacao": "No equilíbrio, as velocidades das reações direta e inversa se igualam.",
      "nivel": "difícil"
    },
    {
      "materia": "Química",
      "assunto": "Oxirredução",
      "enunciado": "Oxidação é o processo em que uma espécie química:",
      "alternativas": [
        "ganha elétrons",
        "perde elétrons",
        "ganha nêutrons",
        "perde prótons",
        "não altera elétrons"
      ],
      "correta": 1,
      "explicacao": "Oxidação corresponde à perda de elétrons e aumento do número de oxidação.",
      "nivel": "difícil"
    },
    {
      "materia": "Química",
      "assunto": "Química orgânica",
      "enunciado": "O grupo funcional característico dos álcoois é:",
      "alternativas": [
        "–COOH",
        "–OH ligado a carbono saturado",
        "–CHO",
        "–CO–",
        "–NH₂"
      ],
      "correta": 1,
      "explicacao": "Álcoois apresentam grupo hidroxila ligado a carbono saturado.",
      "nivel": "difícil"
    },
    {
      "materia": "Química",
      "assunto": "Hidrocarbonetos",
      "enunciado": "O metano (CH₄) pertence à classe dos:",
      "alternativas": [
        "alcenos",
        "alcinos",
        "alcanos",
        "aromáticos",
        "álcoois"
      ],
      "correta": 2,
      "explicacao": "O metano é um hidrocarboneto saturado, da classe dos alcanos.",
      "nivel": "difícil"
    },
    {
      "materia": "Química",
      "assunto": "Isomeria",
      "enunciado": "Isômeros são substâncias que apresentam:",
      "alternativas": [
        "fórmulas moleculares diferentes e estrutura igual",
        "mesma fórmula molecular e estruturas diferentes",
        "mesma massa e mesmo nome",
        "sempre as mesmas propriedades",
        "apenas elementos diferentes"
      ],
      "correta": 1,
      "explicacao": "Isômeros têm a mesma fórmula molecular, mas diferentes arranjos estruturais.",
      "nivel": "difícil"
    },
    {
      "materia": "Química",
      "assunto": "Polímeros",
      "enunciado": "O polietileno é produzido pela polimerização do:",
      "alternativas": [
        "eteno",
        "metano",
        "etanol",
        "ácido etanoico",
        "benzeno"
      ],
      "correta": 0,
      "explicacao": "A adição de unidades de eteno forma a cadeia do polietileno.",
      "nivel": "difícil"
    },
    {
      "materia": "Química",
      "assunto": "Química ambiental",
      "enunciado": "A emissão excessiva de dióxido de carbono contribui para:",
      "alternativas": [
        "redução do efeito estufa",
        "intensificação do efeito estufa",
        "fim da chuva",
        "eliminação do ozônio estratosférico",
        "resfriamento absoluto"
      ],
      "correta": 1,
      "explicacao": "O CO₂ é gás de efeito estufa e seu aumento intensifica o aquecimento global.",
      "nivel": "difícil"
    },
    {
      "materia": "História",
      "assunto": "Brasil Colonial",
      "enunciado": "O sistema de capitanias hereditárias foi implantado pela Coroa portuguesa principalmente para:",
      "alternativas": [
        "abolir a escravidão",
        "promover a ocupação e defesa do território",
        "declarar a independência",
        "criar universidades",
        "transferir a capital para Salvador"
      ],
      "correta": 1,
      "explicacao": "A Coroa delegou a particulares a colonização, defesa e exploração de parcelas do território.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "Economia colonial",
      "enunciado": "A principal atividade econômica do Nordeste açucareiro nos séculos XVI e XVII baseava-se:",
      "alternativas": [
        "na mineração de ouro",
        "na produção de açúcar em engenhos",
        "na cafeicultura",
        "na borracha",
        "na indústria automobilística"
      ],
      "correta": 1,
      "explicacao": "A produção açucareira, baseada no latifúndio e no trabalho escravizado, marcou a economia colonial.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "Invasões holandesas",
      "enunciado": "A ocupação holandesa de Pernambuco no século XVII esteve ligada ao interesse no comércio de:",
      "alternativas": [
        "café",
        "açúcar",
        "borracha",
        "ouro amazônico",
        "charque"
      ],
      "correta": 1,
      "explicacao": "Os holandeses buscavam controlar a produção e o comércio do açúcar.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "Bandeirismo",
      "enunciado": "As bandeiras paulistas contribuíram para:",
      "alternativas": [
        "reduzir o território português",
        "expandir a ocupação para o interior",
        "proclamar a República",
        "abolir o tráfico negreiro",
        "fundar Brasília"
      ],
      "correta": 1,
      "explicacao": "As expedições penetraram o interior em busca de indígenas, metais e pedras preciosas.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "Inconfidência Mineira",
      "enunciado": "A Inconfidência Mineira de 1789 foi influenciada por ideias:",
      "alternativas": [
        "absolutistas",
        "iluministas",
        "fascistas",
        "corporativistas",
        "medievais"
      ],
      "correta": 1,
      "explicacao": "Ideias iluministas e exemplos de independência atlântica influenciaram os conspiradores.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "Independência",
      "enunciado": "A Independência do Brasil foi proclamada em:",
      "alternativas": [
        "7 de setembro de 1822",
        "15 de novembro de 1889",
        "21 de abril de 1792",
        "13 de maio de 1888",
        "9 de janeiro de 1822"
      ],
      "correta": 0,
      "explicacao": "O 7 de setembro de 1822 é a data tradicional da proclamação da Independência.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "Primeiro Reinado",
      "enunciado": "A Constituição de 1824 estabeleceu, além dos três poderes tradicionais, o Poder:",
      "alternativas": [
        "Moderador",
        "Popular",
        "Sindical",
        "Militar",
        "Provincial"
      ],
      "correta": 0,
      "explicacao": "A Carta de 1824 instituiu o Poder Moderador, exercido pelo imperador.",
      "nivel": "média"
    },
    {
      "materia": "História",
      "assunto": "Período Regencial",
      "enunciado": "A Cabanagem ocorreu principalmente na província do:",
      "alternativas": [
        "Pará",
        "Rio Grande do Sul",
        "Maranhão",
        "Pernambuco",
        "Rio de Janeiro"
      ],
      "correta": 0,
      "explicacao": "A Cabanagem (1835–1840) foi uma revolta popular ocorrida no Grão-Pará.",
      "nivel": "média"
    },
    {
      "materia": "História",
      "assunto": "Segundo Reinado",
      "enunciado": "A Lei Eusébio de Queirós, de 1850, determinou:",
      "alternativas": [
        "o fim imediato da escravidão",
        "a proibição do tráfico transatlântico de escravizados",
        "a proclamação da República",
        "a criação do voto feminino",
        "a abolição da monarquia"
      ],
      "correta": 1,
      "explicacao": "A lei reprimiu o tráfico transatlântico de africanos escravizados.",
      "nivel": "média"
    },
    {
      "materia": "História",
      "assunto": "Abolicionismo",
      "enunciado": "A Lei Áurea, assinada em 1888, foi responsável por:",
      "alternativas": [
        "instituir o voto secreto",
        "abolir juridicamente a escravidão no Brasil",
        "criar a República",
        "proibir a imigração",
        "criar a CLT"
      ],
      "correta": 1,
      "explicacao": "A Lei Áurea declarou extinta a escravidão, sem estabelecer políticas amplas de integração.",
      "nivel": "média"
    },
    {
      "materia": "História",
      "assunto": "República Velha",
      "enunciado": "A política dos governadores caracterizou-se por:",
      "alternativas": [
        "centralização democrática plena",
        "alianças entre governo federal e oligarquias estaduais",
        "fim do poder dos coronéis",
        "voto universal secreto",
        "industrialização socialista"
      ],
      "correta": 1,
      "explicacao": "O arranjo sustentava a estabilidade política por meio de acordos com oligarquias estaduais.",
      "nivel": "média"
    },
    {
      "materia": "História",
      "assunto": "Revoltas da República",
      "enunciado": "A Guerra de Canudos ocorreu no atual estado da:",
      "alternativas": [
        "Bahia",
        "Paraíba",
        "Amazonas",
        "São Paulo",
        "Santa Catarina"
      ],
      "correta": 0,
      "explicacao": "Canudos foi um arraial no sertão baiano, destruído pelo Exército em 1897.",
      "nivel": "média"
    },
    {
      "materia": "História",
      "assunto": "Era Vargas",
      "enunciado": "A Revolução de 1930 levou ao poder:",
      "alternativas": [
        "Juscelino Kubitschek",
        "Getúlio Vargas",
        "Jânio Quadros",
        "Deodoro da Fonseca",
        "Floriano Peixoto"
      ],
      "correta": 1,
      "explicacao": "O movimento de 1930 encerrou a Primeira República e levou Vargas ao governo.",
      "nivel": "média"
    },
    {
      "materia": "História",
      "assunto": "Estado Novo",
      "enunciado": "O Estado Novo (1937–1945) foi marcado por:",
      "alternativas": [
        "ampla autonomia partidária",
        "autoritarismo e centralização do poder",
        "parlamentarismo estável",
        "fim da censura",
        "eleições presidenciais anuais"
      ],
      "correta": 1,
      "explicacao": "Vargas fechou o Congresso, reprimiu opositores e estabeleceu censura.",
      "nivel": "difícil"
    },
    {
      "materia": "História",
      "assunto": "Segunda Guerra",
      "enunciado": "A Força Expedicionária Brasileira combateu na Segunda Guerra Mundial principalmente:",
      "alternativas": [
        "na Itália",
        "no Japão",
        "na Noruega",
        "na Rússia",
        "no Egito"
      ],
      "correta": 0,
      "explicacao": "A FEB integrou a campanha aliada na Itália.",
      "nivel": "difícil"
    },
    {
      "materia": "História",
      "assunto": "Ditadura Militar",
      "enunciado": "O golpe de 1964 resultou na instalação de um regime:",
      "alternativas": [
        "monárquico",
        "militar autoritário",
        "parlamentarista",
        "anarquista",
        "colonial"
      ],
      "correta": 1,
      "explicacao": "As Forças Armadas assumiram o poder e instauraram um regime autoritário.",
      "nivel": "difícil"
    },
    {
      "materia": "História",
      "assunto": "AI-5",
      "enunciado": "O Ato Institucional nº 5, de 1968, ampliou:",
      "alternativas": [
        "as liberdades civis",
        "os poderes repressivos do regime",
        "a autonomia sindical irrestrita",
        "o voto direto para presidente",
        "a liberdade de imprensa"
      ],
      "correta": 1,
      "explicacao": "O AI-5 permitiu medidas como cassações, fechamento do Congresso e suspensão de garantias.",
      "nivel": "difícil"
    },
    {
      "materia": "História",
      "assunto": "Redemocratização",
      "enunciado": "A Constituição Federal atualmente em vigor foi promulgada em:",
      "alternativas": [
        "1967",
        "1979",
        "1985",
        "1988",
        "1992"
      ],
      "correta": 3,
      "explicacao": "A Constituição Cidadã foi promulgada em 5 de outubro de 1988.",
      "nivel": "difícil"
    },
    {
      "materia": "História",
      "assunto": "República",
      "enunciado": "A Proclamação da República, em 15 de novembro de 1889, encerrou:",
      "alternativas": [
        "o período colonial",
        "o Império brasileiro",
        "o Estado Novo",
        "a ditadura militar",
        "a Regência"
      ],
      "correta": 1,
      "explicacao": "O movimento militar de 1889 derrubou a monarquia e instituiu a República.",
      "nivel": "difícil"
    },
    {
      "materia": "História",
      "assunto": "Movimentos sociais",
      "enunciado": "A Revolta da Vacina, em 1904, ocorreu na cidade do Rio de Janeiro e esteve relacionada:",
      "alternativas": [
        "à vacinação obrigatória e reformas urbanas",
        "à abolição da escravidão",
        "à Guerra do Paraguai",
        "à criação da Petrobras",
        "à transferência da capital"
      ],
      "correta": 0,
      "explicacao": "A imposição da vacinação, em contexto de reformas urbanas autoritárias, desencadeou a revolta.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia",
      "assunto": "Cartografia",
      "enunciado": "A escala 1:100 000 significa que 1 cm no mapa representa, no terreno:",
      "alternativas": [
        "100 m",
        "500 m",
        "1 km",
        "10 km",
        "100 km"
      ],
      "correta": 2,
      "explicacao": "100 000 cm correspondem a 1 000 m, ou 1 km.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Coordenadas geográficas",
      "enunciado": "A latitude é medida a partir:",
      "alternativas": [
        "do Meridiano de Greenwich",
        "da Linha do Equador",
        "do Trópico de Capricórnio",
        "do Círculo Polar Ártico",
        "da Linha Internacional de Data"
      ],
      "correta": 1,
      "explicacao": "A latitude é a distância angular ao norte ou ao sul do Equador.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Fusos horários",
      "enunciado": "A Terra gira 360° em aproximadamente 24 horas. Assim, cada fuso teórico corresponde a:",
      "alternativas": [
        "5°",
        "10°",
        "15°",
        "20°",
        "30°"
      ],
      "correta": 2,
      "explicacao": "360° ÷ 24 = 15° por hora.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Relevo brasileiro",
      "enunciado": "As planícies são formas de relevo caracterizadas predominantemente por:",
      "alternativas": [
        "processos de sedimentação",
        "dobramentos modernos",
        "vulcanismo ativo",
        "altitudes sempre superiores a 2 000 m",
        "ausência de rios"
      ],
      "correta": 0,
      "explicacao": "Planícies são áreas relativamente planas onde predomina a deposição de sedimentos.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Clima",
      "enunciado": "O clima equatorial brasileiro apresenta, em geral:",
      "alternativas": [
        "baixas temperaturas o ano todo",
        "elevadas temperaturas e chuvas abundantes",
        "longa estação seca e frio intenso",
        "neve frequente",
        "chuvas apenas no inverno"
      ],
      "correta": 1,
      "explicacao": "A baixa latitude e a umidade amazônica favorecem calor e precipitação elevada.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Biomas",
      "enunciado": "A vegetação típica da Caatinga apresenta adaptações:",
      "alternativas": [
        "à elevada salinidade marinha",
        "à escassez de água",
        "ao frio polar",
        "às inundações permanentes",
        "à altitude alpina"
      ],
      "correta": 1,
      "explicacao": "Plantas xerófitas possuem adaptações para sobreviver à irregularidade das chuvas.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Amazônia",
      "enunciado": "Uma função ambiental importante da Floresta Amazônica é:",
      "alternativas": [
        "impedir qualquer evaporação",
        "participar dos ciclos de água e carbono",
        "eliminar os ventos alísios",
        "produzir correntes oceânicas",
        "reduzir a biodiversidade global"
      ],
      "correta": 1,
      "explicacao": "A floresta armazena carbono e influencia a evapotranspiração e os regimes de chuva.",
      "nivel": "média"
    },
    {
      "materia": "Geografia",
      "assunto": "População",
      "enunciado": "O crescimento vegetativo corresponde à diferença entre:",
      "alternativas": [
        "imigração e emigração",
        "natalidade e mortalidade",
        "população urbana e rural",
        "exportação e importação",
        "nascimentos e migração"
      ],
      "correta": 1,
      "explicacao": "Crescimento vegetativo = taxa de natalidade menos taxa de mortalidade.",
      "nivel": "média"
    },
    {
      "materia": "Geografia",
      "assunto": "Urbanização",
      "enunciado": "A conurbação ocorre quando:",
      "alternativas": [
        "uma cidade perde toda a população",
        "manchas urbanas de municípios vizinhos se unem fisicamente",
        "a população retorna ao campo",
        "uma cidade deixa de ter serviços",
        "há redução da malha viária"
      ],
      "correta": 1,
      "explicacao": "Conurbação é a integração física de áreas urbanizadas contíguas.",
      "nivel": "média"
    },
    {
      "materia": "Geografia",
      "assunto": "Industrialização",
      "enunciado": "A concentração industrial histórica no Sudeste brasileiro relaciona-se, entre outros fatores:",
      "alternativas": [
        "à inexistência de mercado consumidor",
        "à infraestrutura, capital e mercado consumidor",
        "à ausência de ferrovias",
        "à proibição da energia elétrica",
        "ao clima polar"
      ],
      "correta": 1,
      "explicacao": "Infraestrutura, capital acumulado e mercado consumidor favoreceram a concentração industrial.",
      "nivel": "média"
    },
    {
      "materia": "Geografia",
      "assunto": "Agropecuária",
      "enunciado": "A expansão da fronteira agrícola no Cerrado foi favorecida por:",
      "alternativas": [
        "correção de solos e mecanização",
        "ausência de tecnologia",
        "clima polar",
        "proibição de fertilizantes",
        "relevo exclusivamente montanhoso"
      ],
      "correta": 0,
      "explicacao": "Tecnologias de correção da acidez do solo e mecanização ampliaram a produção agrícola.",
      "nivel": "média"
    },
    {
      "materia": "Geografia",
      "assunto": "Hidrografia",
      "enunciado": "A Bacia Amazônica destaca-se por apresentar:",
      "alternativas": [
        "pequena extensão e baixo volume",
        "grande extensão e elevada disponibilidade hídrica",
        "rios temporários em toda a área",
        "ausência de afluentes",
        "drenagem exclusivamente endorreica"
      ],
      "correta": 1,
      "explicacao": "É a maior bacia hidrográfica do mundo em volume de água.",
      "nivel": "média"
    },
    {
      "materia": "Geografia",
      "assunto": "Energia",
      "enunciado": "A fonte renovável que historicamente possui grande participação na matriz elétrica brasileira é:",
      "alternativas": [
        "carvão mineral",
        "energia hidrelétrica",
        "xisto betuminoso",
        "turfa",
        "urânio exclusivamente"
      ],
      "correta": 1,
      "explicacao": "A geração hidrelétrica tem participação histórica relevante na eletricidade brasileira.",
      "nivel": "média"
    },
    {
      "materia": "Geografia",
      "assunto": "Globalização",
      "enunciado": "Uma característica da globalização econômica é:",
      "alternativas": [
        "isolamento completo dos mercados",
        "integração de fluxos de mercadorias, capitais e informações",
        "fim das redes de transporte",
        "eliminação das empresas transnacionais",
        "ausência de comércio internacional"
      ],
      "correta": 1,
      "explicacao": "A globalização intensifica conexões econômicas, financeiras, tecnológicas e culturais.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geopolítica",
      "enunciado": "O Mercosul é um bloco de integração regional criado inicialmente pelo:",
      "alternativas": [
        "Tratado de Assunção",
        "Tratado de Versalhes",
        "Acordo de Bretton Woods",
        "Tratado de Tordesilhas",
        "Pacto de Varsóvia"
      ],
      "correta": 0,
      "explicacao": "O Tratado de Assunção, de 1991, instituiu o Mercosul.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia",
      "assunto": "Regiões brasileiras",
      "enunciado": "O estado de Santa Catarina pertence à região:",
      "alternativas": [
        "Norte",
        "Nordeste",
        "Centro-Oeste",
        "Sudeste",
        "Sul"
      ],
      "correta": 4,
      "explicacao": "Santa Catarina integra a Região Sul, junto com Paraná e Rio Grande do Sul.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia",
      "assunto": "Migrações",
      "enunciado": "Êxodo rural é o deslocamento:",
      "alternativas": [
        "da cidade para o exterior",
        "do campo para a cidade",
        "entre países vizinhos",
        "da cidade para o campo",
        "entre capitais"
      ],
      "correta": 1,
      "explicacao": "Êxodo rural é a migração da população do campo para áreas urbanas.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia",
      "assunto": "Problemas ambientais",
      "enunciado": "O desmatamento pode contribuir diretamente para:",
      "alternativas": [
        "aumento da biodiversidade local",
        "erosão do solo e perda de habitats",
        "redução da emissão de carbono",
        "estabilização de todas as nascentes",
        "fim das ilhas de calor"
      ],
      "correta": 1,
      "explicacao": "A retirada da cobertura vegetal expõe o solo e reduz habitats naturais.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia",
      "assunto": "Climatologia",
      "enunciado": "O fenômeno El Niño está associado ao aquecimento anormal das águas superficiais do:",
      "alternativas": [
        "Atlântico Norte",
        "Pacífico Equatorial",
        "Oceano Índico Sul",
        "Mar Mediterrâneo",
        "Ártico"
      ],
      "correta": 1,
      "explicacao": "El Niño envolve aquecimento anormal das águas do Pacífico Equatorial central e oriental.",
      "nivel": "difícil"
    },
    {
      "materia": "Geografia",
      "assunto": "Território brasileiro",
      "enunciado": "O Brasil é atravessado pelos paralelos:",
      "alternativas": [
        "Equador e Trópico de Capricórnio",
        "Greenwich e Círculo Polar Ártico",
        "Trópico de Câncer e Círculo Polar Antártico",
        "Equador e Trópico de Câncer",
        "Greenwich e Equador"
      ],
      "correta": 0,
      "explicacao": "A Linha do Equador atravessa o norte do país e o Trópico de Capricórnio atravessa a porção sul.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Verb to be",
      "enunciado": "Choose the correct option: “The soldiers ___ ready.”",
      "alternativas": [
        "am",
        "is",
        "are",
        "be",
        "was"
      ],
      "correta": 2,
      "explicacao": "The subject “soldiers” is plural, so the correct form is “are”.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Simple Present",
      "enunciado": "Choose the correct option: “She ___ English every day.”",
      "alternativas": [
        "study",
        "studies",
        "studying",
        "studied",
        "is study"
      ],
      "correta": 1,
      "explicacao": "With he/she/it, the simple present usually takes -s or -es.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Present Continuous",
      "enunciado": "Complete: “They ___ training now.”",
      "alternativas": [
        "is",
        "am",
        "are",
        "be",
        "was"
      ],
      "correta": 2,
      "explicacao": "Present continuous uses am/is/are + verb-ing; “they are training”.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Simple Past",
      "enunciado": "Complete: “We ___ the museum yesterday.”",
      "alternativas": [
        "visit",
        "visits",
        "visited",
        "visiting",
        "are visit"
      ],
      "correta": 2,
      "explicacao": "“Yesterday” indicates past time; the regular past form is “visited”.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Future",
      "enunciado": "Choose the correct form: “I think it ___ rain tomorrow.”",
      "alternativas": [
        "will",
        "was",
        "has",
        "did",
        "would have"
      ],
      "correta": 0,
      "explicacao": "“Will” is commonly used for predictions about the future.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Pronouns",
      "enunciado": "Complete: “This is Maria. ___ is my sister.”",
      "alternativas": [
        "He",
        "She",
        "It",
        "They",
        "We"
      ],
      "correta": 1,
      "explicacao": "“She” is the subject pronoun used for a female person.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Possessive adjectives",
      "enunciado": "Complete: “The cadet forgot ___ notebook.”",
      "alternativas": [
        "he",
        "him",
        "his",
        "hers",
        "they"
      ],
      "correta": 2,
      "explicacao": "“His” is the possessive adjective referring to a male owner.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Articles",
      "enunciado": "Choose the correct article: “He is ___ honest man.”",
      "alternativas": [
        "a",
        "an",
        "the",
        "no article",
        "some"
      ],
      "correta": 1,
      "explicacao": "“Honest” begins with a vowel sound, so “an” is used.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Prepositions",
      "enunciado": "Complete: “The class starts ___ 8 o’clock.”",
      "alternativas": [
        "in",
        "on",
        "at",
        "by",
        "from"
      ],
      "correta": 2,
      "explicacao": "Use “at” with specific clock times.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Comparatives",
      "enunciado": "Choose the correct form: “This exercise is ___ than the previous one.”",
      "alternativas": [
        "easy",
        "easier",
        "easiest",
        "more easy",
        "most easy"
      ],
      "correta": 1,
      "explicacao": "For a short adjective ending in consonant + y, change y to i and add -er.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Superlatives",
      "enunciado": "Complete: “Mount Everest is the ___ mountain above sea level.”",
      "alternativas": [
        "high",
        "higher",
        "highest",
        "most high",
        "more high"
      ],
      "correta": 2,
      "explicacao": "The superlative form of “high” is “highest”.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the best option: “You ___ wear a helmet; it is mandatory.”",
      "alternativas": [
        "might",
        "must",
        "could",
        "would",
        "may"
      ],
      "correta": 1,
      "explicacao": "“Must” expresses obligation or necessity.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "There is / There are",
      "enunciado": "Complete: “___ many books on the table.”",
      "alternativas": [
        "There is",
        "There are",
        "It is",
        "They is",
        "There be"
      ],
      "correta": 1,
      "explicacao": "Use “there are” with the plural noun “books”.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Quantifiers",
      "enunciado": "Complete: “There isn’t ___ water left.”",
      "alternativas": [
        "many",
        "a few",
        "much",
        "several",
        "few"
      ],
      "correta": 2,
      "explicacao": "“Much” is used with uncountable nouns such as “water”.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Conditionals",
      "enunciado": "Complete: “If it rains, we ___ at home.”",
      "alternativas": [
        "stay",
        "stayed",
        "will stay",
        "would stayed",
        "staying"
      ],
      "correta": 2,
      "explicacao": "First conditional: if + present simple, will + base verb.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Passive voice",
      "enunciado": "Choose the correct passive form: “The orders ___ by the officer.”",
      "alternativas": [
        "gave",
        "was give",
        "were given",
        "are giving",
        "has gave"
      ],
      "correta": 2,
      "explicacao": "Past simple passive: was/were + past participle; “orders” is plural.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Relative pronouns",
      "enunciado": "Complete: “The man ___ teaches us is from Brazil.”",
      "alternativas": [
        "which",
        "where",
        "who",
        "when",
        "whose"
      ],
      "correta": 2,
      "explicacao": "“Who” refers to a person functioning as the subject of the relative clause.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Reading comprehension",
      "enunciado": "Read: “The library closes at 6 p.m.” What time does it close?",
      "alternativas": [
        "At 4 p.m.",
        "At 5 p.m.",
        "At 6 p.m.",
        "At 7 p.m.",
        "At 8 p.m."
      ],
      "correta": 2,
      "explicacao": "The sentence explicitly states that the library closes at 6 p.m.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Adverbs",
      "enunciado": "Choose the correct word: “She speaks English ___.”",
      "alternativas": [
        "fluent",
        "fluently",
        "fluency",
        "more fluent",
        "fluentest"
      ],
      "correta": 1,
      "explicacao": "An adverb of manner modifies “speaks”; “fluently” is the adverb.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Phrasal verbs",
      "enunciado": "In “Please turn off the lights”, “turn off” means:",
      "alternativas": [
        "increase",
        "switch off",
        "look for",
        "put on",
        "take after"
      ],
      "correta": 1,
      "explicacao": "“Turn off” means to switch a device or light off.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "Quanto é 15 × 4?",
      "alternativas": [
        "45",
        "50",
        "55",
        "60",
        "65"
      ],
      "correta": 3,
      "explicacao": "15 × 4 = 60.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "Resolva: x − 9 = 6.",
      "alternativas": [
        "3",
        "9",
        "12",
        "15",
        "18"
      ],
      "correta": 3,
      "explicacao": "Somando 9 aos dois lados, x = 15.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "Qual é o resultado de 5²?",
      "alternativas": [
        "10",
        "15",
        "20",
        "25",
        "30"
      ],
      "correta": 3,
      "explicacao": "5² = 5 × 5 = 25.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "A metade de 3/4 é:",
      "alternativas": [
        "1/4",
        "3/8",
        "1/2",
        "2/3",
        "3/2"
      ],
      "correta": 1,
      "explicacao": "(3/4) ÷ 2 = 3/8.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "Um ângulo reto mede:",
      "alternativas": [
        "45°",
        "60°",
        "90°",
        "120°",
        "180°"
      ],
      "correta": 2,
      "explicacao": "Por definição, o ângulo reto mede 90 graus.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "Qual é o MMC de 4 e 6?",
      "alternativas": [
        "8",
        "10",
        "12",
        "18",
        "24"
      ],
      "correta": 2,
      "explicacao": "Múltiplos comuns: 12, 24... O menor é 12.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "Se f(x)=x+3, então f(5) vale:",
      "alternativas": [
        "5",
        "6",
        "7",
        "8",
        "9"
      ],
      "correta": 3,
      "explicacao": "Substituindo x por 5: 5 + 3 = 8.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "A média de 6, 8 e 10 é:",
      "alternativas": [
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "correta": 2,
      "explicacao": "(6 + 8 + 10) ÷ 3 = 8.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "Um quadrado tem lado de 7 cm. Seu perímetro é:",
      "alternativas": [
        "14 cm",
        "21 cm",
        "28 cm",
        "35 cm",
        "49 cm"
      ],
      "correta": 2,
      "explicacao": "O perímetro é 4 × 7 = 28 cm.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Operações e conceitos básicos",
      "enunciado": "Quanto vale 1/5 em porcentagem?",
      "alternativas": [
        "5%",
        "10%",
        "15%",
        "20%",
        "25%"
      ],
      "correta": 3,
      "explicacao": "1 ÷ 5 = 0,2 = 20%.",
      "nivel": "fácil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva a equação (x + 1)/2 − (x − 1)/3 = 2.",
      "alternativas": [
        "1",
        "3",
        "5",
        "6",
        "7"
      ],
      "correta": 4,
      "explicacao": "mmc = 6: 3(x + 1) − 2(x − 1) = 12; 3x + 3 − 2x + 2 = 12; x = 7.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Para que x = 3 seja raiz da equação 2x + k = 4x − 5, o valor de k deve ser:",
      "alternativas": [
        "-1",
        "1",
        "2",
        "3",
        "7"
      ],
      "correta": 1,
      "explicacao": "Substituindo x = 3: 6 + k = 12 − 5; k = 1.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Quantas soluções reais tem a equação 3(x − 2) + 4 = 3x − 2?",
      "alternativas": [
        "nenhuma",
        "uma",
        "duas",
        "três",
        "infinitas"
      ],
      "correta": 4,
      "explicacao": "3x − 6 + 4 = 3x − 2 → 3x − 2 = 3x − 2. É uma identidade: vale para todo x real.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Na equação ax + b = c, com a ≠ 0, a solução em x é:",
      "alternativas": [
        "x = (c − b)/a",
        "x = (c + b)/a",
        "x = c − b/a",
        "x = a(c − b)",
        "x = (b − c)/a"
      ],
      "correta": 0,
      "explicacao": "ax = c − b; dividindo por a (a ≠ 0): x = (c − b)/a.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Há 5 anos, a idade de um pai era o quádruplo da idade do filho. Hoje, juntos, têm 60 anos. Qual é a idade atual do pai?",
      "alternativas": [
        "36",
        "40",
        "42",
        "45",
        "48"
      ],
      "correta": 3,
      "explicacao": "p + f = 60 e p − 5 = 4(f − 5) → p = 4f − 15. Então 5f − 15 = 60; f = 15 e p = 45.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Uma torneira enche um tanque em 6 horas e outra, em 3 horas. Funcionando juntas, em quanto tempo enchem o tanque?",
      "alternativas": [
        "1 h",
        "1 h 30 min",
        "2 h",
        "2 h 30 min",
        "3 h"
      ],
      "correta": 2,
      "explicacao": "t/6 + t/3 = 1; t + 2t = 6; t = 2 h.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um cofre contém 40 notas, de R$ 5 e de R$ 10, totalizando R$ 280. Quantas são as notas de R$ 10?",
      "alternativas": [
        "16",
        "18",
        "20",
        "24",
        "28"
      ],
      "correta": 0,
      "explicacao": "10x + 5(40 − x) = 280; 5x + 200 = 280; x = 16.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Dois ciclistas partem ao mesmo tempo de pontos distantes 90 km, um ao encontro do outro, com velocidades de 18 km/h e 12 km/h. Depois de quanto tempo se encontram?",
      "alternativas": [
        "2 h",
        "2 h 30 min",
        "3 h",
        "3 h 30 min",
        "4 h"
      ],
      "correta": 2,
      "explicacao": "A velocidade de aproximação é 18 + 12 = 30 km/h; t = 90/30 = 3 h.",
      "nivel": "média"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Se 1/x + 2/x = 6, com x ≠ 0, então x vale:",
      "alternativas": [
        "1/3",
        "1/2",
        "2",
        "3",
        "18"
      ],
      "correta": 1,
      "explicacao": "3/x = 6; 6x = 3; x = 1/2.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A equação (x − 3)(x + 3) = x² + 2x − 15 tem como solução:",
      "alternativas": [
        "-3",
        "1",
        "2",
        "3",
        "6"
      ],
      "correta": 3,
      "explicacao": "x² − 9 = x² + 2x − 15; 2x = 6; x = 3. O termo x² se cancela e a equação se reduz ao 1º grau.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A soma de três números ímpares consecutivos é 75. O maior deles é:",
      "alternativas": [
        "25",
        "27",
        "29",
        "31",
        "33"
      ],
      "correta": 1,
      "explicacao": "(x − 2) + x + (x + 2) = 75; 3x = 75; x = 25. Os números são 23, 25 e 27; o maior é 27.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um funcionário gastou 1/3 do salário com aluguel e 1/4 com alimentação, restando R$ 1.500,00. Qual é o salário?",
      "alternativas": [
        "R$ 2.800",
        "R$ 3.000",
        "R$ 3.200",
        "R$ 3.600",
        "R$ 4.200"
      ],
      "correta": 3,
      "explicacao": "Resta 1 − 1/3 − 1/4 = 5/12 do salário: 5x/12 = 1500; x = 3600.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Se x/y = 3/4 e x + y = 56, então x vale:",
      "alternativas": [
        "24",
        "28",
        "32",
        "36",
        "42"
      ],
      "correta": 0,
      "explicacao": "x = 3k e y = 4k; 7k = 56; k = 8; x = 24.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Após um aumento de 20%, um produto passou a custar R$ 90,00. Qual era o preço antes do aumento?",
      "alternativas": [
        "R$ 72",
        "R$ 75",
        "R$ 78",
        "R$ 80",
        "R$ 108"
      ],
      "correta": 1,
      "explicacao": "1,2p = 90; p = 75.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Resolva 0,2x + 0,35 = 0,05x + 1,1.",
      "alternativas": [
        "3",
        "5",
        "7",
        "9",
        "15"
      ],
      "correta": 1,
      "explicacao": "0,2x − 0,05x = 1,1 − 0,35; 0,15x = 0,75; x = 5.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um triângulo tem lados x, x + 3 e x + 6 e perímetro de 51 cm. Qual é o comprimento do maior lado?",
      "alternativas": [
        "14",
        "16",
        "17",
        "18",
        "20"
      ],
      "correta": 4,
      "explicacao": "3x + 9 = 51; x = 14. Os lados medem 14, 17 e 20 cm.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Seja f(x) = 2x + 1. O valor de x para o qual f(3x) = f(x) + 12 é:",
      "alternativas": [
        "3",
        "4",
        "6",
        "8",
        "12"
      ],
      "correta": 0,
      "explicacao": "6x + 1 = 2x + 1 + 12; 4x = 12; x = 3.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "A soma de um número com sua quinta parte é 48. Qual é a metade desse número?",
      "alternativas": [
        "8",
        "16",
        "20",
        "24",
        "40"
      ],
      "correta": 2,
      "explicacao": "x + x/5 = 48; 6x/5 = 48; x = 40; a metade é 20.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Um trem de 200 m de comprimento, a 20 m/s, leva 30 s para atravessar completamente uma ponte. Qual é o comprimento da ponte?",
      "alternativas": [
        "200 m",
        "400 m",
        "500 m",
        "600 m",
        "800 m"
      ],
      "correta": 1,
      "explicacao": "Distância percorrida: 20·30 = 600 m = 200 + ponte; ponte = 400 m.",
      "nivel": "difícil"
    },
    {
      "materia": "Matemática",
      "assunto": "Equação do 1º grau",
      "enunciado": "Daqui a 8 anos, a idade de Ana será o dobro da que ela tinha há 7 anos. Qual é a idade atual de Ana?",
      "alternativas": [
        "15",
        "18",
        "20",
        "22",
        "25"
      ],
      "correta": 3,
      "explicacao": "a + 8 = 2(a − 7); a + 8 = 2a − 14; a = 22.",
      "nivel": "difícil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Qual é o feminino de 'ator'?",
      "alternativas": [
        "atora",
        "atriz",
        "atorina",
        "atrizza",
        "atrista"
      ],
      "correta": 1,
      "explicacao": "O feminino de ator é atriz.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "A palavra 'casa' é um:",
      "alternativas": [
        "verbo",
        "adjetivo",
        "substantivo",
        "advérbio",
        "pronome"
      ],
      "correta": 2,
      "explicacao": "Casa nomeia um lugar/objeto e é substantivo.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Assinale o plural correto de 'papel'.",
      "alternativas": [
        "papels",
        "papéis",
        "papeles",
        "papéus",
        "papelões"
      ],
      "correta": 1,
      "explicacao": "O plural de papel é papéis.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Em 'O menino correu', o verbo é:",
      "alternativas": [
        "O",
        "menino",
        "correu",
        "o menino",
        "nenhum"
      ],
      "correta": 2,
      "explicacao": "Correu indica a ação e é o verbo da oração.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Qual alternativa contém um adjetivo?",
      "alternativas": [
        "beleza",
        "correr",
        "azul",
        "ontem",
        "com"
      ],
      "correta": 2,
      "explicacao": "Azul caracteriza um substantivo, funcionando como adjetivo.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "O sinônimo de 'iniciar' é:",
      "alternativas": [
        "terminar",
        "começar",
        "parar",
        "esquecer",
        "diminuir"
      ],
      "correta": 1,
      "explicacao": "Iniciar e começar têm sentidos equivalentes.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Qual frase está no futuro?",
      "alternativas": [
        "Eu estudei.",
        "Eu estudo.",
        "Eu estudarei.",
        "Eu estudava.",
        "Eu estudando."
      ],
      "correta": 2,
      "explicacao": "Estudarei expressa uma ação futura.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "A palavra 'infeliz' apresenta o prefixo:",
      "alternativas": [
        "in-",
        "-fel",
        "-liz",
        "-iz",
        "-el"
      ],
      "correta": 0,
      "explicacao": "O prefixo in- acrescenta ideia de negação ou oposição.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Em 'Pedro e Ana chegaram', o sujeito é:",
      "alternativas": [
        "Pedro",
        "Ana",
        "Pedro e Ana",
        "chegaram",
        "oculto"
      ],
      "correta": 2,
      "explicacao": "O sujeito composto é formado por Pedro e Ana.",
      "nivel": "fácil"
    },
    {
      "materia": "Português",
      "assunto": "Gramática e vocabulário",
      "enunciado": "Qual sinal indica uma pergunta direta?",
      "alternativas": [
        "ponto final",
        "vírgula",
        "ponto de interrogação",
        "dois-pontos",
        "ponto e vírgula"
      ],
      "correta": 2,
      "explicacao": "O ponto de interrogação encerra perguntas diretas.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Qual é a unidade de força no Sistema Internacional?",
      "alternativas": [
        "joule",
        "watt",
        "newton",
        "pascal",
        "metro"
      ],
      "correta": 2,
      "explicacao": "A força é medida em newtons (N).",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "A velocidade média é calculada por:",
      "alternativas": [
        "tempo ÷ distância",
        "distância ÷ tempo",
        "massa × volume",
        "força ÷ área",
        "distância × tempo"
      ],
      "correta": 1,
      "explicacao": "Velocidade média = deslocamento dividido pelo intervalo de tempo.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Qual instrumento mede a temperatura?",
      "alternativas": [
        "barômetro",
        "termômetro",
        "dinamômetro",
        "amperímetro",
        "régua"
      ],
      "correta": 1,
      "explicacao": "O termômetro é utilizado para medir temperatura.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "A unidade de energia no SI é:",
      "alternativas": [
        "newton",
        "joule",
        "metro",
        "segundo",
        "ampere"
      ],
      "correta": 1,
      "explicacao": "A energia é medida em joules (J).",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Quando um corpo está em repouso, sua velocidade é:",
      "alternativas": [
        "negativa",
        "positiva",
        "zero",
        "infinita",
        "variável obrigatoriamente"
      ],
      "correta": 2,
      "explicacao": "Repouso em relação ao referencial significa velocidade nula.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "A aceleração mede a variação da:",
      "alternativas": [
        "massa",
        "temperatura",
        "velocidade",
        "densidade",
        "pressão"
      ],
      "correta": 2,
      "explicacao": "A aceleração representa a variação da velocidade por unidade de tempo.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "A luz se propaga mais rapidamente:",
      "alternativas": [
        "na água",
        "no vidro",
        "no vácuo",
        "no ar sempre mais rápido que no vácuo",
        "em todos com mesma velocidade"
      ],
      "correta": 2,
      "explicacao": "No vácuo, a luz atinge sua velocidade máxima.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Qual é a unidade de potência?",
      "alternativas": [
        "joule",
        "watt",
        "newton",
        "ohm",
        "volt"
      ],
      "correta": 1,
      "explicacao": "Potência é medida em watts (W).",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "A densidade é a razão entre:",
      "alternativas": [
        "massa e volume",
        "força e tempo",
        "distância e tempo",
        "energia e força",
        "pressão e área"
      ],
      "correta": 0,
      "explicacao": "Densidade = massa ÷ volume.",
      "nivel": "fácil"
    },
    {
      "materia": "Física",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Um objeto cai em queda livre. Desprezando o ar, sua aceleração é:",
      "alternativas": [
        "nula",
        "a da gravidade",
        "sempre horizontal",
        "dependente da massa",
        "infinita"
      ],
      "correta": 1,
      "explicacao": "Na queda livre próxima à superfície terrestre, a aceleração é aproximadamente g.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Qual é o símbolo químico do oxigênio?",
      "alternativas": [
        "Ox",
        "O",
        "Og",
        "Oy",
        "X"
      ],
      "correta": 1,
      "explicacao": "O símbolo químico do oxigênio é O.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "A água é formada por:",
      "alternativas": [
        "hidrogênio e oxigênio",
        "carbono e oxigênio",
        "nitrogênio e hidrogênio",
        "sódio e cloro",
        "ferro e carbono"
      ],
      "correta": 0,
      "explicacao": "A molécula de água é H₂O.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Qual é o número atômico do hidrogênio?",
      "alternativas": [
        "1",
        "2",
        "6",
        "8",
        "10"
      ],
      "correta": 0,
      "explicacao": "O hidrogênio possui um próton e número atômico 1.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Uma substância com pH menor que 7 é considerada:",
      "alternativas": [
        "básica",
        "neutra",
        "ácida",
        "metálica",
        "radioativa"
      ],
      "correta": 2,
      "explicacao": "Em condições usuais, pH abaixo de 7 indica meio ácido.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Qual estado físico possui forma e volume definidos?",
      "alternativas": [
        "gasoso",
        "líquido",
        "sólido",
        "vapor",
        "plasma apenas"
      ],
      "correta": 2,
      "explicacao": "O sólido mantém forma e volume definidos.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "O sal de cozinha é conhecido quimicamente como:",
      "alternativas": [
        "HCl",
        "NaCl",
        "H₂O",
        "CO₂",
        "O₂"
      ],
      "correta": 1,
      "explicacao": "O cloreto de sódio tem fórmula NaCl.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "A passagem do estado líquido para o gasoso é chamada:",
      "alternativas": [
        "fusão",
        "solidificação",
        "vaporização",
        "condensação",
        "sublimação"
      ],
      "correta": 2,
      "explicacao": "Vaporização é a transformação de líquido em gás.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Qual partícula possui carga elétrica negativa?",
      "alternativas": [
        "próton",
        "nêutron",
        "elétron",
        "núcleo",
        "átomo neutro"
      ],
      "correta": 2,
      "explicacao": "O elétron possui carga negativa.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "O gás presente em maior proporção no ar atmosférico é:",
      "alternativas": [
        "oxigênio",
        "nitrogênio",
        "gás carbônico",
        "hidrogênio",
        "hélio"
      ],
      "correta": 1,
      "explicacao": "O nitrogênio representa aproximadamente 78% do ar seco.",
      "nivel": "fácil"
    },
    {
      "materia": "Química",
      "assunto": "Conceitos fundamentais",
      "enunciado": "Uma mistura homogênea apresenta:",
      "alternativas": [
        "duas fases visíveis",
        "uma única fase",
        "apenas sólidos",
        "componentes sempre coloridos",
        "somente gases"
      ],
      "correta": 1,
      "explicacao": "Misturas homogêneas apresentam aspecto uniforme e uma fase.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "A Revolução Francesa começou em:",
      "alternativas": [
        "1492",
        "1789",
        "1822",
        "1889",
        "1914"
      ],
      "correta": 1,
      "explicacao": "A Revolução Francesa teve início em 1789.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "As pirâmides de Gizé estão associadas à civilização:",
      "alternativas": [
        "romana",
        "egípcia",
        "inca",
        "fenícia",
        "grega"
      ],
      "correta": 1,
      "explicacao": "As pirâmides foram construídas no Egito Antigo.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "A Idade Média é tradicionalmente situada entre a queda de Roma Ocidental e:",
      "alternativas": [
        "Revolução Francesa",
        "queda de Constantinopla",
        "Primeira Guerra",
        "Revolução Industrial",
        "Independência do Brasil"
      ],
      "correta": 1,
      "explicacao": "A periodização tradicional vai de 476 a 1453.",
      "nivel": "média"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "Quem foi o primeiro imperador romano?",
      "alternativas": [
        "Júlio César",
        "Augusto",
        "Nero",
        "Constantino",
        "Trajano"
      ],
      "correta": 1,
      "explicacao": "Otávio Augusto tornou-se o primeiro imperador romano.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "A Primeira Guerra Mundial começou em:",
      "alternativas": [
        "1870",
        "1905",
        "1914",
        "1939",
        "1945"
      ],
      "correta": 2,
      "explicacao": "O conflito começou em 1914.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "A Segunda Guerra Mundial terminou em:",
      "alternativas": [
        "1918",
        "1939",
        "1942",
        "1945",
        "1950"
      ],
      "correta": 3,
      "explicacao": "A guerra terminou em 1945.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "O feudalismo foi característico principalmente da:",
      "alternativas": [
        "Antiguidade Clássica",
        "Europa medieval",
        "América contemporânea",
        "Revolução Industrial",
        "Guerra Fria"
      ],
      "correta": 1,
      "explicacao": "O sistema feudal marcou grande parte da Europa medieval.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "A Revolução Industrial teve início na:",
      "alternativas": [
        "França",
        "Inglaterra",
        "Rússia",
        "Itália",
        "Espanha"
      ],
      "correta": 1,
      "explicacao": "A industrialização começou na Inglaterra no século XVIII.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "A Guerra Fria envolveu principalmente:",
      "alternativas": [
        "Brasil e Argentina",
        "Estados Unidos e União Soviética",
        "França e Alemanha",
        "China e Japão",
        "Portugal e Espanha"
      ],
      "correta": 1,
      "explicacao": "A disputa geopolítica central foi entre EUA e URSS.",
      "nivel": "fácil"
    },
    {
      "materia": "História",
      "assunto": "História geral",
      "enunciado": "A escrita cuneiforme é associada aos:",
      "alternativas": [
        "sumérios",
        "astecas",
        "romanos",
        "vikings",
        "incas"
      ],
      "correta": 0,
      "explicacao": "Os sumérios desenvolveram a escrita cuneiforme na Mesopotâmia.",
      "nivel": "média"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "Qual é o maior continente em área?",
      "alternativas": [
        "Europa",
        "África",
        "Ásia",
        "Oceania",
        "Antártida"
      ],
      "correta": 2,
      "explicacao": "A Ásia é o maior continente em extensão territorial.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "Qual oceano banha a costa leste do Brasil?",
      "alternativas": [
        "Pacífico",
        "Índico",
        "Atlântico",
        "Ártico",
        "Antártico"
      ],
      "correta": 2,
      "explicacao": "O litoral brasileiro é banhado pelo Oceano Atlântico.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "A linha de longitude 0° é o meridiano de:",
      "alternativas": [
        "Equador",
        "Greenwich",
        "Capricórnio",
        "Câncer",
        "Data"
      ],
      "correta": 1,
      "explicacao": "O meridiano de Greenwich corresponde à longitude 0°.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "Qual é o país com maior extensão territorial do mundo?",
      "alternativas": [
        "Canadá",
        "China",
        "Estados Unidos",
        "Rússia",
        "Brasil"
      ],
      "correta": 3,
      "explicacao": "A Rússia é o maior país do mundo em área.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "O deserto do Saara localiza-se principalmente em qual continente?",
      "alternativas": [
        "Ásia",
        "África",
        "Europa",
        "América",
        "Oceania"
      ],
      "correta": 1,
      "explicacao": "O Saara ocupa grande parte do norte da África.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "O movimento de translação da Terra está relacionado:",
      "alternativas": [
        "às estações do ano",
        "aos dias e noites",
        "às fases da Lua",
        "aos terremotos",
        "às marés exclusivamente"
      ],
      "correta": 0,
      "explicacao": "A translação, junto à inclinação do eixo terrestre, determina as estações do ano.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "Qual é a camada gasosa que envolve a Terra?",
      "alternativas": [
        "litosfera",
        "hidrosfera",
        "atmosfera",
        "biosfera",
        "manto"
      ],
      "correta": 2,
      "explicacao": "A atmosfera é a camada de gases que envolve o planeta.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "A escala de um mapa representa a relação entre:",
      "alternativas": [
        "cores e símbolos",
        "distância no mapa e distância real",
        "altitude e temperatura",
        "latitude e longitude",
        "população e área"
      ],
      "correta": 1,
      "explicacao": "A escala indica a proporção entre medida cartográfica e medida real.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "A maior parte da população mundial vive atualmente em áreas:",
      "alternativas": [
        "rurais",
        "urbanas",
        "desérticas",
        "polares",
        "montanhosas"
      ],
      "correta": 1,
      "explicacao": "A população urbana supera a população rural no mundo.",
      "nivel": "fácil"
    },
    {
      "materia": "Geografia",
      "assunto": "Geografia geral",
      "enunciado": "Qual fenômeno corresponde ao desgaste e transporte de materiais da superfície?",
      "alternativas": [
        "erosão",
        "condensação",
        "fotossíntese",
        "magnetismo",
        "rotação"
      ],
      "correta": 0,
      "explicacao": "A erosão envolve desgaste e remoção/transporte de materiais do solo e das rochas.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Choose the correct form: 'We ___ friends.'",
      "alternativas": [
        "am",
        "is",
        "are",
        "be",
        "was"
      ],
      "correta": 2,
      "explicacao": "We is used with are in the present tense of to be.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "What is the meaning of 'school'?",
      "alternativas": [
        "hospital",
        "escola",
        "trabalho",
        "casa",
        "livro"
      ],
      "correta": 1,
      "explicacao": "School means escola.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Complete: 'She ___ my mother.'",
      "alternativas": [
        "am",
        "are",
        "is",
        "be",
        "were"
      ],
      "correta": 2,
      "explicacao": "She takes the verb is.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "The opposite of 'big' is:",
      "alternativas": [
        "large",
        "small",
        "tall",
        "long",
        "wide"
      ],
      "correta": 1,
      "explicacao": "Small is the opposite of big.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Choose the correct plural of 'car'.",
      "alternativas": [
        "cars",
        "caries",
        "car's",
        "cares",
        "carves"
      ],
      "correta": 0,
      "explicacao": "The regular plural is formed by adding -s.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Complete: 'They ___ soccer yesterday.'",
      "alternativas": [
        "play",
        "plays",
        "played",
        "playing",
        "are play"
      ],
      "correta": 2,
      "explicacao": "Yesterday indicates past time; played is the simple past.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "What does 'book' mean?",
      "alternativas": [
        "caneta",
        "livro",
        "mesa",
        "janela",
        "porta"
      ],
      "correta": 1,
      "explicacao": "Book means livro.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Choose the correct pronoun: 'John is a boy. ___ is tall.'",
      "alternativas": [
        "She",
        "It",
        "He",
        "We",
        "They"
      ],
      "correta": 2,
      "explicacao": "He is the subject pronoun used for a male person.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "Complete: 'I have ___ orange.'",
      "alternativas": [
        "a",
        "an",
        "thee",
        "some",
        "any"
      ],
      "correta": 1,
      "explicacao": "An is used before the vowel sound in orange.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Vocabulário e gramática",
      "enunciado": "What is the meaning of 'thank you'?",
      "alternativas": [
        "desculpe",
        "por favor",
        "obrigado",
        "bom dia",
        "até amanhã"
      ],
      "correta": 2,
      "explicacao": "Thank you means obrigado/obrigada.",
      "nivel": "fácil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “He didn't answer the phone. He ___ asleep.”",
      "alternativas": [
        "must been",
        "must have been",
        "should been",
        "must to be",
        "can been"
      ],
      "correta": 1,
      "explicacao": "“Must have + past participle” expresses a logical deduction about the past.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “You ___ told me about the problem earlier. Now it is too late to fix it.”",
      "alternativas": [
        "must have",
        "can have",
        "would",
        "may",
        "should have"
      ],
      "correta": 4,
      "explicacao": "“Should have + past participle” expresses criticism or regret about something that did not happen.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “The flight was delayed, so they ___ arrived yet.”",
      "alternativas": [
        "mustn't have",
        "needn't have",
        "can't have",
        "should to have",
        "won't to have"
      ],
      "correta": 2,
      "explicacao": "“Can't have + past participle” expresses strong certainty that something did not happen.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “We ___ hurried; the train was late anyway.”",
      "alternativas": [
        "mustn't have",
        "can't have",
        "should not to have",
        "needn't have",
        "would not have to"
      ],
      "correta": 3,
      "explicacao": "“Needn't have + past participle” means we did something that was not necessary.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “Yesterday, despite the storm, the pilot ___ land the plane safely.”",
      "alternativas": [
        "can",
        "must",
        "was able to",
        "may",
        "ought"
      ],
      "correta": 2,
      "explicacao": "For a single, specific achievement in the past we use “was able to” (or “managed to”), not “could”.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Which sentence expresses a prohibition?",
      "alternativas": [
        "You might enter this area.",
        "You could enter this area.",
        "You don't have to enter this area.",
        "You needn't enter this area.",
        "You mustn't enter this area."
      ],
      "correta": 4,
      "explicacao": "“Mustn't” expresses prohibition, while “don't have to” and “needn't” express absence of obligation.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "In which sentence does “could” express past ability?",
      "alternativas": [
        "Could you open the window, please?",
        "He could be lying.",
        "You could try the other store.",
        "When she was five, she could read.",
        "It could rain tomorrow."
      ],
      "correta": 3,
      "explicacao": "In “When she was five, she could read”, “could” refers to an ability she had in the past.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "In “He might have missed the bus”, the modal verb expresses:",
      "alternativas": [
        "obligation in the present",
        "possibility about the past",
        "ability in the future",
        "certainty about the past",
        "permission in the past"
      ],
      "correta": 1,
      "explicacao": "“Might have + past participle” expresses possibility (uncertainty) about the past.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct reported form of: “I can help you,” she said.",
      "alternativas": [
        "She said she could help me.",
        "She said she can helped me.",
        "She said she could helped me.",
        "She said she cans help me.",
        "She said she must help me."
      ],
      "correta": 0,
      "explicacao": "In reported speech, “can” usually changes to “could”, followed by the base form of the verb.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “Yesterday we ___ wake up at 5 a.m. to start the march.”",
      "alternativas": [
        "must",
        "had to",
        "have to",
        "musted",
        "ought to"
      ],
      "correta": 1,
      "explicacao": "“Must” has no past form; to express past obligation we use “had to”.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “The suspect ___ have committed the crime; he was abroad at the time.”",
      "alternativas": [
        "can't",
        "mustn't",
        "needn't",
        "may",
        "might"
      ],
      "correta": 0,
      "explicacao": "“Can't have + past participle” expresses certainty that something was impossible.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “If I were you, I ___ accept the offer.”",
      "alternativas": [
        "would",
        "will",
        "can",
        "must",
        "shall"
      ],
      "correta": 0,
      "explicacao": "“Would” is used in the main clause of second-conditional sentences and to give advice.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “The documents ___ be signed before the ceremony begins.”",
      "alternativas": [
        "must to",
        "musts",
        "ought",
        "must",
        "are"
      ],
      "correta": 3,
      "explicacao": "“Must” is followed by the base form (here, “be” + past participle in the passive voice).",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Which sentence is INCORRECT?",
      "alternativas": [
        "They should to study.",
        "She can drive.",
        "He must go now.",
        "We may leave early.",
        "I might be late."
      ],
      "correta": 0,
      "explicacao": "Modal verbs are followed by the base form without “to”: “They should study.”",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "In “Shall I carry your bag?”, the modal verb “shall” is used to:",
      "alternativas": [
        "express ability",
        "express obligation",
        "make an offer",
        "express prohibition",
        "express a past habit"
      ],
      "correta": 2,
      "explicacao": "“Shall I…?” is used to offer help or ask for the other person's opinion.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the best option: “You have a terrible cough. You ___ see a doctor today; otherwise it may get worse.”",
      "alternativas": [
        "could",
        "might",
        "may",
        "can",
        "had better"
      ],
      "correta": 4,
      "explicacao": "“Had better” expresses strong advice with a warning of a bad consequence; “could” and “might” are only weak suggestions.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct option: “I ___ rather stay home than go out tonight.”",
      "alternativas": [
        "should",
        "must",
        "would",
        "can",
        "ought"
      ],
      "correta": 2,
      "explicacao": "“Would rather + base verb” expresses preference.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the correct question tag: “She can swim, ___?”",
      "alternativas": [
        "can't she",
        "doesn't she",
        "isn't she",
        "can she",
        "won't she"
      ],
      "correta": 0,
      "explicacao": "The tag repeats the modal verb and reverses polarity: positive sentence → negative tag.",
      "nivel": "média"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Choose the best English translation of: “Você não deveria ter saído sem avisar.”",
      "alternativas": [
        "You mustn't leave without warning.",
        "You can't leave without warning.",
        "You needn't have left without warning.",
        "You shouldn't have left without warning.",
        "You mightn't leave without warning."
      ],
      "correta": 3,
      "explicacao": "“Shouldn't have + past participle” expresses criticism of something that happened in the past.",
      "nivel": "difícil"
    },
    {
      "materia": "Inglês",
      "assunto": "Modal verbs",
      "enunciado": "Which sentence is a polite request?",
      "alternativas": [
        "You must lend me your pen.",
        "Would you please lend me your pen?",
        "You lend me your pen.",
        "You needn't lend me your pen.",
        "You mustn't lend me your pen."
      ],
      "correta": 1,
      "explicacao": "“Would you please…?” is a polite form of request.",
      "nivel": "média"
    }
  ]
};

if (typeof module !== "undefined" && module.exports) module.exports = BANCO;
