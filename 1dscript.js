// Get references to the button elements and message paragraph
const button1 = document.getElementById("btn1");
const button2 = document.getElementById("btn2");
const message = document.getElementById("message");

// Add click event listener for button 1
button1.addEventListener("click", function() {
message.textContent = "You clicked Button 1!";
});

// Add click event listener for button 2
button2.addEventListener("click", function() {
message.textContent = "You clicked Button 2!";
});
