const input = [];
const doneT = [];
const newitem = document.getElementById("newitem");
const outputEl = document.getElementById('output');

document.addEventListener('DOMContentLoaded', function() {

});

const inputElement = document.getElementById('toDo');

function appendInput() {
    const val = inputElement.value.trim();
    if (val === "") return;
    input.push(val);
    console.log(input);
    if (inputElement != "") {
        inputElement.value = input;
    }
     inputElement.value = "";
}

function output() {
    outputEl.innerHTML = "";
    input.forEach(inp => {
        document.getElementById('output').innerHTML += `<p><input type="checkbox">${inp}</p>`
    });
}

inputElement.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        console.log('enter key pressed in input feild');
        event.preventDefault(); 
        appendInput()  
        output()  
    }
});

newitem.onclick = function(){
    console.log('clicked');
    appendInput()
    output()
}

if (input.lenght === doneT.length) {
    alert('All tasks accomplished');
}

function doneLi () {
    const checkboxes = outputEl.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach((checkbox, index) => {
        checkbox.addEventListener('change', function() {
            document.getElementById('inputElement').innerHTML += `<p><input type="checkbox">${index}</p>`;
            doneT.push(checkboxes)
            appendInput()
            output()
        });
    });
}

console.log(input);
console.log(doneT);
