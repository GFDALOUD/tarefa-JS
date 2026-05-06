function verificar() {

    let idade = document.getElementById("caixaidade").value;
    if (idade >= 18){
        alert("voce é de maior");
    }
    else if (idade > 7)
    {
        alert("voce é de menor, pode beber n");
    }    
    
}


function caixinha1() {
    let nome = document.getElementById("caixanome").value;
    if (nome == "murilo"){
        alert("voce acertou");
    }
    else if (nome != "murilo")
    {
        alert("voce errou");
    }


}


function caixinha2() {
    let resposta = document.getElementById("caixarespostacorreta").value;
    if (resposta == "ok"){
        alert("voce adivinhou");
    }
    else if (resposta != "ok")
    {
        alert("voce errou");
    }
}


function caixinha3() {
    let valor = document.getElementById("caixavalorcorreto").value;
    if (valor == 5){
        alert("o valor era 5 mesmo");
    }
    else if (valor != 5)
    {
        alert("esse não é o valor certo")
    }
}


function caixinha4() {
    let admin = document.getElementById("caixaadmin").value;
    if (admin == "admin"){
        document.getElementById("mudar").textContent = "correto";
    }
    else if (admin != "admin")
    {
        document.getElementById("mudar").textContent = "errado";
    }
}

function caixinha5() {
    let teste = document.getElementById("caixateste");
    if (teste == "teste"){
        document.getElementById("mudar2").textContent = "errou"
    }
    else if (teste != "teste")
    {
        document.getElementById("mudar2").textContent = "tudo"
    }
}

function caixinha6() {
    let div = document.getElementById("mudardiv").value;
    if (div == "azul"){
        document.getElementById("").style.backgroundColor = "blue"
    }
}

function caixinha7() {
    let valormaior = document.getElementById("valormaior").value;
    if (valormaior >= 10){
        alert("voce acertou");
    }
    else if (valormaior <10)
    {
        alert("errou");
    }
}

function caixinha8() {
    let valormenor = document.getElementById("valormenor").value;
    if (valormenor <= 50){
        alert("voce acertou");
    }
    else if (valormenor > 50)
    {
        alert("errou");
    }
}


function caixinha9() {
    let acesso = document.getElementById("acessar").value
    if (acesso == "senha"){
        document.getElementById("Acessar").textContent = "acesso liberado"
    }
    else if (acesso != "senha")
    {
        document.getElementById("Acessar").textContent = "acesso negado"  
    }
}


function caixinha10() {
    let preto = document.getElementById("escuro").value;
    if (preto == "escuro"){
        document.getElementById("body").style.backgroundColor = "black";
    }
}


function caixinha11() {
    let memude = document.getElementById("mudardois").value;
    if (memude == "murilo180101"){
        document.getElementById("memude").style.color = "green"
        document.getElementById("memude").textContent = "acesso liberado"
    }
    else if (memude != "murilo180101");
    {
        document.getElementById("memude").style.color = "red"
        document.getElementById("memude").textContent = "acesso negado"
    }
}


function caixinha12() {
    let doiselementos = document.getElementById("mudardoiselementos").value;
    if (doiselementos == "ok"){
        document.getElementById("body").style.backgroundColor = "black";
        document.getElementById("body").style.color = "red"
    }
}


function caixinha13() {
    let tamanho = document.getElementById("mudartamanho20").value;
    if (tamanho >= 20){
        document.getElementById("meaumentepfv").style.fontSize = "1000px"
    }

}


function caixinha14() {
    let sistema = document.getElementById("sistemasimples").value;
    if (sistema == "admin"){
        alert("bem vindo")
    }
}


function caixinha15() {
    let omggg = document.getElementById("omagaaa").value;
    if (omggg == "omagaa"){
        document.getElementById("paragrafofodastico").textContent = "OMAGAAAAAAAAAAAAAAAAAAAA"
        document.getElementById("paragrafofodastico").style.color = "red"
        document.getElementById("paragrafofodastico").style.fontSize = "60px"
    }
}


function caixinha16() {
    let denovo = document.getElementById("memata").value;
    if (denovo = "verdadeiro"){
        document.getElementById("body").style.backgroundColor = "black";
        document.getElementById("body").style.color = "red"
        document.getElementById("body").style.fontSize = "40px"
    }
}


function caixinha17() {
    let maiorquecemm = document.getElementById("maiorquecem").value;
    if (maiorquecemm >= 100){
        document.getElementById("body").style.backgroundColor = "black";
    }
}


function caixinha18() {
    let goiabada = document.getElementById("naoseimais").value;
    if (goiabada == "copiar"){
        document.getElementById("goiabada").textContent = "copiaraaaaeeeeeaaaaaffffff";
    }
}


function caixinha19() {
    let parapfv = document.getElementById("nicole,pare").value;
    if (parapfv == "caranegrofazendosimbolodopara"){
        document.getElementById("nicole,nao").textContent = "HAHA SOU INVENCIVEL"
        document.getElementById("murilo,nao").textContent = "abacatudo, moranguete 67 42 sigma farmando aura no passinho do sabour"
    }
}


function caixinha16() {
    let final = document.getElementById("mejogadeumpredio").value;
    if (final = "acaboooou"){
        document.getElementById("body").style.backgroundColor = "black";
        document.getElementById("body").style.color = "red"
        document.getElementById("body").style.fontSize = "40px"
    }
}