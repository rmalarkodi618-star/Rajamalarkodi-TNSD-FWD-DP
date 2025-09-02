// Check if the device supports touch events
isTouchDevice = 'ontouchstart' in document.documentElement;

// Use touch events for touch devices and mouse events for desktop devices
var startEvent = isTouchDevice ? 'touchstart' : 'mousedown';
var moveEvent = isTouchDevice ? 'touchmove' : 'mousemove';
var endEvent = isTouchDevice ? 'touchend' : 'mouseup';

// Now you can use these events in your code
document.addEventListener(startEvent, function(event) {
    console.log('Start event triggered');
});

document.addEventListener(moveEvent, function(event) {
    console.log('Move event triggered');
});

var 
document.addEventListener(endEvent, function(event) {
    console.log('End event triggered');
});

// Handle form submission
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var message = document.getElementById('message').value;

    // Validate form data
    if (name === '' || email === '' || message === '') {
        alert('Please fill out all fields');
        return;
    }

    // Send form data to server or email
    // For demonstration purposes, we'll just log the data to the console
    console.log('Form submitted:');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);

    // Clear form fields
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';

    alert('Form submitted successfully!');
});