// VARIABLES
let yarnColors = ["Pink", "White", "Lavender", "Mint", "Sky Blue"]; // array
let favoriteStitch = "Double Crochet";
let isShopOpen = true; // boolean

// FUNCTION
function greetVisitor(name) {
    return `Hello ${name}! Welcome to Moraa's Crochet Page 🧶✨`;
}

// Calling the function and showing the greeting
let userName = prompt("What’s your name?");
if (userName) {
    alert(greetVisitor(userName));
}

// CONDITIONAL
if (isShopOpen) {
    console.log("Our crochet shop is open! Browse and enjoy 🛒");
} else {
    console.log("Sorry, we’re closed. Come back tomorrow!");
}

// LOOP → Display available yarn colors in the console
console.log("Available yarn colors:");
for (let i = 0; i < yarnColors.length; i++) {
    console.log(`- ${yarnColors[i]}`);
}

// DOM MANIPULATION → Create list of yarn colors
let colorsList = document.createElement("ul");
yarnColors.forEach(color => {
    let li = document.createElement("li");
    li.textContent = color;
    colorsList.appendChild(li);
});
document.getElementById("yarn-section").appendChild(colorsList);

// EVENT LISTENER → Theme toggle
document.getElementById("theme-btn").addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    alert("Theme switched! 🌓");
});

// NEW INTERACTIVE FEATURE → Counter
let count = 0;
document.getElementById("count-btn").addEventListener("click", function () {
    count++;
    document.getElementById("count-display").textContent = count;
});

// NEW INTERACTIVE FEATURE → Form Validation
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent refresh

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    if (name === "") {
        alert("Name is required!");
        return;
    }
    if (email === "" || !email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Form submitted successfully ✅");
});

// NEW EVENT HANDLING → Mouseover
document.getElementById("hover-box").addEventListener("mouseover", function () {
    this.textContent = "Yay 🎉 Thanks for hovering!";
});
