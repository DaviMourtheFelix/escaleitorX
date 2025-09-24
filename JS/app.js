function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}
let pergunta = document.querySelector("input").value;
exibirTextoNaTela("h1", "Escalas Sax alto");
exibirTextoNaTela("p", "escalas");

    let A = "C";
    let asu = "C#";
    let B = "D";
    let C = "D#";
    let csu = "E";
    let D = "F";
    let dsu = "F#";
    let E = "G";
    let F = "G#"
    let fsu = "A";
    let G = "A#";
    let gsu = "B";

    function verificarTom(){
        let pergunta = document.querySelector("input").value;
    if(pergunta == A){
        exibirTextoNaTela("p", "A B C# D E F# G# A")
    }
    if(pergunta == asu){
        exibirTextoNaTela("p", "A# C D D# F G A A#")
    }
    if(pergunta == B){
        exibirTextoNaTela("p", "B C# D# E F# G# A# B")
    }
    if(pergunta == C){
        exibirTextoNaTela("p", "C D E F G A B C")
    }
    if(pergunta == csu){
        exibirTextoNaTela("p", "C# D# F F# G# A# C C#")
    } if(pergunta == D){
        exibirTextoNaTela("p", "D E F# G A B C# D")
    } if(pergunta == dsu){
        exibirTextoNaTela("p", "D# F G G# A# C D D#")
    } if(pergunta == E){
        exibirTextoNaTela("p", "E F# G# A B C# D# E")
    } if(pergunta == F){
        exibirTextoNaTela("p", "F G A A# C D E F")
    } if(pergunta == fsu){
        exibirTextoNaTela("p", "F# G# A# C C# D# F F#")
    } if(pergunta == G){
        exibirTextoNaTela("p", "G A B C# D E F# G")
    } if(pergunta == gsu){
        exibirTextoNaTela("p", "G# A# C D D# F G G#")
    }
    }