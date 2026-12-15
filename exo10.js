var maDiv1 = document.getElementById("maDivUne");
var maDiv2 = document.getElementById("maDivDeux");
var maDiv3 = document.getElementById("maDivTrois");

maDiv1.addEventListener("click", UneProcedureQuiChangeLeTexte);
function UneProcedureQuiChangeLeTexte(click){
    click.target.innerHTML = "On m'a cliqué dessus";
}

maDiv2.addEventListener("mouseover", UneProcedureQuiChangeLeTexte2);
function UneProcedureQuiChangeLeTexte2(mouseover){
    let nombreDeClics = 0;
    nombreDeClics++;
    mouseover.target.innerHTML = "On m'a survolé";
}

maDiv3.addEventListener("keyboard", UneProcedureQuiChangeLeTexte3);
