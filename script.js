const resultsdiv = document.getElementById("results");
var result = ""

async function fetchCharacters() {
    resultsdiv.innerHTML = "<p>Carregando....</p>";

    try {
        const response = await fetch("https://valorant-api.com/v1/agents");
        const data = await response.json();

        resultsdiv.innerHTML = "";
        result = data.data

        createCard(1)
    } catch (error) {
        console.error(error);
        resultsdiv.innerHTML = "<p>Erro ao carregar dados da API.</p>";
    }
}

function createCard(page){

    resultsdiv.innerHTML = "";

    for(let i = (page - 1) * 7 + 1; i <= page * 7; i++) {

    agent = result[i]

    if(agent.isPlayableCharacter === true){

    const role = agent.role ? agent.role.displayName.toLowerCase() : "sem-role";
    const roleClass = role.replace("í", "i").replace("é", "e").replace(" ", "-");

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <img src="${agent.displayIcon}" alt="${agent.displayName}" class="${roleClass}">
        <h3>${agent.displayName}</h3>
        <p><strong>Função:</strong> ${agent.role ? agent.role.displayName : 'N/A'}</p>
    `;

    resultsdiv.appendChild(card);
    }
 }
}

fetchCharacters();

function buscar(){
    var page = document.getElementById('pageInput').value
    createCard(page)
}