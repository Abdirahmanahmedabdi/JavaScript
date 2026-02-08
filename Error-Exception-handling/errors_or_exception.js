try {
    //open database connection
//     let firstName = "Äbdi"
//         console.log(firstName.toUpperCase());
//   console.log("Hello");
//     console.log("Hello");
    let dbError = new Error("Couldnt connect to the database")
    throw dbError
} catch (error) {
  console.log(error.message);
//   console.log("You have an error in your code please fix, i will not crash");
} finally {
  console.log("this will run regardless of the error");
  //close database connection
}
