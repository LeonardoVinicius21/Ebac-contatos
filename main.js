document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Evita recarregar a página

    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();

    if (nome && telefone) {
        const tabela = document.getElementById("tabelaContatos").querySelector("tbody");
        const novaLinha = tabela.insertRow();

        const celulaNome = novaLinha.insertCell(0);
        const celulaTelefone = novaLinha.insertCell(1);

        celulaNome.textContent = nome;
        celulaTelefone.textContent = telefone;

        // Limpar campos
        document.getElementById("nome").value = "";
        document.getElementById("telefone").value = "";
    }
});