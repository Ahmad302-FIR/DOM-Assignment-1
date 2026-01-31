
let heading = document.getElementById("heading");
heading.innerText = "Welcome to JavaScript DOM";


function changeParaText() {
    let para = document.getElementById("para");
    para.innerText = "Paragraph text changed!";
}


function changeBg() {
    document.body.style.backgroundColor = "lightblue";
}


function showAlert() {
    alert("DOM is working!");
}


function updateText() {
    let inputValue = document.getElementById("inputText").value;
    let outputPara = document.getElementById("output");
    outputPara.innerText = inputValue;
}
