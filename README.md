#  Sport Center Website

This project is a **fitness center promotional website** built with HTML, CSS, and JavaScript. It is fully **responsive** and optimized for mobile devices. 

---
## 🔗 Live Demo
You can check the live version of this project here: [Live Site](https://tiny-selkie-bc63c7.netlify.app/)

##  Features

- **Navbar (Hamburger Menu)**
  - On desktop, navigation links and the "Join Us" button are visible.
  - On smaller screens (≤576px), the navbar collapses into a hamburger menu.
  - The menu opens/closes on click, closes when clicking outside, and also closes when a link is selected.

- **Hero Section**
  - Contains logo, title, description, and call-to-action buttons.
  - Uses a background overlay for better text contrast.
  - Font sizes are adjusted for mobile.

- **Stats Section**
  - Displays statistics such as classes, workout hours, and happy clients.
  - Horizontal layout on desktop, vertical stacking on mobile.

- **Classes Section**
  - Four categories: Yoga, Group, Solo, and Stretching.
  - Content (title, description, image, and schedule) dynamically changes when switching tabs.
  - On mobile, text and images stack vertically.

- **BMI Calculator**
  - Users can input height and weight to calculate BMI.
  - A visual indicator moves across a BMI chart to show the result.
  - Mobile layout switches to a vertical format.

- **Trainers Section**
  - Trainer cards with images, names, and specialties.
  - Includes hover animations (corner bar and corner simple effects).
  - On mobile, cards are stacked vertically.

- **Products Section**
  - Product cards with image, price, and "Add to Cart" button.
  - Products align in a grid on desktop, stack vertically on mobile.
  - Image heights are reduced for small screens.

- **Review Section**
  - Customer reviews displayed in card layout.
  - Cards align horizontally on desktop, vertically on mobile.

- **Contact Section**
  - Contact information, appointment form, and Google Maps integration.
  - Side-by-side layout on desktop, stacked layout on mobile.

- **Footer**
  - Includes logo, description, and links.
  - Layout switches to column format on mobile.

---

##  CSS Structure

- **Variables (root)**
  - `--main-colour`: #3656ff  
  - `--button-colour`: #355592  
  - `--main-background-colour`: #eaf1f9  

- **Flexbox & Grid**
  - Major sections use `flexbox` for alignment.
  - `gap` is used to handle spacing.
  - On mobile, `flex-direction` switches to `column`.

- **Responsive Design (≤576px)**
  - Navbar turns into a hamburger menu with open/close animation.
  - Card-based sections (`stats`, `trainers`, `products`, `reviews`) are stacked vertically.
  - Images scale to fit the screen using `width: 100%` and `object-fit: cover`.
  - Hero section font sizes are reduced.
  - Footer columns collapse into a single column.
  - `overflow-x: hidden` prevents horizontal scrolling.

---

##  Technologies Used

- **HTML5** → Page structure  
- **CSS3** → Styling, responsive layout, and animations  
- **JavaScript (Vanilla JS)** → Interactivity (hamburger menu, BMI calculator, dynamic tabs)  

---

## 📂 Project Structure
```
/project-root
│── index.html # Main HTML file
│── style.css # CSS stylesheet
│── script.js # JavaScript functionality
│── /images # Project images
│── README.md # Project documentation (this file)
```

## Responsive Features

- Navbar collapses into a hamburger menu.
- Hero section typography scales down on smaller devices.
- Cards (stats, trainers, products, reviews) stack vertically.
- Images automatically resize to fit the screen.
- Footer content is stacked instead of side-by-side.

## Future Improvements

- Add cart functionality for products.
- Connect the contact form to a backend service.
- Create additional pages (blog, trainer details, pricing plans).
  

## 📸 Screenshots

### Home View  
![Home Screenshot](images/screenshots/home.png)

### Classes View  
![Classes Section](images/screenshots/classes.png)

### BMI Calculator  
![BMI Calculator](images/screenshots/BMI-Calculator.png)

### Trainers View  
![Trainers](images/screenshots/Trainers.png)

### Review View  
![Review](images/screenshots/review.png)

### Contact View  
![Contact](images/screenshots/contact.png)

### Mobile View (Navbar Close)  
![Mobile Navbar1](images/screenshots/mobile1.png)

### Mobile View (Navbar Open)  
![Mobile Navbar2](images/screenshots/mobile2.png)



