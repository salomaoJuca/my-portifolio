const formulario = document.querySelector('#meu-formulario');

function validarFormulario(event) {
    event.preventDefault(); 

    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;
    const msg = document.querySelector('#msg').value;

    if (nome === "" || email === "" || msg === "") {
        alert("Por favor, preencha todos os campos antes de enviar.");
    } else {
        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
        formulario.reset(); 
    }
}

formulario.addEventListener('submit', validarFormulario);

const btnTema = document.querySelector('#btn-tema');
const body = document.body;

function alternarTema() {
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        btnTema.innerText = "Claro";
    } else {
        btnTema.innerText = "Escuro";
    }
}

btnTema.addEventListener('click', alternarTema);

const meusProjetos = [
    {
        titulo: "Projeto 01 - E-commerce cafeteria",
        descricao: "Uma cafeteria",
        link: "https://github.com/salomaoJuca/CafeteriaOnline"
    },
    {
        titulo: "Projeto 02 - Portfólio naruto ",
        descricao: "Portifolio naruto feito html e css.",
        link: "https://salomaojuca.github.io/tste/"
    },
    {
        titulo: "Projeto 03 - meu portifolio",
        descricao: "Sistema .",
        link: "https://salomaojuca.github.io/meu-perfil/"
    }
];

function renderizarProjetos() {
    const container = document.querySelector('.projetos-container');
    let totalHTML = "";

    meusProjetos.forEach(projeto => {
        totalHTML += `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <a href="${projeto.link}" target="_blank">Ver no GitHub</a>
            </article>
        `;
    });
    container.innerHTML = totalHTML; 
}
renderizarProjetos();