
const produtos = [
  {
    nome: "Bolsa Natural",
    preco: "R$ 00,00",
    categoria: "Bolsas",
    imagens: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600",
      "imagens/bolsa-natural-2.jpg",
      "imagens/bolsa-natural-3.jpg"
    ]
  },
  {
    nome: "Bolsa Elegance",
    preco: "R$ 00,00",
    categoria: "Bolsas",
    imagens: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
      "imagens/bolsa-elegance-2.jpg",
      "imagens/bolsa-elegance-3.jpg"
    ]
  },
  {
    nome: "Colar Dourado",
    preco: "R$ 00,00",
    categoria: "Colares",
    imagens: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
      "imagens/colar-dourado-2.jpg",
      "imagens/colar-dourado-3.jpg"
    ]
  },
  {
    nome: "Bolsa Preta",
    preco: "R$ 00,00",
    categoria: "Bolsas",
    imagens: [
      "imagens/bolsa-preta-1.jpg",
      "imagens/bolsa-preta-2.jpg",
      "imagens/bolsa-preta-3.jpg"
    ]
  },
  {
    nome: "Bolsa Bege",
    preco: "R$ 00,00",
    categoria: "Bolsas",
    imagens: [
      "imagens/bolsa-bege-1.jpg",
      "imagens/bolsa-bege-2.jpg",
      "imagens/bolsa-bege-3.jpg"
    ]
  },
  {
    nome: "Colar Artesanal",
    preco: "R$ 00,00",
    categoria: "Colares",
    imagens: [
      "imagens/colar-artesanal-1.jpg",
      "imagens/colar-artesanal-2.jpg",
      "imagens/colar-artesanal-3.jpg"
    ]
  },
  {
    nome: "Bolsa Charm",
    preco: "R$ 00,00",
    categoria: "Bolsas",
    imagens: [
      "imagens/bolsa-charm-1.jpg",
      "imagens/bolsa-charm-2.jpg",
      "imagens/bolsa-charm-3.jpg"
    ]
  },
  {
    nome: "Bolsa Premium",
    preco: "R$ 00,00",
    categoria: "Bolsas",
    imagens: [
      "imagens/bolsa-premium-1.jpg",
      "imagens/bolsa-premium-2.jpg",
      "imagens/bolsa-premium-3.jpg"
    ]
  },
  {
    nome: "Colar Elegance",
    preco: "R$ 00,00",
    categoria: "Colares",
    imagens: [
      "imagens/colar-elegance-1.jpg",
      "imagens/colar-elegance-2.jpg",
      "imagens/colar-elegance-3.jpg"
    ]
  },
  {
    nome: "Bolsa Clássica",
    preco: "R$ 00,00",
    categoria: "Bolsas",
    imagens: [
      "imagens/bolsa-classica-1.jpg",
      "imagens/bolsa-classica-2.jpg",
      "imagens/bolsa-classica-3.jpg"
    ]
  },
  {
    nome: "Bolsa Delicata",
    preco: "R$ 00,00",
    categoria: "Bolsas",
    imagens: [
      "imagens/bolsa-delicata-1.jpg",
      "imagens/bolsa-delicata-2.jpg",
      "imagens/bolsa-delicata-3.jpg"
    ]
  },
  {
    nome: "Colar Dourado Artesanal",
    preco: "R$ 00,00",
    categoria: "Colares",
    imagens: [
      "imagens/colar-dourado-artesanal-1.jpg",
      "imagens/colar-dourado-artesanal-2.jpg",
      "imagens/colar-dourado-artesanal-3.jpg"
    ]
  },
  {
    nome: "Bolsa Exclusiva",
    preco: "R$ 00,00",
    categoria: "Bolsas",
    imagens: [
      "imagens/bolsa-exclusiva-1.jpg",
      "imagens/bolsa-exclusiva-2.jpg",
      "imagens/bolsa-exclusiva-3.jpg"
    ]
  }
];

const lista = document.getElementById("listaProdutos");

produtos.forEach((produto, index) => {
  produto.fotoAtual = 0;

  lista.innerHTML += `
    <div class="produto">
      <div class="carrossel">
        <img
          src="${produto.imagens[0]}"
          alt="${produto.nome}"
          id="foto-produto-${index}"
        >

        <button
          class="seta seta-esquerda"
          onclick="mudarFoto(${index}, -1)"
          aria-label="Foto anterior"
        >❮</button>

        <button
          class="seta seta-direita"
          onclick="mudarFoto(${index}, 1)"
          aria-label="Próxima foto"
        >❯</button>

        <span class="contador" id="contador-${index}">
          1/${produto.imagens.length}
        </span>
      </div>

      <h3>${produto.nome}</h3>
      <p>${produto.categoria}</p>
      <strong>${produto.preco}</strong>

      <button class="botao" onclick="comprar('${produto.nome}')">
        Tenho interesse
      </button>
    </div>
  `;
});

function mudarFoto(index, direcao) {
  const produto = produtos[index];

  produto.fotoAtual =
    (produto.fotoAtual + direcao + produto.imagens.length)
    % produto.imagens.length;

  document.getElementById(`foto-produto-${index}`).src =
    produto.imagens[produto.fotoAtual];

  document.getElementById(`contador-${index}`).textContent =
    `${produto.fotoAtual + 1}/${produto.imagens.length}`;
}

function comprar(nome) {
  const telefone = "5541992087479";
  const mensagem = `Olá! Tenho interesse no produto ${nome}. Gostaria de mais informações.`;

  window.open(
    `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`,
    "_blank"
  );
}

