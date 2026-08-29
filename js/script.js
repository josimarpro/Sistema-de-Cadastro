// ========================================
// ELEMENTOS DO HTML
// ========================================

const formulario = document.getElementById("formCadastro");

const listaPessoas = document.getElementById("listaPessoas");

const campoBusca = document.getElementById("buscar");


// ========================================
// CADASTRAR CLIENTE NO SUPABASE
// ========================================

async function cadastrarPessoa(pessoa) {

    const { data, error } = await supabaseClient
        .from("clientes")
        .insert([pessoa])
        .select();


    if (error) {

        console.error(
            "Erro ao cadastrar:",
            error
        );

        alert(
            "Erro ao cadastrar pessoa:\n" +
            error.message
        );

        return false;
    }


    console.log(
        "Cliente cadastrado:",
        data
    );


    alert(
        "Cliente cadastrado com sucesso!"
    );


    return true;
}


// ========================================
// FORMULÁRIO DE CADASTRO
// ========================================

formulario.addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();


        const pessoa = {

            nome:
                document.getElementById("nome").value,

            cpf:
                document.getElementById("cpf").value,

            nascimento:
                document.getElementById("nascimento").value
                || null,

            telefone:
                document.getElementById("telefone").value,

            email:
                document.getElementById("email").value,

            endereco:
                document.getElementById("endereco").value,

            numero:
                document.getElementById("numero").value,

            bairro:
                document.getElementById("bairro").value,

            cidade:
                document.getElementById("cidade").value,

            valor:
                document.getElementById("valor").value
                || null,

            data_pagamento:
                document.getElementById("dataPagamento").value
                || null,

            forma_pagamento:
                document.getElementById("formaPagamento").value,

            parcelamento:
                document.getElementById("parcelamento").value
                || null,

            observacoes:
                document.getElementById("observacoes").value

        };


        // Envia para o Supabase

        const sucesso =
            await cadastrarPessoa(pessoa);


        // Se deu certo

        if (sucesso) {

            formulario.reset();

            await carregarPessoas();

        }

    }
);


// ========================================
// CARREGAR CLIENTES
// ========================================

async function carregarPessoas() {

    const { data, error } =
        await supabaseClient
            .from("clientes")
            .select("*")
            .order(
                "criado_em",
                {
                    ascending: false
                }
            );


    if (error) {

        console.error(
            "Erro ao carregar clientes:",
            error
        );

        alert(
            "Não foi possível carregar os clientes."
        );

        return;
    }


    listaPessoas.innerHTML = "";


    if (!data || data.length === 0) {

        listaPessoas.innerHTML = `

            <tr>

                <td colspan="5">

                    Nenhuma pessoa cadastrada.

                </td>

            </tr>

        `;

        return;
    }


    data.forEach(function(pessoa) {

        const linha =
            document.createElement("tr");


        linha.innerHTML = `

            <td>
                ${pessoa.nome || ""}
            </td>

            <td>
                ${pessoa.telefone || ""}
            </td>

            <td>
                ${pessoa.email || ""}
            </td>

            <td>
                ${pessoa.cidade || ""}
            </td>

            <td>

                <button
                    onclick="verPessoa(${pessoa.id})"
                >
                    👁️
                </button>

                <button
                    onclick="excluirPessoa(${pessoa.id})"
                >
                    🗑️
                </button>

            </td>

        `;


        listaPessoas.appendChild(linha);

    });

}


// ========================================
// VER CLIENTE
// ========================================

async function verPessoa(id) {

    const { data, error } =
        await supabaseClient
            .from("clientes")
            .select("*")
            .eq("id", id)
            .single();


    if (error) {

        alert(
            "Erro ao buscar cliente."
        );

        console.error(error);

        return;
    }


    alert(

        "DADOS DO CLIENTE\n\n" +

        "Nome: " +
        (data.nome || "") +
        "\n" +

        "CPF: " +
        (data.cpf || "") +
        "\n" +

        "Nascimento: " +
        (data.nascimento || "") +
        "\n" +

        "Telefone: " +
        (data.telefone || "") +
        "\n" +

        "E-mail: " +
        (data.email || "") +
        "\n\n" +

        "ENDEREÇO\n" +

        (data.endereco || "") +
        ", " +
        (data.numero || "") +
        "\n" +

        "Bairro: " +
        (data.bairro || "") +
        "\n" +

        "Cidade: " +
        (data.cidade || "") +
        "\n\n" +

        "PAGAMENTO\n" +

        "Valor: R$ " +
        (data.valor || "") +
        "\n" +

        "Data: " +
        (data.data_pagamento || "") +
        "\n" +

        "Forma: " +
        (data.forma_pagamento || "") +
        "\n" +

        "Parcelamento: " +
        (data.parcelamento || "") +
        "x\n\n" +

        "Observações: " +
        (data.observacoes || "")

    );

}


// ========================================
// EXCLUIR CLIENTE
// ========================================

async function excluirPessoa(id) {

    const confirmar =
        confirm(
            "Deseja realmente excluir este cliente?"
        );


    if (!confirmar) {

        return;

    }


    const { error } =
        await supabaseClient
            .from("clientes")
            .delete()
            .eq("id", id);


    if (error) {

        console.error(
            "Erro ao excluir:",
            error
        );

        alert(
            "Não foi possível excluir o cliente."
        );

        return;

    }


    alert(
        "Cliente excluído com sucesso!"
    );


    carregarPessoas();

}


// ========================================
// PESQUISA
// ========================================

campoBusca.addEventListener(
    "input",
    async function() {

        const texto =
            campoBusca.value
                .toLowerCase()
                .trim();


        if (texto === "") {

            carregarPessoas();

            return;

        }


        const { data, error } =
            await supabaseClient
                .from("clientes")
                .select("*")
                .ilike(
                    "nome",
                    `%${texto}%`
                )
                .order(
                    "criado_em",
                    {
                        ascending: false
                    }
                );


        if (error) {

            console.error(error);

            return;

        }


        listaPessoas.innerHTML = "";


        data.forEach(function(pessoa) {

            const linha =
                document.createElement("tr");


            linha.innerHTML = `

                <td>
                    ${pessoa.nome || ""}
                </td>

                <td>
                    ${pessoa.telefone || ""}
                </td>

                <td>
                    ${pessoa.email || ""}
                </td>

                <td>
                    ${pessoa.cidade || ""}
                </td>

                <td>

                    <button
                        onclick="verPessoa(${pessoa.id})"
                    >
                        👁️
                    </button>

                    <button
                        onclick="excluirPessoa(${pessoa.id})"
                    >
                        🗑️
                    </button>

                </td>

            `;


            listaPessoas.appendChild(linha);

        });

    }
);


// ========================================
// INICIAR SISTEMA
// ========================================

carregarPessoas();