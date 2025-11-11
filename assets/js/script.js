document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("responseMsg").innerHTML = "<div class='alert alert-success'>Thank you! Your message has been sent.</div>";
  this.reset();
});

window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('bg-dark', 'shadow');
  } else {
    navbar.classList.remove('shadow');
  }
});
