
const gradeProdutos = document.getElementById("store-grid");
const filtrosProdutos = document.getElementById("store-filters");

if (gradeProdutos && filtrosProdutos && typeof produtos !== "undefined") {

    let categoriaAtiva = "Todos";

    // FORMATAÇÃO DO PREÇO
    function formatarPreco(preco) {
        return Number(preco).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // CRIAR FILTROS AUTOMATICAMENTE
    function carregarFiltros() {

        const categorias = [
            "Todos",
            ...new Set(produtos.map(produto => produto.categoria))
        ];

        filtrosProdutos.innerHTML = categorias.map(categoria => `
            <button
                class="store-filter ${categoria === categoriaAtiva ? "active" : ""}"
                data-categoria="${categoria}">
                ${categoria}
            </button>
        `).join("");

        filtrosProdutos.querySelectorAll(".store-filter").forEach(botao => {
            botao.addEventListener("click", () => {

                categoriaAtiva = botao.dataset.categoria;

                carregarFiltros();
                carregarProdutos();

            });
        });
    }

    // CARREGAR PRODUTOS
    function carregarProdutos() {

        const produtosFiltrados = categoriaAtiva === "Todos"
            ? produtos
            : produtos.filter(produto =>
                produto.categoria === categoriaAtiva
            );

        if (produtosFiltrados.length === 0) {
            gradeProdutos.innerHTML = `
                <p class="store-empty">
                    Nenhum produto encontrado nesta categoria.
                </p>
            `;
            return;
        }

        gradeProdutos.innerHTML = produtosFiltrados.map(produto => {

            const precoHTML = produto.preco !== null
                ? `
                    <div class="store-price">
                        <small>Por apenas</small>
                        <strong>${formatarPreco(produto.preco)}</strong>
                    </div>
                `
                : `
                    <div class="store-price">
                        <small>Valor</small>
                        <strong>A consultar</strong>
                    </div>
                `;

            const botaoHTML = produto.checkout
                ? `
                    <a
                        href="${produto.checkout}"
                        class="store-buy-button"
                        target="_blank"
                        rel="noopener noreferrer">
                        Comprar
                    </a>
                `
                : `
                    <span class="store-coming-soon">
                        Em breve
                    </span>
                `;

            return `
                <article class="store-product">

                    <div class="store-product-image">

                        <img
                            src="${produto.imagem}"
                            alt="${produto.nome}"
                            loading="lazy"
                            onerror="this.style.display='none'">

                        <span class="store-product-tag">
                            ${produto.tipo}
                        </span>

                    </div>

                    <div class="store-product-info">

                        <span class="store-category">
                            ${produto.categoria}
                        </span>

                        <h3>${produto.nome}</h3>

                        <p>${produto.descricao}</p>

                        <div class="store-product-bottom">

                            ${precoHTML}

                            ${botaoHTML}

                        </div>

                    </div>

                </article>
            `;

        }).join("");
    }

    // INICIALIZAÇÃO
    carregarFiltros();
    carregarProdutos();

}
