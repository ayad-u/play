const diceel= document.getElementById('dice')
const buttonel= document.getElementById('roll-button')
const historyel= document.getElementById('roll-history')

let historylist=[];

function rollDice(){
    const roleresult=Math.floor(Math.random() * 6) +1;
const diceface=getDiceface(roleresult)
diceel.innerHTML=diceface;
historylist.push(roleresult)
updrolehistory()
}

function updrolehistory(){
    historyel.innerHTML="";
for (let i = 0 ; i <historylist.length;i++){
    const listitem= document.createElement("li");
listitem.innerHTML=`
Roll ${i+1} <span> ${getDiceface(historylist[i])}</span>`;
historyel.appendChild(listitem);
}
}

function getDiceface(roleresult){
    switch(roleresult){
case 1:
    return "&#9856";
case 2:
    return "&#9857";
case 3:
    return "&#9858";
case 4:
    return "&#9859";
case 5:
    return "&#9860" ;
case 6:
    return "&#9861";
    default:
    return "";
    }
}
buttonel.addEventListener("click", () =>{
    diceel.classList.add("roll-animation");
    setTimeout(() => {
        diceel.classList.remove("roll-animation");
        
rollDice();
    }, 1000);
});