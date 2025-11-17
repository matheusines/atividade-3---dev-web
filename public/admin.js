async function refreshList() {
  const box = document.getElementById("adminList");
  box.innerHTML = "Carregando...";
  const res = await fetch("/api/potions");
  const data = await res.json();
  box.innerHTML = "";
  data.forEach((p) => {
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `
      <img src="${p.imageUrl}" alt="${p.name}" />
      <div class="row-info">
        <strong>#${p.id} – ${p.name}</strong>
        <span>${p.price.toFixed(2)} moedas</span>
      </div>
      <button data-id="${p.id}" class="danger">Remover</button>
    `;
    box.appendChild(row);
  });

  box.querySelectorAll("button.danger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      const ok = confirm(`Remover poção #${id}?`);
      if (!ok) return;
      const del = await fetch(`/api/potions/${id}`, { method: "DELETE" });
      if (del.status === 204) refreshList();
      else alert("Erro ao remover.");
    });
  });
}

document.getElementById("createForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const payload = {
    name: form.name.value.trim(),
    description: form.description.value.trim(),
    imageUrl: form.imageUrl.value.trim(),
    price: Number(form.price.value),
  };
  const msg = document.getElementById("msg");
  msg.textContent = "Salvando...";
  const res = await fetch("/api/potions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (res.ok) {
    msg.textContent = "Poção cadastrada!";
    form.reset();
    refreshList();
  } else {
    msg.textContent = "Erro ao cadastrar.";
  }
});

refreshList();
