function sayMyName() {
    console.log("Abdi, Ahmed");
    
}

let timer = setInterval(sayMyName, 2000);

clearInterval(timer)

setTimeout (function () {
    clearInterval(timer)
},10000)