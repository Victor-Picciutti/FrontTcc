
document.addEventListener("DOMContentLoaded", function() {
  const btnLogin = document.getElementById("btnLogin");
  const btnCadastro = document.getElementById("btnCadastro");

  if (btnLogin) {
    btnLogin.addEventListener("click", function() {
      window.location.href = "login.html";
    });
  }

  if (btnCadastro) {
    btnCadastro.addEventListener("click", function() {
      window.location.href = "login.html";
    });
  }
});
