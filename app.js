// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombres = [];


function addFriend() {
    let amigoAgregado = document.getElementById("amigo").value;

    if ((amigoAgregado == "") || (nombres.includes(amigoAgregado)) || amigoAgregado == parseInt(amigoAgregado) ) {
        alert("Agrege un nombre valido")
        document.getElementById("amigo").value="";
        
    } else {
        nombres.push(amigoAgregado);
        console.log(nombres);
        const li = document.createElement('li');
        li.textContent = amigoAgregado;
        document.getElementById('listaAmigos').appendChild(li);
        document.getElementById("amigo").value="";
    }
}


//Enter 
document.getElementById('amigo').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    addFriend();
  }
});

function sortearAmigo() {

    if (nombres.length === 0) {
        alert("Agrege minimo un nombre valido")

    } else {
        numRandom = Math.floor(Math.random()*(nombres.length));
        document.getElementById("resultado").innerHTML = ("El amigo secreto es : "+nombres[numRandom]);
        document.getElementById("listaAmigos").innerHTML = "";
        nombres = [];
    }

}