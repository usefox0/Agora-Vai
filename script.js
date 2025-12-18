// Loader
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  loader.style.opacity = "0";
  setTimeout(() => loader.style.display = "none", 400);
});

// ====== ARRAY DE PRODUTOS ======
const produtos = [
  { nome: "Blusa Bombeiro Civil", tipo: "camisa", cor: "preto", img: "img/bombeiro.png" },
  { nome: "Blusa Primo Vini", tipo: "camisa", cor: "preto", img: "img/primo.png" },
  { nome: "Cuidador de Idosos", tipo: "camisa", cor: "preto", img: "img/cuidador.png" }
];

// ====== CARREGAR CATÁLOGO ======
function carregarCatalogo() {
  const lista = document.getElementById("produtosLista");
  lista.innerHTML = "";
  produtos.forEach((p, i) => {
    lista.innerHTML += `
      <div class="produto">
        <img src="${p.img}" alt="${p.nome}">
        <h3>${p.nome}</h3>
        <button class="btn-produto" onclick="abrirPersonalizador(${i})">Personalizar</button>
      </div>
    `;
  });
}
carregarCatalogo();

// ====== ABRIR PERSONALIZADOR ======
function abrirPersonalizador(i) {
  const p = produtos[i];
  document.getElementById("mockupBase").src = p.img;
  document.getElementById("preview").src = "";
  document.getElementById("personalizador").classList.remove("escondido");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ====== PERSONALIZADOR ======
const preview = document.getElementById("preview");
const upload = document.getElementById("uploadDesign");
const scale = document.getElementById("scaleControl");
const rotate = document.getElementById("rotateControl");

// Upload de design
upload.addEventListener("change", e => {
  const file = e.target.files[0];
  if (file) {
    preview.src = URL.createObjectURL(file);
    preview.style.left = "50%";
    preview.style.top = "50%";
    scale.value = 100;
    rotate.value = 0;
    updateTransform();
  }
});

// Drag & Drop
let dragging = false, offsetX = 0, offsetY = 0;
preview.addEventListener("mousedown", e => {
  dragging = true;
  offsetX = e.clientX - preview.offsetLeft;
  offsetY = e.clientY - preview.offsetTop;
});
document.addEventListener("mouseup", () => dragging = false);
document.addEventListener("mousemove", e => {
  if (!dragging) return;
  preview.style.left = e.clientX - offsetX + "px";
  preview.style.top = e.clientY - offsetY + "px";
});

// Scale & Rotate
function updateTransform() {
  preview.style.transform = `translate(-50%, -50%) scale(${scale.value / 100}) rotate(${rotate.value}deg)`;
}
scale.addEventListener("input", updateTransform);
rotate.addEventListener("input", updateTransform);

// ====== FINALIZAR PEDIDO WHATSAPP ======
function finalizarPedido() {
  const cor = document.getElementById("corProduto").value;
  const tam = document.getElementById("tamanhoProduto").value;
  const link = `https://wa.me/5521991441264?text=Pedido%20Fox%20Personalizados:%0AProduto:${document.getElementById("mockupBase").alt}%0ACor:${cor}%0ATamanho:${tam}%0ADesign enviado pelo site.`;
  window.open(link, "_blank");
}

// ====== REGISTRAR SERVICE WORKER PWA ======
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("Service Worker registrado."))
    .catch(err => console.log("Service Worker falhou:", err));
}
