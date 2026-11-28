"use strict"
console.log("JS kører");

const pulseCore = [
    {
    id:"black",
    price:1299,
    battery:"10 days",
    color:"black",
    heartRate:"24/7",
    waterProof:"5 ATM",
    bluetooth:"5.3",
    images:["img/graphic-black.png","img/graphic-black-02.png","img/graphic-black-03.png"]
    },

    {
    id:"grey",
    price:1299,
    battery:"10 days",
    color:"black",
    heartRate:"24/7",
    waterProof:"5 ATM",
    bluetooth:"5.3",
    images:["img/titanium-grey.png","img/titanium-grey-02.png","img/titanium-grey-03.png"]
    },

    {
    id:"green",
    price:1299,
    battery:"10 days",
    color:"black",
    heartRate:"24/7",
    waterProof:"5 ATM",
    bluetooth:"5.3",
    images:["img/forest-green.png","img/forest-green-02.png","img/forest-green-03.png"]
    },

]

console.log(pulseCore);







const buttonBlack = document.getElementById("color-option-black")
const buttonGrey = document.getElementById("color-option-grey")
const buttonGreen = document.getElementById("color-option-green")


const mainImage = document.getElementById("main-image")
const secondImage =document.getElementById("second-image")
const thirdImage =document.getElementById("third-image")


buttonBlack.addEventListener("click",function(urObj) {
console.log("black blev clicked");
mainImage.src = "img/graphic-black.png"
secondImage.src = "img/graphic-black-02.png"
thirdImage.src = "img/graphic-black-03.png"
secondImages.src = ["img/graphic-black-02.png","img/graphic-black-"]
});


buttonGrey.addEventListener("click",function(urObj) {
console.log("grey blev clicked");
mainImage.src = "img/titanium-grey.png"
secondImage.src = "img/titanium-grey-02.png"
thirdImage.src = "img/titanium-grey-03.png"
});

buttonGreen.addEventListener("click",function(urObj) {
console.log("grey blev clicked");
mainImage.src = "img/forest-green.png"
secondImage.src = "img/forest-green-02.png"
thirdImage.src = "img/forest-green-03.png"
});




console.log(buttonBlack);
console.log(buttonGrey);
console.log(buttonGreen);