//document.getElementById("count-el").innerText=5

//let count=0
//console.log(count)
let saveEl= document.getElementById("save-el")
let countEl= document.getElementById("count-el")
let count=0
console.log(saveEl)
function increment(){
    count=count+1
    countEl.innerText=count
    
}


function save(){
    let countstr=count+ " - "

    saveEl.textContent+=countstr

    console.log(count)

    count = 0
    countEl.textContent = count
}


