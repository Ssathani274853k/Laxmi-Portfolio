// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// TYPING ANIMATION

const words = [
    "BCA Student",
    "Web Developer",
    "Python Programmer",
    "Tech Enthusiast"
];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

const typingElement = document.getElementById("typing");


function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1200;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("Portfolio Contact Message");

    const body = encodeURIComponent(

        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message

    );

    window.location.href =
        "mailto:laxmiathani@gmail.com?subject=" +
        subject + "&body=" + body;

    contactForm.reset();

});