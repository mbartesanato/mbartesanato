
const produtos = [
  // BOLSAS
  {
    nome: "Bolsa Areia",
    preco: "R$ 50,00",
    categoria: "Bolsa artesanal",
    imagens: [
      "frente bolsa media bege chao.jpg",
      "atras bolsa bege media chao 2.jpg"
    ]
  },
  {
    nome: "Bolsa Canela",
    preco: "R$ 40,00",
    categoria: "Bolsa artesanal",
    imagens: [
      "frente bolsa bege media chao.jpg",
      "atras bolsa bege mediap chao.jpg"
    ]
  },
  {
    nome: "Bolsa Rubi",
    preco: "R$ 55,00",
    categoria: "Bolsa artesanal",
    imagens: [
      "frente bolsa cinza chao.jpg",
      "atras bolsa cinza grande chao.jpg"
    ]
  },
  {
    nome: "Bolsa Nuvem",
    preco: "R$ 40,00",
    categoria: "Bolsa artesanal",
    imagens: [
      "frente bolsa cinza pequena chao.jpg",
      "atras bolsa cinza pequena chao.jpg"
    ]
  },
  {
    nome: "Bolsa Vibranium",
    preco: "R$ 55,00",
    categoria: "Bolsa artesanal",
    imagens: [
      "frente bolsa preta grande chao.jpg",
      "atras bolsa grande preta chao.jpg"
    ]
  },
  {
    nome: "Bolsa Eclipse",
    preco: "R$ 50,00",
    categoria: "Bolsa artesanal",
    imagens: [
      "frente bolsa preta chao.jpg",
      "atras bolsa preta pequena chao.jpg"
    ]
  },
  {
    nome: "Bolsa Clutch",
    preco: "R$ 75,00",
    categoria: "Bolsa artesanal",
    imagens: [
      "frente bolsa clutch chao.jpg",
      "atras bolsa clutch chao 2.jpg"
    ]
  },
    {
    nome: "Bolsa Sol",
    preco: "R$ 100,00",
    categoria: "Bolsa artesanal",
    imagens: [
      "frente bolsa sol chao.jpg",
      "atras bolsa sol chao.jpg"
    ]
  },
{
    nome: "Bolsa Le",
    preco: "R$ 100,00",
    categoria: "Bolsa artesanal",
    imagens: [
        "frente bolsa le chao 2.jpg",
        "atras bolsa le chao 2.jpg"
    ]
},
  {
    nome: "Bolsinha Granada",
    preco: "R$ 25,00",
    categoria: "Bolsa artesanal",
    imagens: [
        "frente bolsa bomba chao 2.jpg",
        "areo bolsa bomba.jpg"
    ]
},
  {
    nome: "Bolsa Titanita",
    preco: "R$ 85,00",
    categoria: "Bolsa artesanal",
    imagens: [
        "frente bolsa titanita chao.jpg",
        "atras bolsa titanita chao.jpg"
    ]
},
  
  // COLARES
  {
    nome: "Colar Oceano",
    preco: "R$ 60,00",
    categoria: "Colar artesanal",
    imagens: [
      "corrente azul com pedra grande.jpg",
      "colar azul com pedra grande 2.jpg"
    ]
  },
  {
    nome: "Colar Safira",
    preco: "R$ 60,00",
    categoria: "Colar artesanal",
    imagens: [
      "corrente azul com pedra.jpg",
      "corrente azul com pedra furada.jpg"
    ]
  },
  {
    nome: "Kit Colar + Pulseira Nude",
    preco: "R$ 70,00",
    categoria: "Colar artesanal",
    imagens: [
      "corrente com pulceira de pano.jpg",
      "corrente bege com pulseira 2.jpg"
    ]
  },
  {
    nome: "Kit Colar + Pulseira Cristal",
    preco: "R$ 70,00",
    categoria: "Colar artesanal",
    imagens: [
      "corrente com pulseira de pedra.jpg",
      "corrente bege com pulseira pedra 2.jpg"
    ]
  },
  {
    nome: "Colar Essência",
    preco: "R$ 60,00",
    categoria: "Colar artesanal",
    imagens: [
      "corrente luzi.jpg",
      "corrente luzi 2.jpg"
    ]
  },
  {
    nome: "Colar Âmbar",
    preco: "R$ 60,00",
    categoria: "Colar artesanal",
    imagens: [
      "corrente marrom com pedra.jpg",
      "corrente marrom com pedra 2.jpg"
    ]
  },
  {
    nome: "Colar Trama",
    preco: "R$ 60,00",
    categoria: "Colar artesanal",
    imagens: [
      "corrente que a mae inventou.jpg",
      "corrente que mae inventou 2.jpg"
    ]
  }
];

const lista = document.getElementById("listaProdutos");

// Categorias e ordem de exibição
const categorias = [
  {
    nome: "Colares",
    tipo: "Colar artesanal"
  },
  {
    nome: "Bolsas",
    tipo: "Bolsa artesanal"
  }
];

// Cria os espaços das categorias
lista.innerHTML = "";

categorias.forEach((categoria) => {
  lista.innerHTML += `
    <section class="secao-categoria">
      <h2 class="titulo-categoria">${categoria.nome}</h2>
      <div class="grade-produtos" id="${categoria.tipo === "Colar artesanal" ? "lista-colares" : "lista-bolsas"}"></div>
    </section>
  `;
});

// Criação dos produtos dentro das categorias
produtos.forEach((produto, index) => {
  produto.fotoAtual = 0;

  const destino = document.getElementById(
    produto.categoria === "Colar artesanal"
      ? "lista-colares"
      : "lista-bolsas"
  );

  destino.innerHTML += `
    <div class="produto ${
      produto.categoria === "Colar artesanal"
        ? "produto-colar"
        : "produto-bolsa"
    }">

      <div class="carrossel">
        <img
          src="${produto.imagens[0]}"
          alt="${produto.nome}"
          id="foto-produto-${index}"
          class="foto-produto ${
            produto.categoria === "Colar artesanal"
              ? "primeira-foto-colar"
              : ""
          }"
        >

        ${
          produto.imagens.length > 1
            ? `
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
            `
            : ""
        }
      </div>

      <h3>${produto.nome}</h3>

      <strong>${produto.preco}</strong>

      <button class="botao" onclick="comprar(${index})">
        Tenho interesse
      </button>

    </div>
  `;
});

// Troca de foto pelas setinhas
function mudarFoto(index, direcao) {
  const produto = produtos[index];

  if (produto.imagens.length <= 1) return;

  produto.fotoAtual =
    (produto.fotoAtual + direcao + produto.imagens.length)
    % produto.imagens.length;

  atualizarFoto(index);
}

// Atualiza imagem e contador
function atualizarFoto(index) {
  const produto = produtos[index];

  const imagem = document.getElementById(
    `foto-produto-${index}`
  );

  imagem.src = produto.imagens[produto.fotoAtual];

  imagem.classList.toggle(
    "primeira-foto-colar",
    produto.categoria === "Colar artesanal" &&
    produto.fotoAtual === 0
  );

  const contador = document.getElementById(
    `contador-${index}`
  );

  if (contador) {
    contador.textContent =
      `${produto.fotoAtual + 1}/${produto.imagens.length}`;
  }
}

// Arrastar fotos para os lados e abrir zoom
document.querySelectorAll(".carrossel img").forEach((imagem) => {
  const index = Number(
    imagem.id.replace("foto-produto-", "")
  );

  let inicioX = 0;
  let arrastou = false;

  imagem.addEventListener("pointerdown", (evento) => {
    inicioX = evento.clientX;
    arrastou = false;
  });

  imagem.addEventListener("pointerup", (evento) => {
    const diferenca = evento.clientX - inicioX;

    if (Math.abs(diferenca) > 40) {
      arrastou = true;
      mudarFoto(index, diferenca < 0 ? 1 : -1);
    }
  });

  imagem.addEventListener("click", () => {
    if (arrastou) {
      arrastou = false;
      return;
    }

    abrirZoom(imagem.src);
  });
});

// Abre foto ampliada
function abrirZoom(caminhoImagem) {
  const zoom = document.getElementById("zoom");
  const imagemZoom = document.getElementById("imagemZoom");

  imagemZoom.src = caminhoImagem;
  zoom.classList.add("ativo");
}

// Fecha zoom
function fecharZoom() {
  document.getElementById("zoom").classList.remove("ativo");
}

// Fecha zoom com ESC
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    fecharZoom();
  }
});

// Botão de contato pelo WhatsApp
function comprar(index) {
  const telefone = "5541992087479";
  const produto = produtos[index];

  const mensagem =
    `Olá! Tenho interesse no produto ${produto.nome}. Gostaria de mais informações.`;

  window.open(
    `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`,
    "_blank"
  );
}

