// script.js

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // impede envio real do form
  
    // Pega os valores dos campos
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
  
    // Checagem simples (apenas para teste)
    if (username === "admin" && password === "1234") {
      // Redireciona para o painel
      window.location.href = "painel.html";
    } else {
      const message = document.getElementById('message');
      message.textContent = "Usuário ou senha incorretos!";
      message.style.color = "red";
    }
  });
  