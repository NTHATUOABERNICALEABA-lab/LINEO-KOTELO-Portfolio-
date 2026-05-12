document.addEventListener("DOMContentLoaded", function() {

// LOADER
window.onload = function(){
document.getElementById("loader").style.display = "none";
}

// SLIDER
let images = [
"lineo1.jpg",
"lineo2.jpg",
"lineo3.jpg",
"lineo4.jpg",
"lineo5.jpg",
"lineo6.jpg",
"lineo7.jpg",
"lineo8.jpg"
];

let index = 0;
let img = document.getElementById("slide");

setInterval(() => {

index = (index + 1) % images.length;

img.style.opacity = 0;

setTimeout(() => {

img.src = images[index];
img.style.opacity = 1;

}, 400);

}, 3000);


// FOLLOWERS COUNTER
function animateCount(id, target){

let count = 0;

let interval = setInterval(() => {

count += Math.ceil(target / 100);

if(count >= target){

count = target;
clearInterval(interval);

}

document.getElementById(id).innerText =
count.toLocaleString() + "+";

}, 20);

}

animateCount("fb",154000);
animateCount("backup",61000);
animateCount("tt",30000);


// PRICING
let priceMap = {

"Page Promotion (250 Followers)": "R150",
"Page Promotion (500 Followers)": "R300",
"Page Promotion (1000 Followers)": "R550",

"Photo Ads (5 Days)": "R200",
"Photo Ads (20 Days)": "R600",

"Video Promo": "R1200",
"Custom Video": "R400",
"On-location Vlog": "R2000",
"Travel Shoot": "From R2500"
};

let serviceSelect =
document.getElementById("service");

let priceDisplay =
document.getElementById("priceDisplay");

serviceSelect.addEventListener("change", () => {

let selected = serviceSelect.value;

let price =
priceMap[selected] || "Negotiable";

priceDisplay.innerHTML =
`Price: <b>${price}</b>`;

});


// BOOKING
document.getElementById("bookingForm")
.addEventListener("submit", function(e){

e.preventDefault();

let name =
document.getElementById("name").value;

let service =
document.getElementById("service").value;

let date =
document.getElementById("date").value;

let method =
document.getElementById("contactMethod").value;

let price =
priceMap[service] || "Negotiable";

let bookingID =
"LK-" + Math.floor(Math.random()*100000);

let message = `Hello Lineo, I would like to book:

Booking ID: ${bookingID}

Name: ${name}

Service: ${service}

Price: ${price}

Date: ${date}`;

let encoded =
encodeURIComponent(message);

// POPUP
let popup =
document.getElementById("popup");

popup.style.display = "block";

setTimeout(() => {

popup.style.display = "none";

}, 3000);


// WHATSAPP
if(method === "whatsapp"){

let phone = "26656514071";

window.open(
`https://wa.me/${phone}?text=${encoded}`,
"_blank"
);

}

// CALL
else if(method === "call"){

window.location.href = "tel:57452869";

}

// EMAIL
else if(method === "email"){

window.location.href =
`mailto:kotelolineo91@gmail.com?subject=Booking Request&body=${encoded}`;

}

});

});