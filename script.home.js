// script.home.js

// Logout redireciona para a tela de login
document.getElementById('logout').addEventListener('click', function() {
    window.location.href = 'index.html';
  });
  
  // Botão NOVO LIVRO
  document.getElementById('novoLivro').addEventListener('click', function() {
    alert('Abrir formulário para cadastrar novo livro!');
  });
  
  // Botão ESTOQUE
  document.getElementById('estoque').addEventListener('click', function() {
    alert('Mostrar estoque completo!');
  });
  
  // Funções de Editar e Excluir da tabela
  const editButtons = document.querySelectorAll('td.actions button[title="Editar"]');
  const deleteButtons = document.querySelectorAll('td.actions button[title="Excluir"]');
  
  editButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('tr');
      const livroTitulo = row.cells[1].textContent;
      alert(`Editar livro: ${livroTitulo}`);
    });
  });
  
  deleteButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('tr');
      const livroTitulo = row.cells[1].textContent;
      if (confirm(`Deseja realmente excluir o livro: ${livroTitulo}?`)) {
        row.remove();
      }
    });
  });
  