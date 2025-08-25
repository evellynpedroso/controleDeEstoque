const usuarioCorreto = "admin";
const senhaCorreta = "1234";

const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // impede o envio padrão do formulário

  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;

  if(usuario === usuarioCorreto && senha === senhaCorreta) {
    // Redireciona para a página de estoque
    window.location.href = "estoque.html";
  } else {
    alert("Usuário ou senha incorretos!");
  }
});