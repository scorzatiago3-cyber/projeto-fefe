// =========================
// ELEMENTOS
// =========================

let fundo = document.getElementById("fundo");

let simInicial = document.getElementById("simInicial");
let naoInicial = document.getElementById("naoInicial");

let simFinal = document.getElementById("simFinal");
let naoFinal = document.getElementById("naoFinal");

let erro = document.getElementById("erro");
let fechar = document.getElementById("fechar");
let textoErro = document.getElementById("textoErro");


let formulario = document.getElementById("formulario");


let nomeFefe = document.getElementById("nomeFefe");
let tentarNome = document.getElementById("tentarNome");
let respostaNome = document.getElementById("respostaNome");


let nivelPerfeicao = document.getElementById("nivelPerfeicao");
let tentarPerfeicao = document.getElementById("tentarPerfeicao");
let respostaPerfeicao = document.getElementById("respostaPerfeicao");


let prosseguirArea = document.getElementById("prosseguirArea");
let prosseguir = document.getElementById("prosseguir");


let cenaPeonia = document.getElementById("cenaPeonia");

let semente = document.getElementById("semente");

let caule = document.getElementById("caule-svg");

let folhaEsquerda = document.getElementById("folhaEsquerda");

let folhaDireita = document.getElementById("folhaDireita");

let botaoFlor = document.getElementById("botaoFlor");

let flor = document.getElementById("flor");


// CARTA
let cenaCarta = document.getElementById("cenaCarta");
let envelopeFechado = document.getElementById("envelopeFechado");
let cartaAberta = document.getElementById("cartaAberta");

// GALERIA DE FOTOS
let fotosSlide = document.querySelectorAll(".fotoSlide");
let indiceFoto = 0;


// Distribui os estames da flor em círculo dentro do miolo
let estames = document.querySelectorAll(".estame");

estames.forEach((el, i) => {

let angulo = (360 / estames.length) * i;

el.style.transform =
"translate(-50%,-100%) rotate(" + angulo + "deg)";

});




// =========================
// VARIÁVEIS
// =========================


let cliquesSim = 0;

let etapaNome = 0;

let etapaPerfeicao = 0;

let origemErro = "";


let nomeConcluido = false;

let perfeicaoConcluida = false;




// =========================
// FINALIZAÇÃO
// =========================


function verificarConclusao(){


if(nomeConcluido && perfeicaoConcluida){


prosseguirArea.style.display="flex";


}


}







// =========================
// NÃO INICIAL
// =========================


naoInicial.addEventListener("click",()=>{


origemErro="inicio";


textoErro.innerHTML =
"Olhe de novo...<br>acho que você clicou errado 😭";


erro.style.display="flex";


});







// =========================
// FECHAR POPUP
// =========================


fechar.addEventListener("click",()=>{


erro.style.display="none";



if(origemErro==="inicio"){


simInicial.style.display="none";

naoInicial.style.display="none";

naoFinal.style.display="none";

simFinal.style.display="inline-block";


}




// NOME


if(origemErro==="nome1"){


nomeFefe.value="Andrôgenazinha";


}



if(origemErro==="nome2"){

    nomeFefe.value = "Fefe do Titi";
    nomeFefe.readOnly = true;

    respostaNome.innerHTML =
    "Ótimo! Você é realmente minha fefe! ❤️";

    tentarNome.style.display = "none";

    nomeConcluido = true;

    verificarConclusao();

}





// PERFEIÇÃO


if(origemErro==="perfeicao1"){


nivelPerfeicao.value="11";


}



if(origemErro==="perfeicao2"){


nivelPerfeicao.value="999";


}



if(origemErro==="perfeicao3"){


nivelPerfeicao.type="text";

nivelPerfeicao.value="∞";

nivelPerfeicao.readOnly=true;


}



});








// =========================
// SIM FUGINDO
// =========================


simInicial.addEventListener("mouseover",()=>{


naoInicial.style.display="none";


cliquesSim++;


let x;

let y;



if(cliquesSim===1){


x=10;

y=window.innerHeight/2;


}
else{


x =
window.innerWidth -
simInicial.offsetWidth -
20;


y =
Math.random() *
(window.innerHeight-100);


}



simInicial.style.position="fixed";


simInicial.style.left=x+"px";


simInicial.style.top=y+"px";



if(cliquesSim>=3){


simInicial.style.display="none";


naoFinal.style.display="inline-block";


}



});








// =========================
// NÃO FINAL
// =========================


naoFinal.addEventListener("click",()=>{


origemErro="inicio";


textoErro.innerHTML =
"Olhe de novo...<br>acho que você clicou errado 😭";


erro.style.display="flex";


});








// =========================
// SIM FINAL
// =========================


simFinal.addEventListener("click",()=>{


formulario.style.display="flex";


});








// =========================
// NOME
// =========================


tentarNome.addEventListener("click",()=>{


let nome =
nomeFefe.value
.trim()
.toLowerCase();



if(nome !== "maria fernanda"){


respostaNome.innerHTML =
"Esse definitivamente não é o nome da minha fefe 🤨";


return;


}




etapaNome++;




if(etapaNome===1){


origemErro="nome1";


textoErro.innerHTML =
"Tente novamente, você colocou uma informação errada 😝";


erro.style.display="flex";


}



else if(etapaNome===2){


origemErro="nome2";


textoErro.innerHTML =
"Tente novamente, você colocou uma informação errada 😝";


erro.style.display="flex";


}



else{

    // A conclusão acontece quando aparece "Fefe do Titi".
    return;

}



});










// =========================
// PERFEIÇÃO
// =========================


tentarPerfeicao.addEventListener("click",()=>{


let valor=nivelPerfeicao.value;




if(
valor==="" ||
Number(valor)<0 ||
Number(valor)>10
){


respostaPerfeicao.innerHTML =
"Só são aceitos números de 0 a 10 😝";


return;


}





etapaPerfeicao++;




if(etapaPerfeicao===1){


origemErro="perfeicao1";


textoErro.innerHTML =
"Tente novamente, você colocou uma informação errada 😝";


erro.style.display="flex";


}




else if(etapaPerfeicao===2){


origemErro="perfeicao2";


textoErro.innerHTML =
"Tente novamente, você colocou uma informação errada 😝";


erro.style.display="flex";


}




else if(etapaPerfeicao===3){


origemErro="perfeicao3";


textoErro.innerHTML =
"Tente novamente, você colocou uma informação errada 😝";


erro.style.display="flex";


}




else{


respostaPerfeicao.innerHTML =
"Correto! Seu nível de perfeição é infinito ❤️";


nivelPerfeicao.disabled=true;


tentarPerfeicao.style.display="none";


perfeicaoConcluida=true;


verificarConclusao();


}



});










// =========================
// PROSSEGUIR
// =========================


prosseguir.addEventListener("click",()=>{


fundo.style.display="none";


formulario.style.display="none";


erro.style.display="none";


cenaPeonia.style.display="block";


iniciarPeonia();



});










// =========================
// PEÔNIA
// =========================


function iniciarPeonia(){


semente.animate(
[
{top:"-40px"},
{top:"calc(100% - 140px)"}
],
{
duration:2000,
fill:"forwards"
}
);


setTimeout(()=>{

semente.style.transition="1s";
semente.style.opacity="0";

},2000);



setTimeout(()=>{


caule.animate(

[
{clipPath:"inset(100% 0 0 0)"},
{clipPath:"inset(0% 0 0 0)"}
],

{
duration:2000,
fill:"forwards",
easing:"ease-out"
}

);


},2000);





setTimeout(()=>{


folhaEsquerda.animate(

[
{
opacity:0,
transform:"rotate(-35deg) scale(0)"
},

{
opacity:1,
transform:"rotate(-35deg) scale(1)"
}

],

{
duration:1000,
fill:"forwards"
}

);



folhaDireita.animate(

[
{
opacity:0,
transform:"rotate(35deg) scale(0)"
},

{
opacity:1,
transform:"rotate(35deg) scale(1)"
}

],

{
duration:1000,
fill:"forwards"
}

);



},3500);




setTimeout(()=>{


botaoFlor.animate(

[
{
transform:"translateX(-50%) scale(0)"
},

{
transform:"translateX(-50%) scale(1)"
}

],

{
duration:1500,
fill:"forwards"
}

);



},4500);




setTimeout(()=>{


flor.animate(

[

{
transform:
"translateX(-50%) scale(0)"
},


{
transform:
"translateX(-50%) scale(1)"
}

],

{

duration:2000,

fill:"forwards"

}

);



},6000);


// =========================
// CARTA (aparece depois da flor abrir)
// =========================

setTimeout(()=>{

  cenaCarta.style.display = "flex";

  cenaCarta.animate(
    [ {opacity:0}, {opacity:1} ],
    { duration:1000, fill:"forwards" }
  );

}, 9000);


}


// =========================
// ABRIR CARTA (clique no envelope)
// =========================

envelopeFechado.addEventListener("click", ()=>{

  envelopeFechado.animate(
    [
      { transform:"scale(1)", opacity:1 },
      { transform:"scale(0.8)", opacity:0 }
    ],
    { duration:500, fill:"forwards" }
  );

  setTimeout(()=>{

    envelopeFechado.style.display = "none";
    cartaAberta.style.display = "flex";

    cartaAberta.animate(
      [
        { transform:"scale(0.85)", opacity:0 },
        { transform:"scale(1)", opacity:1 }
      ],
      { duration:600, fill:"forwards" }
    );

  }, 500);

});


// =========================
// GALERIA DE FOTOS (revezando)
// =========================

setInterval(()=>{

  fotosSlide[indiceFoto].classList.remove("ativa");

  indiceFoto = (indiceFoto + 1) % fotosSlide.length;

  fotosSlide[indiceFoto].classList.add("ativa");

}, 2999);