
const materiaisDownloads = [

    {
        id: 1,
        nome: "Arca de Noé",
        categoria: "Materiais bíblicos",
        tipo: "Coleção",
        descricao: "Coleção de materiais digitais sobre a história da Arca de Noé.",
        imagem: "assets/downloads/digitais/arca-de-noe.png",
        arquivo: "https://drive.google.com/drive/folders/1tH1acFH0ks4nrw7QPaY08ZQ6RxoVKsMs?usp=sharing",
        tipoLink: "pasta"
    },

    {
        id: 2,
        nome: "O Batismo de Jesus",
        categoria: "Histórias bíblicas",
        tipo: "PDF",
        descricao: "História bíblica ilustrada sobre o batismo de Jesus.",
        imagem: "assets/downloads/digitais/batismo-jesus.png",
        arquivo: "https://drive.google.com/file/d/15NUF588BQj8sqfNrso056pR9IhCwTgzp/view?usp=sharing",
        tipoLink: "arquivo"
    },

    {
        id: 3,
        nome: "Destravando a Contação de História",
        categoria: "E-books e materiais",
        tipo: "PDF",
        descricao: "E-book sobre contação de histórias.",
        imagem: "assets/downloads/digitais/destravando-historia.png",
        arquivo: "https://drive.google.com/file/d/1nSixgCJCH7xy8SBYzPDmJCKjPdHyYIf3/view?usp=sharing",
        tipoLink: "arquivo"
    },

    {
        id: 4,
        nome: "Dicas de Manipulação de Fantoche",
        categoria: "Teatro e fantoches",
        tipo: "PDF",
        descricao: "Material com dicas para manipulação de fantoches.",
        imagem: "assets/downloads/digitais/dicas-fantoches.png",
        arquivo: "https://drive.google.com/file/d/1zx1pewZisncok3mkyJWfDh3MsPNmt-eB/view?usp=sharing",
        tipoLink: "arquivo"
    },

    {
        id: 5,
        nome: "Figurinhas",
        categoria: "Figurinhas e PNGs",
        tipo: "Coleção",
        descricao: "Coleção de figurinhas digitais para utilizar em diferentes projetos.",
        imagem: "assets/downloads/digitais/figurinhas.png",
        arquivo: "https://drive.google.com/drive/folders/13ivi4BvU2ecuCRWTAUO1y2kgGjPBdUvj?usp=sharing",
        tipoLink: "pasta"
    },

    {
        id: 6,
        nome: "Jesus Sumiu",
        categoria: "Histórias bíblicas",
        tipo: "PDF",
        descricao: "História ilustrada para leitura.",
        imagem: "assets/downloads/digitais/jesus-sumiu.png",
        arquivo: "https://drive.google.com/file/d/1UbNWHCdiaV8zmHfNpHmwzyerlFJzjc-6/view?usp=sharing",
        tipoLink: "arquivo"
    },

    {
        id: 7,
        nome: "Kit Digital – ID Cristã",
        categoria: "Kits digitais",
        tipo: "Coleção",
        descricao: "Kit digital com materiais de identidade cristã.",
        imagem: "assets/downloads/digitais/kit-id-crista.png",
        arquivo: "https://drive.google.com/drive/folders/1dQDHDekhR5vpgsV2EXw5COOUanRwfJIY?usp=sharing",
        tipoLink: "pasta"
    },

    {
        id: 8,
        nome: "Kit Digital – Ovelha Brinde",
        categoria: "Kits digitais",
        tipo: "Coleção",
        descricao: "Coleção de materiais digitais com temática de ovelha.",
        imagem: "assets/downloads/digitais/kit-ovelha-brinde.png",
        arquivo: "https://drive.google.com/drive/folders/1G0H-9MzDI-2WlCYjAFEc6pbB-M4tRLRJ?usp=sharing",
        tipoLink: "pasta"
    },

    {
        id: 9,
        nome: "Pack Novembro Azul",
        categoria: "Kits digitais",
        tipo: "Coleção",
        descricao: "Coleção de materiais digitais para o Novembro Azul.",
        imagem: "assets/downloads/digitais/pack-novembro-azul.png",
        arquivo: "https://drive.google.com/drive/folders/1fM6yXOY8J4HJIRMz7vzwsZEAVU_MSVvu?usp=sharing",
        tipoLink: "pasta"
    },

    {
        id: 10,
        nome: "Pães e Peixes",
        categoria: "Histórias bíblicas",
        tipo: "Coleção",
        descricao: "Materiais digitais com temática bíblica sobre pães e peixes.",
        imagem: "assets/downloads/digitais/paes-e-peixes.png",
        arquivo: "https://drive.google.com/drive/folders/1aCwM7p_6yaryqvjL0oie45n1FFOOPcSw?usp=sharing",
        tipoLink: "pasta"
    },

    {
        id: 11,
        nome: "PNGs Gratuitos",
        categoria: "Figurinhas e PNGs",
        tipo: "Coleção",
        descricao: "Coleção de imagens PNG gratuitas.",
        imagem: "assets/downloads/digitais/pngs-gratuitos.png",
        arquivo: "https://drive.google.com/drive/folders/1GDFFsdgmu6_B6e5g163fVJx4BxpsJ5HN?usp=sharing",
        tipoLink: "pasta"
    },

    {
        id: 12,
        nome: "O Servo Fujão – História",
        categoria: "Histórias bíblicas",
        tipo: "PDF",
        descricao: "História bíblica ilustrada do Servo Fujão, em PDF.",
        imagem: "assets/downloads/digitais/servo-fujao-historia.png",
        arquivo: "https://drive.google.com/file/d/1idlx2DsQFemMplqD993hR_GkZkyLvwkS/view?usp=sharing",
        tipoLink: "arquivo"
    }

];


// ELEMENTOS DA PÁGINA
const downloadsGrid = document.getElementById("downloads-grid");
const downloadsFilters = document.getElementById("downloads-filters");

if (downloadsGrid && downloadsFilters) {

    let categoriaDownload = "Todos";

    // FILTROS
    function carregarFiltrosDownloads() {

        const categorias = [
            "Todos",
            ...new Set(
                materiaisDownloads.map(material => material.categoria)
            )
        ];

        downloadsFilters.innerHTML = categorias.map(categoria => `
            <button
                class="downloads-filter ${
                    categoria === categoriaDownload ? "active" : ""
                }"
                data-categoria="${categoria}">
                ${categoria}
            </button>
        `).join("");

        downloadsFilters.querySelectorAll("button").forEach(botao => {

            botao.addEventListener("click", () => {

                categoriaDownload = botao.dataset.categoria;

                carregarFiltrosDownloads();
                carregarMateriaisDownloads();

            });

        });

    }


    // MATERIAIS
    function carregarMateriaisDownloads() {

        const materiaisFiltrados = categoriaDownload === "Todos"
            ? materiaisDownloads
            : materiaisDownloads.filter(material =>
                material.categoria === categoriaDownload
            );

        downloadsGrid.innerHTML = materiaisFiltrados.map(material => {

            const textoBotao = material.tipoLink === "pasta"
                ? "Acessar coleção"
                : "Abrir material";

            return `

                <article class="downloads-card">

                    <div class="downloads-card-image">

                        <img
                            src="${material.imagem}"
                            alt="${material.nome}"
                            loading="lazy">

                        <span class="downloads-card-tag">
                            ${material.tipo}
                        </span>

                    </div>

                    <div class="downloads-card-info">

                        <h3>${material.nome}</h3>

                        <p>${material.descricao}</p>

                        <a
                            href="${material.arquivo}"
                            class="downloads-card-button"
                            target="_blank"
                            rel="noopener noreferrer">
                            ${textoBotao}
                        </a>

                    </div>

                </article>

            `;

        }).join("");

    }


    // INICIALIZAÇÃO
    carregarFiltrosDownloads();
    carregarMateriaisDownloads();

}
