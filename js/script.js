// ===== Random Background Color Anywhere Click =====

// Function to generate random hex color
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for(let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Change background color when clicking anywhere on the page
document.addEventListener('click', function () {
  document.body.style.backgroundColor = getRandomColor();
});

// ===== Contact Form Alert =====

// Select the contact form
const contactForm = document.getElementById('contactForm');

// Listen for the form submission
contactForm.addEventListener('submit', function (e) {
  e.preventDefault(); // Stop the form from refreshing the page

  // Show a message to the user
  alert('Thank you! Your message has been sent.');

  // Clear all fields
  contactForm.reset();
});
