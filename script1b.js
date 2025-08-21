// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", function () {

    // ?? 1. Select by ID
    const title = document.getElementById("main-title");
    title.style.color = "blue"; // Change the text color

    // ?? 2. Select by Class Name (returns a collection)
    const messages = document.getElementsByClassName("message");+
    messages[0].style.fontWeight = "bold"; // Make the first message bold

    // ?? 3. Select by Tag Name
    const paragraphs = document.getElementsByTagName("p");
    paragraphs[1].style.color = "green"; // Change color of second <p>

    // ?? 4. Using querySelector (selects first matching element)
    const firstBox = document.querySelector(".box");
    firstBox.classList.add("highlight"); // Adds yellow background

// ?? 5. Using querySelectorAll (selects all matching elements)
    const allBoxes = document.querySelectorAll(".box");
    allBoxes.forEach(box => {
        box.style.border = "1px solid black"; // Add border to each box
    });

    // ?? 6. Add click event to change text
    const button = document.getElementById("changeButton");
    button.addEventListener("click", () => {
        title.textContent = "Text Changed with JavaScript!";
        title.style.color = "red";
    });

});
