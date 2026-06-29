// ----- Dados do currículo nos dois idiomas -----
const DATA = {
  pt: {
    htmlLang: "pt-BR",
    tagline: "Engenharia de Computação · Análise de Dados · Full Stack",
    phone: "(12) 99618-3274",
    print: "PDF",
    sections: [
      {
        title: "Resumo Profissional",
        type: "text",
        body: "Estudante de Engenharia de Computação na UTFPR, com experiência prática em <strong>Análise de Dados</strong>, atuando na Drogamais com <strong>Python, SQL e Automação</strong> para otimização de processos e análise de informações. Possui também base em desenvolvimento Full Stack (Node.js, React, Next.js) e projetos em Machine Learning. Atua em projetos reais através de empresa júnior, iniciativas acadêmicas e extracurriculares."
      },
      {
        title: "Objetivos",
        type: "text",
        body: "Desenvolver minha carreira profissional atuando na área de <strong>Dados</strong>, aplicando conhecimentos em Python, SQL e Automação. E também desenvolver minhas habilidades em desenvolvimento de <strong>software/web</strong> com ReactJS, NodeJS e Python."
      },
      {
        title: "Formação Acadêmica",
        type: "entries",
        items: [
          { title: "UTFPR – Universidade Tecnológica Federal do Paraná", date: "Jul 2022 – Jun 2027 (em andamento)", desc: "Bacharelado em Engenharia de Computação" },
          { title: "ETEC – Escola Técnica Estadual", date: "Jan 2015 – Dez 2017", desc: "Técnico em Contabilidade" }
        ]
      },
      {
        title: "Experiências",
        type: "entries",
        items: [
          { title: "Analista de Dados – Drogamais", date: "2025 – atual", desc: "Responsável pela criação de scripts para a extração de dados por API ou por meio de automação como Power Automate ou Selenium, processamento e transformação de dados através das linguagens <strong>Python</strong> (pandas) e <strong>SQL</strong>. E criação de data view para diretoria e lojistas, Power BI, para contribuir para decisões estratégicas para o varejo farmacêutico e eficiência operacional." },
          { title: "Desenvolvedor Back-End – Empresa Júnior Unect", date: "2024 – 2025", desc: "Atuação com Node.js, Express.js, JWT, React.js, Next.js e bancos de dados (MongoDB) no desenvolvimento de soluções para aplicações Web, Desktop e Mobile." },
          { title: "Desenvolvedor – Projeto LtSat UTFPR", date: "2024 – 2025", desc: "Desenvolveu sistema de recepção e visualização de dados de um satélite (STM32), com back-end em Node.js e exibição interativa em D3.js no front-end. Participou da CanSat Competition nos EUA, representando o Brasil como a única equipe brasileira." }
        ]
      },
      {
        title: "Habilidades",
        type: "skills",
        items: [
          { label: "Dados e Automação", value: "Python, SQL (PostgreSQL, MariaDB, MongoDB), Pandas, NumPy, Automação, TensorFlow, Keras, Scikit-learn" },
          { label: "Back-End", value: "Node.js, Express.js, JWT, Java Spring Boot" },
          { label: "Front-End", value: "React.js, Next.js, HTML, CSS, Tailwind, Bootstrap" },
          { label: "Ferramentas", value: "Git, GitHub, Linux, WSL, Postman, QtCreator" },
          { label: "Outras Linguagens", value: "C, C++" }
        ]
      },
      {
        title: "Idiomas",
        type: "skills",
        items: [
          { label: "Inglês", value: "Intermediário (B1) – leitura, escrita, escuta e conversação. Formação pelo CALEM (Centro Acadêmico de Línguas Estrangeiras Modernas) na UTFPR." }
        ]
      },
      {
        title: "Projetos Educacionais de Software",
        type: "entries",
        items: [
          { title: "API para Clínica Veterinária", desc: "Desenvolveu uma API RESTful completa com Node.js e Express, incluindo autenticação via JWT e integração com MongoDB Atlas. Utilização do Postman para testes automatizados e organização de fluxo de requisições com scripts.", link: { url: "https://github.com/GianSE/capacitacao-parte2", text: "github.com/GianSE/capacitacao-parte2" } },
          { title: "UTF em Foco", desc: "Desenvolveu um site informativo responsivo como projeto acadêmico, utilizando HTML, CSS (Bootstrap) e JavaScript. Estrutura modular e layout adaptável para diferentes dispositivos.", link: { url: "https://gianse.github.io/UTF_em_Foco/", text: "gianse.github.io/UTF_em_Foco/" } },
          { title: "ClimaTech (Desktop)", desc: "Desenvolveu aplicação desktop em C++ (Qt Creator) com integração à API de clima (OpenWeather) e banco de dados PostgreSQL para persistência dos dados consultados.", link: { url: "https://github.com/GianSE/poo2_climatech", text: "github.com/GianSE/poo2_climatech" } },
          { title: "MobileNet – Cifar10", desc: "Desenvolveu um modelo de rede neural convolucional usando MobileNet para classificação de imagens no conjunto de dados CIFAR-10. O projeto utilizou TensorFlow, Keras e técnicas de pré-processamento e avaliação de desempenho em visão computacional.", link: { url: "https://colab.research.google.com/drive/1AGP831WCSEpkeN7zi-tSyno52o2E8LfE", text: "Notebook no Google Colab do treinamento" } },
          { title: "Simulação de Tunelamento Quântico (Iniciação Científica)", desc: "Desenvolveu uma simulação do fenômeno de tunelamento quântico utilizando Python. Modelagem matemática da equação de Schrödinger em potenciais unidimensionais, com visualizações gráficas usando Matplotlib e geração de animações com FFmpeg. Projeto voltado à compreensão visual de fenômenos da mecânica quântica.", link: { url: "https://colab.research.google.com/drive/122zQ2S9tb0PJ_tqczK8SwqvF77C_w4Md?usp=sharing", text: "Notebook no Google Colab da simulação" } }
        ]
      }
    ]
  },

  en: {
    htmlLang: "en",
    tagline: "Computer Engineering · Data Analysis · Full Stack",
    phone: "+55 (12) 99618-3274",
    print: "PDF",
    sections: [
      {
        title: "Professional Summary",
        type: "text",
        body: "Computer Engineering student at UTFPR with hands-on experience in Full Stack development (Node.js, React, Next.js) and projects involving Data and AI. Engaged in real-world applications through a junior enterprise, academic initiatives, and extracurricular activities."
      },
      {
        title: "Career Objective",
        type: "text",
        body: "To work as a Full Stack Developer or Data Analyst, applying modern technologies to develop intelligent applications focused on delivering tangible results."
      },
      {
        title: "Education",
        type: "entries",
        items: [
          { title: "UTFPR – Federal University of Technology – Paraná", date: "Jul 2022 – Jun 2027 (in progress)", desc: "Bachelor's Degree in Computer Engineering" },
          { title: "ETEC – Technical School of the State of São Paulo", date: "Jan 2015 – Dec 2017", desc: "Technical Degree in Accounting" }
        ]
      },
      {
        title: "Experiences",
        type: "entries",
        items: [
          { title: "Treasurer – UTFPR Student Council (DA)", date: "2023 – 2024", desc: "Automated treasury processes using Google Sheets, App Script, and the PagBank API (payment gateway). Reduced manual spreadsheet work and improved financial control for the student organization." },
          { title: "Developer – LtSat UTFPR Project", date: "2024 – 2025", desc: "Developed a data reception and visualization system for a satellite (STM32), with a back-end built in Node.js and interactive visualizations using D3.js on the front-end. Represented Brazil in the CanSat Competition (USA) as the country's only team." },
          { title: "Back-End Developer – Unect Junior Enterprise", date: "2025 – present", desc: "Working with Node.js, Express.js, JWT, React.js, Next.js, and databases (MongoDB, PostgreSQL). The junior enterprise develops Web, Desktop, and Mobile application solutions." }
        ]
      },
      {
        title: "Skills",
        type: "skills",
        items: [
          { label: "Back-End", value: "Node.js, Express.js, JWT, Java Spring Boot, MongoDB, PostgreSQL, MySQL" },
          { label: "Front-End", value: "React.js, Next.js, HTML, CSS, Tailwind, Bootstrap" },
          { label: "AI / Data", value: "Python, Pandas, NumPy, TensorFlow, Keras, Scikit-learn" },
          { label: "Tools", value: "Git, GitHub, Linux, WSL, Postman, QtCreator" },
          { label: "Other Languages", value: "C, C++" }
        ]
      },
      {
        title: "Languages",
        type: "skills",
        items: [
          { label: "English", value: "Intermediate (B1) – reading, writing, listening, and speaking. Studied at CALEM (Center for Modern Foreign Languages) – UTFPR." }
        ]
      },
      {
        title: "Academic Projects",
        type: "entries",
        items: [
          { title: "Veterinary Clinic API", desc: "Developed a complete RESTful API using Node.js and Express, including JWT authentication and MongoDB Atlas integration. Used Postman for automated testing and organized request flows with scripts.", link: { url: "https://github.com/GianSE/capacitacao-parte2", text: "github.com/GianSE/capacitacao-parte2" } },
          { title: "UTF em Foco", desc: "Built a responsive informational website as an academic project using HTML, CSS (Bootstrap), and JavaScript. Modular structure and responsive layout for multiple devices.", link: { url: "https://gianse.github.io/UTF_em_Foco/", text: "gianse.github.io/UTF_em_Foco/" } },
          { title: "ClimaTech (Desktop)", desc: "Developed a desktop application in C++ (Qt Creator) integrating the OpenWeather API and PostgreSQL database to persist queried data.", link: { url: "https://github.com/GianSE/poo2_climatech", text: "github.com/GianSE/poo2_climatech" } },
          { title: "MobileNet – Cifar10", desc: "Created a convolutional neural network model using MobileNet for image classification with the CIFAR-10 dataset. The project involved TensorFlow, Keras, preprocessing techniques, and performance evaluation in computer vision.", link: { url: "https://colab.research.google.com/drive/1AGP831WCSEpkeN7zi-tSyno52o2E8LfE", text: "Google Colab Notebook" } },
          { title: "Quantum Tunneling Simulation (Scientific Research)", desc: "Simulated the quantum tunneling phenomenon using Python. Modeled the Schrödinger equation for one-dimensional potentials, with graphical visualizations using Matplotlib and animations generated via FFmpeg. A project aimed at visually exploring quantum mechanics.", link: { url: "https://colab.research.google.com/drive/122zQ2S9tb0PJ_tqczK8SwqvF77C_w4Md?usp=sharing", text: "Google Colab Notebook" } }
        ]
      }
    ]
  }
};

// ----- Renderização -----
function renderSection(sec) {
  let inner = "";
  if (sec.type === "text") {
    inner = `<p>${sec.body}</p>`;
  } else if (sec.type === "entries") {
    inner = sec.items.map((it) => {
      const head = `<div class="entry-head"><span class="entry-title">${it.title}</span>${it.date ? `<span class="entry-date">${it.date}</span>` : ""}</div>`;
      const link = it.link ? `<br><a href="${it.link.url}" target="_blank" rel="noopener">${it.link.text}</a>` : "";
      return `<div class="entry">${head}<div class="entry-desc">${it.desc}${link}</div></div>`;
    }).join("");
  } else if (sec.type === "skills") {
    inner = `<ul class="skills">${sec.items.map((it) => `<li><strong>${it.label}:</strong> ${it.value}</li>`).join("")}</ul>`;
  }
  return `<section class="section"><h2>${sec.title}</h2>${inner}</section>`;
}

function setLanguage(lang) {
  const data = DATA[lang];
  document.documentElement.lang = data.htmlLang;

  // Campos com data-i18n no cabeçalho/toolbar
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (data[key] !== undefined) el.innerHTML = data[key];
  });

  // Conteúdo das seções
  document.getElementById("content").innerHTML = data.sections.map(renderSection).join("");

  // Estado dos botões
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  localStorage.setItem("cv-lang", lang);
}

// ----- Tema -----
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelector(".theme-icon").textContent = theme === "dark" ? "☀" : "🌙";
  localStorage.setItem("cv-theme", theme);
}

// ----- Inicialização -----
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("cv-lang") || (navigator.language.startsWith("en") ? "en" : "pt");
  setLanguage(savedLang);

  const savedTheme = localStorage.getItem("cv-theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  setTheme(savedTheme);

  document.querySelectorAll(".lang-btn").forEach((btn) =>
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang))
  );

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });

  document.getElementById("print-btn").addEventListener("click", () => window.print());

  document.getElementById("year").textContent = new Date().getFullYear();
});
