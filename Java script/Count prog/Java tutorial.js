const decbutton = document.getElementById("decbutton");
const resbutton = document.getElementById("resbutton");
const incbutton = document.getElementById("incbutton");
const countLabel = document.getElementById("countLabel");
let count = 0;

decbutton.onclick = function(){
    count--;
    countLabel.textContent = count;
}

resbutton.onclick = function(){
    count = 0;
    countLabel.textContent = count;
}
incbutton.onclick = function(){
    count++;
    countLabel.textContent = count;
}