function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

exibirTextoNaTela("h1", "escalas trompete/sax tenor");
exibirTextoNaTela("p", "escalas");

    
    let D = "C";
    let dsus = "C#";
    let E = "D";
    let F = "D#";
    let fsus = "E";
    let G = "F";
    let gsus = "F#";
    let A = "G";
    let asus = "G#"
    let B = "A";
    let C = "A#";
    let csus = "B";
    function verificarTom(){
        let pergunta = document.querySelector("input").value;
    if(pergunta == D){
        exibirTextoNaTela("p", `D E F# G A B C# D`);
        reiniciarJogo();
    }
    if(pergunta == dsus){
        exibirTextoNaTela("p", "D# F G G# A# C D D#");
        
    }
    if(pergunta == E){
        exibirTextoNaTela("p", "E F# G# A C# D# E");
        
    }
    if(pergunta == F){
        exibirTextoNaTela("p", "F G A A# C D E F");
        
    }
    if(pergunta == fsus){
        exibirTextoNaTela("p", "F# G# A# B C# D# F F#");
        
    }
    if(pergunta == G){
        exibirTextoNaTela("p", "G A B C D E F# G");
        
    }
    if(pergunta == gsus){
        exibirTextoNaTela("p", "G# A# C C# D# F G G#");
    
    }
    if(pergunta == A){
        exibirTextoNaTela("p", "A B C# D E F# G# A");

    }
    if(pergunta == asus){
        exibirTextoNaTela("p", "A# C D D# F G A A#");
        
    }
    if(pergunta == B){
        exibirTextoNaTela("p", "B C# D# E F# G# A# B");
        
    }
    if(pergunta == C){
        exibirTextoNaTela("p", "C D E F G A B C");
        
    }
    if(pergunta == csus){
        exibirTextoNaTela("p", "C# D# F F# G# A# C C#");
        
    }
    }
   


