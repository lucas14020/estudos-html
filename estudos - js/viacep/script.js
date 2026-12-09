const botao = document.getElementById("buscar");
botao.addEventListener("click", async () => {
  const cep = document.getElementById("cep").value;

  const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const dados = await resposta.json();
  document.getElementById("resultado").textContent =
    `Logradouro: ${dados.logradouro}, Bairro: ${dados.bairro}, Cidade: ${dados.localidade}, UF: ${dados.uf}`;
});
