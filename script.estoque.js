document.getElementById("abrirListaBtn").addEventListener("click", async () => {
    const lista = document.getElementById("listaTitulos");
    lista.style.display = lista.style.display === "block" ? "none" : "block";
  
    if (lista.childElementCount === 0) {
      try {
        const response = await fetch("https://suaapi.com/livros"); // substitua pela URL real
        const data = await response.json();
  
        lista.innerHTML = "";
        data.forEach(item => {
          const li = document.createElement("li");
          li.textContent = item.titulo;
          li.addEventListener("click", () => {
            document.getElementById("titulo").value = item.titulo;
            lista.style.display = "none";
          });
          lista.appendChild(li);
        });
      } catch (error) {
        console.error("Erro ao carregar lista:", error);
      }
    }
  });
  
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".input-container")) {
      document.getElementById("listaTitulos").style.display = "none";
    }
  });
  