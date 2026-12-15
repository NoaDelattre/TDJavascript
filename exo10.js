var maDiv1 = document.getElementById("maDivUne");
var maDiv2 = document.getElementById("maDivDeux");
var maDiv3 = document.getElementById("maDivTrois");

let nombreDeClics = 0;
let nombreDeSurvols = 0;


maDiv1.addEventListener("click", UneProcedureQuiChangeLeTexte);
function UneProcedureQuiChangeLeTexte(click){   
    click.target.innerHTML = "On m'a cliqué dessus " + nombreDeClics + " fois";
    nombreDeClics++;
}

maDiv2.addEventListener("mouseover", UneProcedureQuiChangeLeTexte2);
function UneProcedureQuiChangeLeTexte2(mouseover){
    nombreDeSurvols++;
    mouseover.target.innerHTML = "On m'a survolé " + nombreDeSurvols + " fois";
}

maDiv3.addEventListener("keydown", UneProcedureQuiChangeLeTexte3);
function UneProcedureQuiChangeLeTexte3(keyboard){
    let touche = keyboard.key;
    keyboard.target.innerHTML = "On m'a appuyé sur la touche :" + touche; 
}
