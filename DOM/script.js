// let allTheFirstWannaBe = document.getElementsByName("wanna-first");
// allTheFirstWannaBe[0].style.color = "blue";
let allTheFirstWannaBe = document.getElementsByName("#wanna-first");
allTheFirstWannaBe[0].style.fontSize = "50px";
allTheFirstWannaBe[1].style.color = "gold";
allTheFirstWannaBe[1].style.fontSize = "70px";
for (let i = 0; i <= 500; i++) {
  let firstH1 = document.createElement("H1");
  firstH1.innerHTML = i + "Hello world! Im coming";
  firstH1.style.color = "red";
  document.body.appendChild(firstH1);
  // document.body.removeChild(firstH1)
}
