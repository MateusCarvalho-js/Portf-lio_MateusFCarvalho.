const projetos = [
  {
    titulo: "Papelaria Criativa",
    descricao: "Promoção escolar",
    categoria: "papelaria",
    imagem: "https://picsum.photos/400/400?1",
  },
  {
    titulo: "Restaurante Grill",
    descricao: "Campanha fim de semana",
    categoria: "restaurante",
    imagem: "https://picsum.photos/400/400?2",
  },
  {
    titulo: "Moda Feminina",
    descricao: "Nova coleção",
    categoria: "moda",
    imagem: "https://picsum.photos/400/400?3",
  },
  {
    titulo: "Volta às Aulas",
    descricao: "Descontos especiais",
    categoria: "papelaria",
    imagem: "https://picsum.photos/400/400?4",
  },
];

const container = document.getElementById("portfolio");
const buttons = document.querySelectorAll(".filtro button");

function renderizar(lista) {
  container.innerHTML = "";

  lista.forEach((projeto, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${projeto.imagem}">
      <div class="card-content">
        <h3>${projeto.titulo}</h3>
        <p>${projeto.descricao}</p>
      </div>
    `;

    card.onclick = () => abrirModal(projeto.imagem);

    container.appendChild(card);

    // animação ao aparecer
    setTimeout(() => {
      card.classList.add("show");
    }, index * 100);
  });
}

function filtrar(categoria) {
  buttons.forEach((btn) => btn.classList.remove("active"));

  event.target.classList.add("active");

  if (categoria === "todos") {
    renderizar(projetos);
  } else {
    const filtrados = projetos.filter((p) => p.categoria === categoria);
    renderizar(filtrados);
  }
}

function abrirModal(src) {
  const modal = document.getElementById("modal");
  const img = document.getElementById("modalImg");

  img.src = src;
  modal.style.display = "flex";
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

renderizar(projetos);
