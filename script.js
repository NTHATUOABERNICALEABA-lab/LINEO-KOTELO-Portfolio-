document.addEventListener("DOMContentLoaded", function() {

// SLIDER
let images = [
"lineo1.jpg","lineo2.jpg","lineo3.jpg","lineo4.jpg",
"lineo5.jpg","lineo6.jpg","lineo7.jpg","lineo8.jpg"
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


// PRICING
let priceMap = {
"Page Promotion (250 Followers)": "R150",
"Page Promotion (500 Followers)": "R300",
"Page Promotion (1000 Followers)": "R550",
"Photo Ads (5 Days)": "R200",
"Photo Ads (20 Days)": "R600",
"Video Promo": "R1200",
"Custom Video": "R400",
"On-location Vlog": "R1200",
"On-location Promo (Maseru only)": "R600"
};


// BOOKING
document.getElementById("bookingForm").addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value;
let service = document.getElementById("service").value;
let date = document.getElementById("date").value;
let method = document.getElementById("contactMethod").value;

let price = priceMap[service] || "Negotiable";

let message = `Hello Lineo, I would like to book:

Name: ${name}
Service: ${service}
Price: ${price}
Date: ${date}`;

let encoded = encodeURIComponent(message);

// ✅ CORRECT WHATSAPP NUMBER
if(method === "whatsapp"){
    let phone = "26656514071";
    window.open(`https://wa.me/${phone}?text=${encoded}`, "_blank");
}
else if(method === "call"){
    window.location.href = "tel:57452869";
}
else if(method === "email"){
    window.location.href = `mailto:kotelolineo91@gmail.com?subject=Booking Request&body=${encoded}`;
}

});

});