const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

/* =========================
   Contact Form
========================= */

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const submitButton =
    contactForm.querySelector("button");

  submitButton.innerText = "Sending...";

  setTimeout(() => {
    submitButton.innerText = "Message Sent";

    contactForm.reset();

    setTimeout(() => {
      submitButton.innerText = "Send Message";
    }, 1800);

  }, 900);
});

/* =========================
   BMI Calculator
========================= */

const bmiButton = document.getElementById("bmiBtn");
const bmiResult = document.getElementById("bmiResult");

bmiButton.addEventListener("click", calculateBMI);

function calculateBMI(){

  const weight =
    Number(document.getElementById("weight").value);

  const height =
    Number(document.getElementById("height").value) / 100;

  if(!weight || !height){
    bmiResult.innerText =
      "Please enter both height and weight.";
    return;
  }

  const bmi = (weight / (height * height)).toFixed(1);

  let status = "";

  if(bmi < 18.5){
    status = "Underweight";
  }
  else if(bmi < 25){
    status = "Healthy";
  }
  else if(bmi < 30){
    status = "Overweight";
  }
  else{
    status = "Obese";
  }

  bmiResult.innerText =
    `Your BMI is ${bmi} (${status})`;
}

/* =========================
   Counter Animation
========================= */

const counters =
  document.querySelectorAll(".counter");

const startCounter = (counterElement) => {

  const target =
    Number(counterElement.dataset.target);

  let current = 0;

  const step = Math.ceil(target / 100);

  const updateValue = () => {

    current += step;

    if(current >= target){
      counterElement.innerText = target;
      return;
    }

    counterElement.innerText = current;

    requestAnimationFrame(updateValue);
  };

  updateValue();
};

counters.forEach(startCounter);

/* =========================
   Reveal Animation
========================= */

const revealElements =
  document.querySelectorAll(".reveal-item");

const revealOnScroll = () => {

  revealElements.forEach((item) => {

    const itemTop =
      item.getBoundingClientRect().top;

    const triggerPoint =
      window.innerHeight - 80;

    if(itemTop < triggerPoint){
      item.classList.add("visible");
    }

  });
};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* =========================
   Scroll To Top
========================= */

const scrollTopBtn =
  document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 450){
    scrollTopBtn.style.display = "grid";
  }
  else{
    scrollTopBtn.style.display = "none";
  }

});

scrollTopBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});