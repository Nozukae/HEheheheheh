// script.js

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('text-container').style.display = 'none'; // Hide all questions and options
            displayCatHeart(); // Display the cat-heart.gif
        });
    } else if (option === 'no') {
        // Change text on the "No" button to "You sure?"
        document.getElementById('no-button').innerText = 'You sure?'; 
        // Increase font size of "Yes" button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; // Increase font size by  * 2px
        yesButton.style.fontSize = newSize + 'px';
        // Hide specific question divs
        var questionDivs = document.querySelectorAll('#question');
        for (var i = 1; i < questionDivs.length; i++) {
            questionDivs[i].style.display = 'none';
        }
        // Display cry image
        displayCry();
        // Display message
        displayMessage('hey pls say yes');
    } else {
        // If neither "Yes" nor "No" was clicked, show an alert message
        alert('Invalid option!');
    }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = ''; // Reset background color
        if (callback) {
            callback();
        }
    }, 2000); // Flash colors for 2 seconds
}

// Function to display the image.png initially
function displayCat() {
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat
    var catImage = new Image();
    // Set the source (file path) for the cat image
    catImage.src = 'image.png'; // Assuming the cat image is named "image.png"
    // Set alternative text for the image (for accessibility)
    catImage.alt = 'Cat';
    // When the cat image is fully loaded, add it to the image container
    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
}

// Function to display the cat-heart.gif
function displayCatHeart() {
    // Clear existing content in the image container
    document.getElementById('image-container').innerHTML = '';
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat-heart
    var catHeartImage = new Image();
    // Set the source (file path) for the cat-heart image
    catHeartImage.src = 'cat-heart.gif'; // Assuming the cat-heart image is named "cat-heart.gif"
    // Set alternative text for the image (for accessibility)
    catHeartImage.alt = 'Cat Heart';
    // When the cat-heart image is fully loaded, add it to the image container
    catHeartImage.onload = function() {
        imageContainer.appendChild(catHeartImage);
        // Hide the options container
        document.getElementById('options').style.display = 'none';
        // Display yes message
        displayYesMessage();
    };
}

// Function to display the cry image
function displayCry() {
    // Clear existing content in the image container
    document.getElementById('image-container').innerHTML = '';
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cry image
    var cryImage = new Image();
    // Set the source (file path) for the cry image
    cryImage.src = 'cry.png'; // Assuming the cry image is named "cry.png"
    // Set alternative text for the image (for accessibility)
    cryImage.alt = 'Cry';
    // When the cry image is fully loaded, add it to the image container
    cryImage.onload = function() {
        imageContainer.appendChild(cryImage);
    };
}

// Function to display a message
function displayMessage(message) {
    // Create a new div element for the message
    var messageDiv = document.createElement('div');
    messageDiv.id = 'message';
    messageDiv.style.fontSize = '28px';
    messageDiv.style.color = 'white';
    messageDiv.style.marginTop = '20px';
    messageDiv.innerText = message;
    // Add the message to the text container
    document.getElementById('text-container').appendChild(messageDiv);
}

// Function to display the message for yes
function displayYesMessage() {
    // Create a new div element for the message
    var messageDiv = document.createElement('div');
    messageDiv.id = 'yes-message';
    messageDiv.style.fontSize = '28px';
    messageDiv.style.color = 'white';
    messageDiv.style.marginTop = '20px';
    messageDiv.innerText = 'yeyy, i love you so much my jamimi';
    // Add the message to the container
    document.getElementById('container').appendChild(messageDiv);
}

// Display the cat.gif initially
displayCat();
