// shop.js — carrega produtos para a vitrine (index.html)
async function loadProducts() {
  const container = document.getElementById("products");
  container.innerHTML = "Carregando...";

  try {
    const res = await fetch("/api/potions");
    const data = await res.json();

   
    console.log("Produtos carregados:", data);

    container.innerHTML = "";
    data.forEach((p) => {
      const card = document.createElement("article");
      card.className = "product";
      card.innerHTML = `
        <img src="${p.imageUrl}" alt="${p.name}" />
        <div class="product-body">
          <h3>${p.name}</h3>
          <p class="desc">${p.description}</p>
          <div class="price-row">
            <span class="price">${p.price.toFixed(2)} moedas</span>
            <!-- Botão 'Comprar' só decorativo, conforme enunciado -->
            <button class="buy-btn" disabled>Comprar</button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  } catch (e) {
    container.innerHTML = "Erro ao carregar produtos.";
  }
}
loadProducts();
