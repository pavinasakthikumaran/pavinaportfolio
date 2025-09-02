// Navigation handling
const buttons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('main section');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const target = button.getAttribute('data-target');
    
    // Remove active class from all buttons and sections
    buttons.forEach(btn => btn.classList.remove('active'));
    sections.forEach(sec => sec.classList.remove('active'));
    
    // Add active class to the clicked button and corresponding section
    button.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

// Email form submission handler
const emailForm = document.getElementById('emailForm');

emailForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('emailAddress').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in all fields.');
    return;
  }

  // Basic email validation pattern
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  alert(`Thank you, ${name}! Your message has been sent.`);
  emailForm.reset();
});
