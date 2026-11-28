"use strict"


// LISTE MED OBJEKTER DER INDEHOLDER PROPERTIES 
const pulseCore = [
    {
    name:"Graphic Black",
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
    name:"Titanium Grey",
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
    name:"Forest Green",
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

// CONSOLE LOG FOR AT GØRE SIKKER AT JS VIRKER 
console.log(pulseCore);





// DOM MANIPULATION (HENTER KNAPPER, IMG, OG TEXT FRA HTML)

// 3 BUTTON FARVER SOM JEG BRUGER SOM KNAPPER 
const buttonBlack = document.getElementById("color-option-black")
const buttonGrey = document.getElementById("color-option-grey")
const buttonGreen = document.getElementById("color-option-green")


// URETS BILLEDER 
const mainImage = document.getElementById("main-image")
const secondImage =document.getElementById("second-image")
const thirdImage =document.getElementById("third-image")


// URETS NAVN 
const textColor = document.getElementById("name-watch")




// CLICK FUNKTION FOR BLACK KNAPP 
buttonBlack.addEventListener("click",function(urObj) {
console.log("uret Graphic black blev clicked");
mainImage.src = "img/graphic-black.png"
secondImage.src = "img/graphic-black-02.png"
thirdImage.src = "img/graphic-black-03.png"
textColor.textContent = "Graphic Black";
});

// CLICK FUNKTION FOR GREY KNAPP 
buttonGrey.addEventListener("click",function(urObj) {
console.log("uret Titanium grey blev clicked");
mainImage.src = "img/titanium-grey.png"
secondImage.src = "img/titanium-grey-02.png"
thirdImage.src = "img/titanium-grey-03.png"
textColor.textContent = "Titanium grey";
});


// CLICK FUNKTION FOR GREEN KNAPP 
buttonGreen.addEventListener("click",function(urObj) {
console.log("uret Forest green blev clicked");
mainImage.src = "img/forest-green.png"
secondImage.src = "img/forest-green-02.png"
thirdImage.src = "img/forest-green-03.png"
textColor.textContent = "Forest Green";
});



