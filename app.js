// inicio do código
let amigos = []

// função para adicionar amigos
function adicionarAmigo() {
    let input = document.getElementById("amigo");
    let nome = input.value.trim();
    if(nome == ''){
        alert('Por favor, Insira Um Nome');
        return; 
    }
    amigos.push(nome);
    mostrarLista();
    input.value = "";
}
// Função que mostra todos os amigos na tela
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        let item = document.createElement("li");
        item.textContent = amigos[i];
        lista.appendChild(item);
    }
}
// Função que sorteia um amigo
function sortearAmigo() {
    if (amigos.length == 0) {
        alert("Adicione um Amigo Para Sortear ");
        return;
    }

    let numeroSorteado = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[numeroSorteado];
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "<li> O amigo sorteado foi: <strong>" + amigoSorteado + "</strong></li>";

    limparLista();
}
// Função para limpar a lista de amigos
function limparLista() {
    amigos = [];
    document.getElementById("listaAmigos").innerHTML = "";
}

