let score = 0;

let clicks = 0;


// 🐢 Zielonn

function turtleMode(){


document.body.style.background =
"radial-gradient(circle,#7cff00,#001500)";


document.getElementById("menu").style.border =
"3px solid #7cff00";


document.getElementById("info").innerHTML =
"🐢 Tryb Zielonn aktywny";


}




// 🦊 WiktorMatl202

function foxMode(){


document.body.style.background =
"radial-gradient(circle,#8b5cff,#002cff)";


document.getElementById("menu").style.border =
"3px solid #8b5cff";


document.getElementById("info").innerHTML =
"🦊 Tryb WiktorMatl202 aktywny";


}




// 🎯 AIM TRAINER

function aimTrainer(){


document.getElementById("mode").innerHTML =
"🎯 Aim Trainer";


let arena =
document.getElementById("arena");


arena.innerHTML="";



let target =
document.createElement("div");


target.className="target";



target.style.left =
Math.random()*550+"px";


target.style.top =
Math.random()*250+"px";



target.onclick=function(){


score++;


hitEffect(target);



document.getElementById("stats").innerHTML =
"🎯 Trafienia: "+score;



aimTrainer();



};



arena.appendChild(target);



}





// 💥 EFEKT TRAFIENIA

function hitEffect(target){


let effect =
document.createElement("div");


effect.innerHTML="✦";


effect.style.position="absolute";

effect.style.left=target.style.left;

effect.style.top=target.style.top;


effect.style.color="yellow";

effect.style.fontSize="45px";

effect.style.pointerEvents="none";



document.getElementById("arena")
.appendChild(effect);



setTimeout(()=>{

effect.remove();

},300);



}





// 🖱 CPS TEST

function cpsTest(){


let arena =
document.getElementById("arena");


arena.innerHTML=
"🖱 Klikaj przez 5 sekund";


clicks=0;



arena.onclick=function(){

clicks++;

};



setTimeout(function(){


arena.onclick=null;


document.getElementById("stats").innerHTML =
"🖱 CPS: "+(clicks/5).toFixed(1);


},5000);



}




// ⚡ REFLEX TEST

function reflexTest(){


let arena =
document.getElementById("arena");


arena.innerHTML=
"⚡ Czekaj...";



let wait =
Math.random()*4000+1000;



setTimeout(function(){


arena.innerHTML=
"🔥 KLIKNIJ!";


let start =
Date.now();



arena.onclick=function(){


let result =
Date.now()-start;



document.getElementById("stats").innerHTML =
"⚡ Reflex: "+result+"ms";


arena.onclick=null;



};



},wait);



}