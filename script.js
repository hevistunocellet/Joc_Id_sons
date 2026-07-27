const birds = [

{ name:"Merla", file:"merla_comuna"},
{ name:"Pit-roig", file:"pit_roig"},
{ name:"Garsa", file:"garsa"},
{ name:"Aligot", file:"aligot_comu"},
{ name:"Ànec collverd", file:"anec_collverd"},
{ name:"Bernat pescaire", file:"bernat_pescaire"},
{ name:"Bruel", file:"bruel"},
{ name:"Cadernera", file:"cadernera"},
{ name:"Cargolet", file:"cargolet"},
{ name:"Cucut", file:"cucut"},
{ name:"Estornell vulgar", file:"estornell_vulgar"},
{ name:"Gafarró", file:"gafarro"},
{ name:"Gaig", file:"gaig"},
{ name:"Gamarús", file:"gamarus"},
{ name:"Gavià argentat", file:"gavia_argentat"},
{ name:"Mallerenga blava", file:"mallerenga_blava"},
{ name:"Mallerenga carbonera", file:"mallerenga_carbonera"},
{ name:"Mosquiter comú", file:"mosquiter_comu"},
{ name:"Òliba", file:"oliba"},
{ name:"Oriol", file:"oriol"},
{ name:"Pardal comú", file:"pardal_comu"},
{ name:"Picot garser gros", file:"picot_garser_gros"},
{ name:"Pinsà comú", file:"pinsa_comu"},
{ name:"Rossinyol comú", file:"rossinyol_comu"},
{ name:"Tord comú", file:"tord_comu"},
{ name:"Verdum", file:"verdum"}

];


let preguntes=[];
let preguntaActual=0;
let encerts=0;
let ocellActual;



function startScreen(){

document.getElementById("app").innerHTML=`

<h1>🎧 Posa a prova la teva oïda</h1>

<img src="images/portada.jpg">

<p>
Sabràs identificar la veu dels ocells?
</p>

<button onclick="startGame()">
Començar
</button>

`;

}



function startGame(){

preguntes=[...birds]
.sort(()=>Math.random()-0.5)
.slice(0,10);

preguntaActual=0;
encerts=0;

mostrarPregunta();

}




function mostrarPregunta(){


ocellActual=preguntes[preguntaActual];


let opcions=[
ocellActual
];


// afegim tres ocells falsos

while(opcions.length<4){

let aleatori=
birds[Math.floor(Math.random()*birds.length)];

if(!opcions.includes(aleatori)){
opcions.push(aleatori);
}

}


opcions.sort(()=>Math.random()-0.5);



document.getElementById("app").innerHTML=`

<h2>
Pregunta ${preguntaActual+1}/10
</h2>


<audio controls>
<source src="sounds/${ocellActual.file}.mp3">
</audio>


<h3>Quin ocell és?</h3>


${opcions.map(o=>`

<button class="opcio"
onclick="comprovar('${o.name}')">
${o.name}
</button>

`).join("")}


`;

}




function comprovar(resposta){


if(resposta==ocellActual.name){

encerts++;

}


mostrarResposta(resposta);

}




function mostrarResposta(resposta){


let correcte=
resposta==ocellActual.name;


document.getElementById("app").innerHTML=`

<h2>
${correcte ? "✅ Correcte!" : "❌ Incorrecte"}
</h2>


<h1>${ocellActual.name}</h1>


<img src="images/${ocellActual.file}.gif">


<p>
El cant era de ${ocellActual.name}.
</p>


<button onclick="seguent()">
Següent
</button>

`;

}





function seguent(){


preguntaActual++;


if(preguntaActual>=10){

final();

}else{

mostrarPregunta();

}


}




function final(){


let missatge="";


if(encerts==0){

missatge="Hauries d'anar a l'oftalmòleg... sembla que no veus gaire bé les opcions!";

}

else if(encerts<=3){

missatge="Alguns ocells reconeixes, però necessites entrenar l'oïda... o et trucaran del banc i confondràs la veu del director amb la d'un amic, l'hi diràs si a tot i acabaràs amb un fotimer de productes bancaris i a la ruïna total.";

}

else if(encerts<=6){

missatge="Aprovat! Tens prou nivell per començar a dedicar-te a fer un SOCC.";

}

else if(encerts<=9){

missatge="Magnífic! La teva oïda és digna d'escoltar Wagner a l'Òpera de Sydney.";

}

else{

missatge="Brutal! Tens una oïda més fina que la d'una pipistrel·la i podries diferenciar els ocells d'Europa... i 52 tipus de pets amb els seus harmònics.";

}



document.getElementById("app").innerHTML=`

<h1>🏆 Resultat final</h1>

<h2>${encerts}/10 encerts</h2>

<p>${missatge}</p>


<button onclick="startScreen()">
Tornar a jugar
</button>


<p class="credits">
Crèdits audiovisuals:<br>
🔊 Àudios extrets de <a href="https://www.xeno-canto.org" target="_blank">www.xeno-canto.org</a><br>
🖼️ Imatges extretes de <a href="https://www.sioc.cat/especies" target="_blank">SIOC - Servidor d'Informació Ornitològica de Catalunya</a>
</p>

`;

}



startScreen();