// ========================================
// SISTEMA DE CADASTRO
// ========================================

// Formulário
const formulario = document.getElementById("formCadastro");

// Tabela
const listaPessoas = document.getElementById("listaPessoas");

// Campo de pesquisa
const campoBusca = document.getElementById("buscar");


// ========================================
// CARREGAR CADASTROS SALVOS
// ========================================

let pessoas = JSON.parse(
    localStorage.getItem("pessoas")
) || [];


// Mostrar os cadastros assim que abrir a página
mostrarPessoas();


// ========================================
// SALVAR NO LOCALSTORAGE
// ========================================

function salvarPessoas() {

    localStorage.setItem(
        "pessoas",
        JSON.stringify(pessoas)
    );

}


// ========================================
// CADASTRAR
// ========================================

formulario.addEventListener("submit", function(event) {

    event.preventDefault();


    const pessoa = {

        nome: document.getElementById("nome").value,

        cpf: document.getElementById("cpf").value,

        nascimento: document.getElementById("nascimento").value,

        telefone: document.getElementById("telefone").value,

        email: document.getElementById("email").value,

        endereco: document.getElementById("endereco").value,

        numero: document.getElementById("numero").value,

        bairro: document.getElementById("bairro").value,

        cidade: document.getElementById("cidade").value,

        valor: document.getElementById("valor").value,

dataPagamento: document.getElementById("dataPagamento").value,

formaPagamento: document.getElementById("formaPagamento").value,
parcelamento:
    document.getElementById("parcelamento").value,

        observacoes: document.getElementById("observacoes").value
        

    };


    // Adiciona a pessoa
    pessoas.push(pessoa);


    // SALVA NO NAVEGADOR
    salvarPessoas();


    // Atualiza a tabela
    mostrarPessoas();


    // Limpa o formulário
    formulario.reset();


    alert("Cadastro realizado com sucesso!");

});


// ========================================
// MOSTRAR PESSOAS
// ========================================

function mostrarPessoas(lista = pessoas) {

    listaPessoas.innerHTML = "";


    if (lista.length === 0) {

        listaPessoas.innerHTML = `

            <tr>

                <td colspan="5">
                    Nenhuma pessoa cadastrada.
                </td>

            </tr>

        `;

        return;
    }


    lista.forEach(function(pessoa) {

        const index = pessoas.indexOf(pessoa);

        const linha = document.createElement("tr");


        linha.innerHTML = `

            <td>${pessoa.nome}</td>

            <td>${pessoa.telefone}</td>

            <td>${pessoa.email}</td>

            <td>${pessoa.cidade}</td>

            <td>

                <button
                    onclick="verPessoa(${index})"
                >
                    👁️
                </button>

                <button
                    onclick="editarPessoa(${index})"
                >
                    ✏️
                </button>

                <button
                    onclick="excluirPessoa(${index})"
                >
                    🗑️
                </button>

            </td>

        `;


        listaPessoas.appendChild(linha);

    });

}


// ========================================
// PESQUISAR
// ========================================

campoBusca.addEventListener("input", function() {

    const texto = campoBusca.value
        .toLowerCase()
        .trim();


    const resultado = pessoas.filter(function(pessoa) {

        return pessoa.nome
            .toLowerCase()
            .includes(texto);

    });


    mostrarPessoas(resultado);

});


// ========================================
// VER PESSOA
// ========================================

function verPessoa(index) {

    const pessoa = pessoas[index];


    alert(

        "DADOS DO CADASTRO\n\n" +

        "Nome: " + pessoa.nome + "\n" +

        "CPF: " + pessoa.cpf + "\n" +

        "Nascimento: " + pessoa.nascimento + "\n" +

        "Telefone: " + pessoa.telefone + "\n" +

        "E-mail: " + pessoa.email + "\n\n" +

        "ENDEREÇO\n" +

        pessoa.endereco + ", " +
        pessoa.numero + "\n" +

        "Bairro: " +
        pessoa.bairro + "\n" +

        "Cidade: " +
        pessoa.cidade + "\n\n" +

        "Observações: " +
        pessoa.observacoes

    );

}


// ========================================
// EXCLUIR
// ========================================

function excluirPessoa(index) {

    const confirmar = confirm(
        "Deseja realmente excluir este cadastro?"
    );


    if (!confirmar) {
        return;
    }


    pessoas.splice(index, 1);


    // SALVA A ALTERAÇÃO
    salvarPessoas();


    mostrarPessoas();


    alert("Cadastro excluído com sucesso!");

}


// ========================================
// EDITAR
// ========================================

function editarPessoa(index) {

    const pessoa = pessoas[index];


    document.getElementById("nome").value =
        pessoa.nome;

    document.getElementById("cpf").value =
        pessoa.cpf;

    document.getElementById("nascimento").value =
        pessoa.nascimento;

    document.getElementById("telefone").value =
        pessoa.telefone;

    document.getElementById("email").value =
        pessoa.email;

    document.getElementById("endereco").value =
        pessoa.endereco;

    document.getElementById("numero").value =
        pessoa.numero;

    document.getElementById("bairro").value =
        pessoa.bairro;

    document.getElementById("cidade").value =
        pessoa.cidade;

    document.getElementById("observacoes").value =
        pessoa.observacoes;


    // Remove o registro antigo
    pessoas.splice(index, 1);


    // Salva a alteração
    salvarPessoas();


    mostrarPessoas();


    // Vai para o formulário
    document
        .getElementById("cadastro")
        .scrollIntoView({
            behavior: "smooth"
        });

}