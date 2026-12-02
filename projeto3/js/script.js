function contadorDeProdutosnoCarrinho() {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let contador = 0;
  carrinho.forEach((produto) => (contador += produto.quantidade));
  return contador;
}
function atualizarContadorDeProdutosNoCarrinho() {
  let carrinhoQuantidade = contadorDeProdutosnoCarrinho();
  let contador = document.getElementById("carrinho-quantidade");
  let contadorMobile = document.getElementById("carrinho-quantidade-m");
  if (contador) {
    contador.textContent = carrinhoQuantidade;
  }
  if (contadorMobile) {
    contadorMobile.textContent = carrinhoQuantidade;
  }
}
document.getElementById("hamburguer").addEventListener("click", function () {
  document.getElementById("menu").classList.toggle("d-block");
});
document.addEventListener("DOMContentLoaded", function () {
  atualizarContadorDeProdutosNoCarrinho();
});
