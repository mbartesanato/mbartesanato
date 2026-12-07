

const produtos = [
  {
    nome: "Bolsa Natural",
    preco: "R$ 89,90",
    categoria: "Bolsa",
    imagem: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600"
  },
  {
    nome: "Bolsa Elegance",
    preco: "R$ 99,90",
    categoria: "Bolsa",
    imagem: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    nome: "Colar Dourado",
    preco: "R$ 49,90",
    categoria: "Colar",
    imagem: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
  },
  {
    nome: "Bolsa Natural",
    preco: "R$ 89,90",
    categoria: "Bolsa",
    imagem: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600"
  },
  {
    nome: "Bolsa Elegance",
    preco: "R$ 99,90",
    categoria: "Bolsa",
    imagem: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    nome: "Colar Dourado",
    preco: "R$ 49,90",
    categoria: "Colar",
    imagem: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
  },
  {
    nome: "Bolsa Natural",
    preco: "R$ 89,90",
    categoria: "Bolsa",
    imagem: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600"
  },
  {
    nome: "Bolsa Elegance",
    preco: "R$ 99,90",
    categoria: "Bolsa",
    imagem: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    nome: "Colar Dourado",
    preco: "R$ 49,90",
    categoria: "Colar",
    imagem: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
  },
  {
    nome: "Bolsa Natural",
    preco: "R$ 89,90",
    categoria: "Bolsa",
    imagem: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600"
  },
  {
    nome: "Bolsa Elegance",
    preco: "R$ 99,90",
    categoria: "Bolsa",
    imagem: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    nome: "Colar Dourado",
    preco: "R$ 49,90",
    categoria: "Colar",
    imagem: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
  }
];

const lista = document.getElementById("listaProdutos");

produtos.forEach(produto => {
  lista.innerHTML += `
    <div class="produto">
      <img src="${produto.imagem}" alt="${produto.nome}">
      <h3>${produto.nome}</h3>
      <p>${produto.categoria}</p>
      <strong>${produto.preco}</strong>
      <br><br>
      <button onclick="comprar('${produto.nome}')">
        Tenho interesse
      </button>
    </div>
  `;
});

function comprar(nome) {
  const telefone = "5541992087479";
  const mensagem = `Olá! Tenho interesse no produto ${nome}.`;
  window.open(
    `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`,
    "_blank"
  );
}

