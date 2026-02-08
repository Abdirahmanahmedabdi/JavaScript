function behaviorPromise(isWellBehaved) {
  return new Promise((resolve, reject) => {
    // Simulate the waiting period (e.g., next week) with setTimeout
    setTimeout(() => {
      if (isWellBehaved) {
        resolve("You behaved well! Here's your new phone next week.");
      } else {
        reject("You did not behave well, so no phone this time.");
      }
    }, 1000); // 1000 milliseconds simulates waiting time (e.g., next week)
  });
}
 
//assume boy behave well

behaviorPromise(false) // change to false to test rejection
  .then(function (result) {
    console.log("👦 Boy:", result);
  })
  .catch(function (error) {
    console.log("👦 Boy:", error);
  })
  .finally(function () {
    console.log("📌 Promise finished (week over).");
  });