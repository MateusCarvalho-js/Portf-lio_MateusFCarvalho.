const projetos = [
  {
    titulo: "Restaurante Grill",
    descricao: "Campanha fim de semana",
    categoria: "restaurante",
    imagem: "./imgs/projetos/restaurante/restaurante1.png",
  },
  {
    titulo: "Promoção Quarta",
    descricao: "Oferta especial",
    categoria: "restaurante",
    imagem: "./imgs/projetos/restaurante/restaurante2.png",
  },

  {
    titulo: "Moda Feminina",
    descricao: "Nova coleção",
    categoria: "moda",
    imagem: "./imgs/projetos/moda/moda1.png",
  },
  {
    titulo: "Look da Semana",
    descricao: "Destaque",
    categoria: "moda",
    imagem: "./imgs/projetos/moda/moda2.png",
  },

  {
    titulo: "Convite Especial",
    descricao: "Arte gastronômica",
    categoria: "comida",
    imagem: "./imgs/projetos/comida/invista.jpg",
  },
  {
    titulo: "Promoção Quarta",
    descricao: "Campanha semanal",
    categoria: "comida",
    imagem: "./imgs/projetos/comida/quarta-f2.jpg",
  },
  {
    titulo: "Oferta Quinta",
    descricao: "Promoção",
    categoria: "comida",
    imagem: "./imgs/projetos/comida/quinta-f1.jpg",
  },
  {
    titulo: "Promoção Terça",
    descricao: "Engajamento",
    categoria: "comida",
    imagem: "./imgs/projetos/comida/terca1.jpg",
  },
];

const container = document.getElementById("portfolio");
const buttons = document.querySelectorAll(".filtro-buttons button");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");

/* RENDER */
function renderizar(lista) {
  container.innerHTML = "";

  lista.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.imagem}" alt="${item.titulo}">
      <div class="card-content">
        <h3>${item.titulo}</h3>
        <p>${item.descricao}</p>
      </div>
    `;

    card.addEventListener("click", () => abrirModal(item.imagem));

    container.appendChild(card);

    setTimeout(() => card.classList.add("show"), i * 80);
  });
}

/* FILTRO */
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const categoria = btn.dataset.filter;

    if (categoria === "todos") {
      renderizar(projetos);
    } else {
      renderizar(projetos.filter((p) => p.categoria === categoria));
    }
  });
});

/* MODAL PROFISSIONAL */
function abrirModal(src) {
  modal.style.display = "flex";
  modalImg.src = src;

  setTimeout(() => {
    modal.classList.add("show");
  }, 10);
}

function fecharModal() {
  modal.classList.remove("show");

  setTimeout(() => {
    modal.style.display = "none";
    modalImg.src = "";
  }, 300);
}

modal.addEventListener("click", fecharModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharModal();
});

/* INIT */
renderizar(projetos);
