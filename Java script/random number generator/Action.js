const myNo = document.getElementById("myNo");
const rndbtn = document.getElementById("rndbtn");
const resbtn = document.getElementById("resbtn");
let rand = 0;

rndbtn.onclick = function(){
    rand = Math.floor(Math.random() * 100);
    myNo.textContent = rand;
}

resbtn.onclick = function(){
    rand = 0;
    myNo.textContent = rand;
}