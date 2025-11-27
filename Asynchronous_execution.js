// Asynchronous Execution using setTimeout

console.log("Message 1");  // Prints immediately

setTimeout(() => {
    console.log("Message 2 after 2 seconds");  // Prints after 2 seconds
}, 2000);

console.log("Message 3");  // Prints immediately after Message 1
