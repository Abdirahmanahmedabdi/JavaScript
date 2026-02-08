// Set a cookie
function setCookie() {
  // name=value; expires=date; path=/
  document.cookie =
    "username=Abdirahman; expires=Fri, 31 Dec 2027 23:59:59 UTC; path=/";
  document.getElementById("output").innerText = "Cookie has been set!";
}

// Get all cookies
function getCookie() {
  let cookies = document.cookie;

  if (cookies === "") {
    document.getElementById("output").innerText = "No cookies found.";
  } else {
    document.getElementById("output").innerText = "Cookies: " + cookies;
  }
}

// Delete a cookie
function deleteCookie() {
  // Set the expiration date to the past
  document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  document.getElementById("output").innerText = "Cookie has been deleted.";
}
