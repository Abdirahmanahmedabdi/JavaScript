<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>JS Modules – All in One</title>
</head>
<body>

  <h2>JavaScript Modules Example</h2>

  <script type="module">
    // ===== Module logic (normally exported) =====
    function multiply(a, b) {
      return a * b;
    }

    function divide(a, b) {
      if (b === 0) {
        return "Error: Cannot divide by zero";
      }
      return a / b;
    }

    function subtract(a, b) {
      return a - b;
    }

    // ===== Using the functions =====
    console.log("Multiply:", multiply(4, 5));   // 20
    console.log("Divide:", divide(20, 4));      // 5
    console.log("Subtract:", subtract(10, 3));  // 7
  </script>

</body>
</html>