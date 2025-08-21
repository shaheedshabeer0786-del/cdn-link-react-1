// Get references to HTML elements
constcolorBox = document.getElementById('colorBox');
constchangeColorBtn = document.getElementById('changeColorBtn');

// Array of colors to choose from
const colors = ['lightblue', 'lightgreen', 'lightcoral', 'lightgoldenrodyellow', 'lightpink'];

// Function to get a random color from the array
function getRandomColor() {
const index = Math.floor(Math.random() * colors.length);
    return colors[index];
}

// Event listener for the button
changeColorBtn.addEventListener('click', function () {
    // Change the background color of the div to a random color
colorBox.style.backgroundColor = getRandomColor();
});
