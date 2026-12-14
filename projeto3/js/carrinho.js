function atualizaTotalDoProdutoNaLinha(id) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  let produto = carrinho.find((produto) => produto.id === id);
  document.getElementById(`total-produto-${id}`).textContent =
    "R$ " + (produto.preco * produto.quantidade).toFixed(2).replace(".", ",");
}
function quantidadeDoProdutoNoCarrinho(id) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  let produto = carrinho.find((produto) => produto.id === id);
  return produto.quantidade;
}
function atualizaQuantidadeDoProdutoNaLinha(id) {
  document.getElementById(`quantidade-produto-${id}`).textContent =
    quantidadeDoProdutoNoCarrinho(id);
}
function aumentaQuantidadeDoProdutoNoCarrinho(id) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  let produto = carrinho.find((produto) => produto.id === id);
  if (produto) {
    produto.quantidade += 1;
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizaTotalDoProdutoNaLinha(id);
    atualizaQuantidadeDoProdutoNaLinha(id);
    atualizarContadorDeProdutosNoCarrinho();
  }
}
function diminuiQuantidadeDoProdutoNoCarrinho(id) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  let produto = carrinho.find((produto) => produto.id === id);
  if (produto) {
    if (produto.quantidade > 1) {
      produto.quantidade -= 1;
      localStorage.setItem("carrinho", JSON.stringify(carrinho));
      atualizaTotalDoProdutoNaLinha(id);
      atualizaQuantidadeDoProdutoNaLinha(id);
      atualizarContadorDeProdutosNoCarrinho();
    }
  }
}
function removerProdutoDoCarrinho(id){
  let confirmacao = window.confirm('Deseja realmente excluir o produto do carrinho?');
  console.log(confirmacao);
}
document.addEventListener("DOMContentLoaded", () => {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  //console.log(carrinho);
  let html = "";
  carrinho.forEach((produto) => {
    //console.log(produto);
    html += `
                <tr>
              <td class="d-flex align-items-center column-gap-2">
                <img src="./img/${produto.imagem}" alt="" style="max-width: 75px; max-height: 75px;">
                <span>
                  ${produto.nome}
                </span>
              </td>
              <td class="text-center">
                <button class="btn btn-light" onclick="diminuiQuantidadeDoProdutoNoCarrinho(${produto.id})">
                  <i class="fa-solid fa-minus"></i>
                </button>
                <button class="btn btn-light" id="quantidade-produto-${produto.id}" >
                  ${produto.quantidade}
                </button>
                <button class="btn btn-light" onclick="aumentaQuantidadeDoProdutoNoCarrinho(${produto.id})">
                  <i class="fa-solid fa-plus"></i>
                </button>
              </td>
              <td class="text-center">
                R$ ${produto.preco.toFixed(2).replace(".", ",")}
              </td>
              <td class="text-center" id="total-produto-${produto.id}">
                R$ ${(produto.preco * produto.quantidade).toFixed(2).replace(".", ",")}
              </td>
              <td class="text-center">
                <button class="btn btn-warning" onclick="removerProdutoDoCarrinho(${produto.id})">
                  <i class="fa-solid fa-xmark"></i>
                </button>
              </td>
            </tr>
    `;
  });
  document.getElementById("corpo-carrinho").innerHTML = html;
});
