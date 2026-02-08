const usernameInput = document.getElementById("username");
const output = document.getElementById("output");

document.getElementById("saveBtn").addEventListener("click", () => {
  const name = usernameInput.value;
  localStorage.setItem("username", name);
  output.textContent = "Name saved successfully!";
});

document.getElementById("loadBtn").addEventListener("click", () => {
  const savedName = localStorage.getItem("username");
  if (savedName) {
    output.textContent = "Saved Name: " + savedName;
  } else {
    output.textContent = "No name found in localStorage.";
  }
});

document.getElementById("clearBtn").addEventListener("click", () => {
  localStorage.removeItem("username");
  output.textContent = "Name cleared from localStorage.";
});
