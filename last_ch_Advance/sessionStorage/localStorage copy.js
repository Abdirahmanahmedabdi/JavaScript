const usernameInput = document.getElementById("username");
const output = document.getElementById("output");

document.getElementById("saveBtn").addEventListener("click", () => {
  const name = usernameInput.value;
  sessionStorage.setItem("username", name);
  output.textContent = "Name saved successfully!";
});

document.getElementById("loadBtn").addEventListener("click", () => {
  const savedName = sessionStorage.getItem("username");
  if (savedName) {
    output.textContent = "Saved Name: " + savedName;
  } else {
    output.textContent = "No name found in sessionStorage.";
  }
});

document.getElementById("clearBtn").addEventListener("click", () => {
  sessionStorage.removeItem("username");
  output.textContent = "Name cleared from sessionStorage.";
});
