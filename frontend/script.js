// ===== CONFIGURAÇÃO DO BACKEND =====
const backendUrl = "https://seu-backend.onrender.com"; // altere para sua API

// ===== MENU HAMBÚRGUER =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true" || false;
    menuToggle.setAttribute("aria-expanded", (!expanded).toString());
    navLinks.classList.toggle("show");
  });

  document.querySelectorAll(".nav-links a, .dropdown-toggle").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ===== DROPDOWNS (Parceiros e Área Restrita) =====
document.querySelectorAll(".has-dropdown").forEach((dropdown) => {
  const toggle = dropdown.querySelector(".dropdown-toggle");
  const menu = dropdown.querySelector(".dropdown");

  if (toggle && menu) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", (!expanded).toString());
      menu.classList.toggle("open");
    });

    document.addEventListener("click", (event) => {
      if (!toggle.contains(event.target) && !menu.contains(event.target)) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }
});

// ===== ANYDESK: suporte remoto =====
const anydeskBtns = document.querySelectorAll(".acao-anydesk");

if (anydeskBtns.length) {
  anydeskBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      window.open("https://anydesk.com/pt/downloads/thank-you?dv=win_exe", "_blank", "noopener");
    });
  });
}

// ===== LAZY LOADING DE IMAGENS =====
const lazyImages = document.querySelectorAll('img[data-src]');

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        imageObserver.unobserve(img);
      }
    });
  }, { threshold: 0.1 });

  lazyImages.forEach(img => {
    imageObserver.observe(img);
  });
} else {
  // Fallback para browsers antigos
  lazyImages.forEach(img => {
    img.src = img.dataset.src || img.src;
    img.classList.add('loaded');
  });
}

// ===== DARK MODE TOGGLE =====
const darkModeToggle = document.createElement('button');
darkModeToggle.id = 'dark-mode-toggle';
darkModeToggle.setAttribute('aria-label', 'Alternar tema escuro');
darkModeToggle.innerHTML = '🌙';

const body = document.body;
const isDark = localStorage.getItem('darkMode') === 'true';

if (isDark) {
  body.classList.add('dark-mode');
  darkModeToggle.innerHTML = '☀️';
}

darkModeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  const isDarkMode = body.classList.contains('dark-mode');
  localStorage.setItem('darkMode', isDarkMode);
  darkModeToggle.innerHTML = isDarkMode ? '☀️' : '🌙';
});

document.body.appendChild(darkModeToggle);

// ===== SCROLL PROGRESS BAR =====
const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = `${scrolled}%`;
});

// ===== ANIMAÇÕES AO SCROLLAR =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .portfolio-section-home h2, .contato-section h1').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  scrollObserver.observe(el);
});

// ===== CONTATO: validação aprimorada =====
const contatoForm = document.getElementById("contato-form");

if (contatoForm) {
  contatoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const campos = {
      nome: document.getElementById('nome')?.value.trim(),
      email: document.getElementById('email')?.value.trim(),
      mensagem: document.getElementById('mensagem')?.value.trim()
    };

    let valido = true;

    // Limpar erros anteriores
    document.querySelectorAll('.error-msg').forEach(e => e.textContent = '');
    document.querySelectorAll('input, textarea').forEach(i => i.style.borderColor = '#ccc');

    // Validar nome
    if (!campos.nome || campos.nome.length < 3) {
      mostrarErro('nome', 'Nome deve ter pelo menos 3 caracteres');
      valido = false;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!campos.email || !emailRegex.test(campos.email)) {
      mostrarErro('email', 'E-mail inválido');
      valido = false;
    }

    // Validar mensagem
    if (!campos.mensagem || campos.mensagem.length < 10) {
      mostrarErro('mensagem', 'Mensagem deve ter pelo menos 10 caracteres');
      valido = false;
    }

    if (valido) {
      // Simular envio
      const submitBtn = contatoForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      setTimeout(() => {
        alert('✅ Mensagem enviada com sucesso!\nEntraremos em contato em breve.');
        contatoForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, 1500);
    }
  });
}

function mostrarErro(campo, msg) {
  const field = document.getElementById(campo);
  if (field) {
    const error = field.closest('.form-field').querySelector('.error-msg');
    if (error) error.textContent = msg;
    field.style.borderColor = '#ff5252';
  }
}

// ===== CLIENTE: login =====
const loginForm = document.getElementById("login-form");

if (loginForm) {
  const loginMsg = document.getElementById("login-msg");

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value.trim();

    // Resetar mensagens
    if (loginMsg) {
      loginMsg.style.display = "none";
      loginMsg.textContent = "";
    }

    // Validação básica
    if (!usuario || !senha) {
      if (loginMsg) {
        loginMsg.style.display = "block";
        loginMsg.textContent = "Preencha usuário e senha.";
        loginMsg.style.color = "#b00020";
      }
      return;
    }

    // Simular loading
    const submitBtn = loginForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Entrando...';

    try {
      // Para desenvolvimento local, simular login
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        setTimeout(() => {
          // Login de teste
          if (usuario === 'cliente' && senha === 'senha123') {
            localStorage.setItem("token", "token_de_teste");
            window.location.href = "area-restrita.html";
          } else {
            if (loginMsg) {
              loginMsg.style.display = "block";
              loginMsg.textContent = "Usuário ou senha inválidos.";
              loginMsg.style.color = "#b00020";
            }
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
          }
        }, 1000);
      } else {
        // Produção - API real
        const res = await fetch(`${backendUrl}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ usuario, senha })
        });

        const data = await res.json();

        if (res.ok) {
          localStorage.setItem("token", data.token);
          window.location.href = "area-restrita.html";
        } else {
          if (loginMsg) {
            loginMsg.style.display = "block";
            loginMsg.textContent = data.error || "Falha no login.";
            loginMsg.style.color = "#b00020";
          }
        }
      }
    } catch (err) {
      if (loginMsg) {
        loginMsg.style.display = "block";
        loginMsg.textContent = "Erro de conexão com servidor.";
        loginMsg.style.color = "#b00020";
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}

// ===== ÁREA RESTRITA: carregar dados protegidos =====
const dadosContainer = document.getElementById("dados-clientes");

if (dadosContainer) {
  async function carregarDados() {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Você precisa estar logado.");
      window.location.href = "cliente.html";
      return;
    }

    dadosContainer.innerHTML = '<div class="spinner"></div><p>Carregando seus documentos...</p>';

    try {
      // Para desenvolvimento local
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        setTimeout(() => {
          dadosContainer.innerHTML = `
            <h2>📁 Seus Documentos</h2>
            <div class="card">
              <h3>Boletos</h3>
              <ul>
                <li>Boleto Janeiro/2026</li>
                <li>Boleto Dezembro/2025</li>
                <li>Boleto Novembro/2025</li>
              </ul>
            </div>
            <div class="card">
              <h3>Notas Fiscais</h3>
              <ul>
                <li>Nota Fiscal Serviço - Dez/2025</li>
                <li>Nota Fiscal Produto - Nov/2025</li>
              </ul>
            </div>
            <div class="card">
              <h3>Relatórios</h3>
              <ul>
                <li>Relatório Mensal - Dez/2025</li>
                <li>Relatório Anual - 2025</li>
              </ul>
            </div>
          `;
        }, 1500);
      } else {
        // Produção - API real
        const res = await fetch(`${backendUrl}/api/dados/financeiro`, {
          headers: { "Authorization": "Bearer " + token }
        });

        const data = await res.json();

        if (res.ok) {
          dadosContainer.innerHTML = `
            <h2>📁 Seus Documentos</h2>
            <div class="card">
              <h3>Boletos</h3>
              <p>${data.boletos.join(", ")}</p>
            </div>
            <div class="card">
              <h3>Notas Fiscais</h3>
              <p>${data.notas.join(", ")}</p>
            </div>
            <div class="card">
              <h3>Relatórios</h3>
              <p>${data.relatorios.join(", ")}</p>
            </div>
          `;
        } else {
          alert(data.error || "Sessão expirada");
          localStorage.removeItem("token");
          window.location.href = "cliente.html";
        }
      }
    } catch (err) {
      dadosContainer.innerHTML = "<p>❌ Erro ao carregar documentos.</p>";
    }
  }

  carregarDados();

  // Logout
  const logoutBtn = document.getElementById("logout");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      if (confirm('Deseja realmente sair?')) {
        localStorage.removeItem("token");
        window.location.href = "cliente.html";
      }
    });
  }
}

// ===== PRELOAD DE FONTES =====
if ('fonts' in document) {
  document.fonts.load('400 16px Poppins');
  document.fonts.load('600 16px Poppins');
}