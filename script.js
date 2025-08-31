
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.querySelector('.hamburger-menu');
  const nav = document.querySelector('.navbar nav');


  // toggle function
  function toggleMenu() {
    const isOpen = nav.classList.toggle('active'); // nav open/close
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.classList.toggle('menu-open', isOpen);
  }

  hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    toggleMenu();
  });

  // Clicking on links within the menu closes the menu
  const links = nav.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', function () {
      nav.classList.remove('active');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && !hamburger.contains(e.target) && nav.classList.contains('active')) {
      nav.classList.remove('active');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }
  });



  // If the window is resized (switching to the desktop), close the menu
  window.addEventListener('resize', function () {
    if (window.innerWidth > 576 && nav.classList.contains('active')) {
      nav.classList.remove('active');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }
  });
});

const buttons = document.querySelectorAll('.tab-btn');
const titleText = document.getElementById('titleText');
const mainText = document.getElementById('mainText');
const mainImage = document.getElementById('mainImage');
const schedule1 = document.getElementById('schedule1');
const schedule2 = document.getElementById('schedule2');
const schedule3 = document.getElementById('schedule3');

const contentData = {
  yoga: {
    title: "Why are your Yoga?",
    text: "Yoga helps improve flexibility, balance, and peace of mind. It’s a perfect blend of body and soul training.",
    image: "images/yoga.jpg",
    schedule: [
      "Saturday–Sunday: 8:00am – 10:00am",
      "Monday–Tuesday: 10:00am – 12:00pm",
      "Wednesday–Friday: 3:00pm – 6:00pm"
    ]
  },
  group: {
    title: "Why choose Group Classes?",
    text: "Group workouts build motivation, teamwork, and help you push your limits with others.",
    image: "images/group.webp",
    schedule: [
      "Monday–Friday: 6:00pm – 8:00pm",
      "Saturday: 10:00am – 12:00pm"
    ]
  },
  solo: {
    title: "Why are Solo Workouts?",
    text: "Solo training allows you to focus individually on your goals, with personal trainer support if needed.",
    image: "images/solo.jpg",
    schedule: [
      "Flexible hours: Book your time slot",
      "Custom plan available"
    ]
  },
  stretching: {
    title: "Why Stretching is Important?",
    text: "Stretching improves muscle flexibility, prevents injury, and enhances recovery after intense workouts.",
    image: "images/stret.webp",
    schedule: [
      "Everyday: 7:00am – 7:30am",
      "Evening: 8:00pm – 8:30pm"
    ]
  }
};

function updateContent(contentKey) {
  const data = contentData[contentKey];

  // fade-out 
  titleText.classList.add('fade-out');
  mainText.classList.add('fade-out');
  mainImage.classList.add('fade-out');

  setTimeout(() => {
    titleText.textContent = data.title;
    mainText.textContent = data.text;
    mainImage.src = data.image;

    const schedules = [schedule1, schedule2, schedule3];
    schedules.forEach((li, index) => {
      if (data.schedule[index]) {
        li.textContent = data.schedule[index];
        li.style.display = 'list-item';
      } else {
        li.style.display = 'none';
      }
    });

    // fade-in 
    titleText.classList.remove('fade-out');
    mainText.classList.remove('fade-out');
    mainImage.classList.remove('fade-out');
    titleText.classList.add('fade-in');
    mainText.classList.add('fade-in');
    mainImage.classList.add('fade-in');
  }, 300);
}

function setActiveButton(activeButton) {
  buttons.forEach(button => button.classList.remove('active'));
  activeButton.classList.add('active');
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const key = button.id.replace('Btn', '').toLowerCase();
    updateContent(key);
    setActiveButton(button);
  });
});

// Once the page loads, Yoga will begin.
document.addEventListener('DOMContentLoaded', () => {
  updateContent('yoga');
});


// ----------------------------------------------------------------------------------------------------

const heightInput = document.getElementById('heightInput');
const weightInput = document.getElementById('weightInput');
const indicator = document.getElementById('indicator');
const bmiImage = document.querySelector('.bmi-image');

function calculateAndMoveIndicator() {
  const heightCm = parseFloat(heightInput.value);
  const weightKg = parseFloat(weightInput.value);

  if (isNaN(heightCm) || isNaN(weightKg) || heightCm <= 0 || weightKg <= 0) {
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  let position = 0;
  const imageWidth = bmiImage.offsetWidth;
  const segmentWidth = imageWidth / 5;

  if (bmi < 18.5) {
    position = segmentWidth * 0.5;
  } else if (bmi >= 18.5 && bmi < 25) {
    position = segmentWidth * 1.5;
  } else if (bmi >= 25 && bmi < 30) {
    position = segmentWidth * 2.5;
  } else if (bmi >= 30 && bmi < 35) {
    position = segmentWidth * 3.5;
  } else {
    position = segmentWidth * 4.5;
  }

  indicator.style.left = `${position - indicator.offsetWidth / 2}px`;
}

// Update calculation and display when input fields change
heightInput.addEventListener('input', calculateAndMoveIndicator);
weightInput.addEventListener('input', calculateAndMoveIndicator);

// Recalculate the position of the indicator when the page is loaded or resized
window.addEventListener('resize', calculateAndMoveIndicator);

