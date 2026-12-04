"use strict"


// LISTE MED OBJEKTER DER INDEHOLDER PROPERTIES 
const pulseCore = [
    {
    name:"Graphic Black",
    id:1,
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
    id:2,
    price:1299,
    battery:"10 days",
    color:"grey",
    heartRate:"24/7",
    waterProof:"5 ATM",
    bluetooth:"5.3",
    images:["img/titanium-grey.png","img/titanium-grey-02.png","img/titanium-grey-03.png"]
    },

    {
    name:"Forest Green",
    id:3,
    price:1299,
    battery:"10 days",
    color:"green",
    heartRate:"24/7",
    waterProof:"5 ATM",
    bluetooth:"5.3",
    images:["img/forest-green.png","img/forest-green-02.png","img/forest-green-03.png"]
    },

]

// CONSOLE LOG FOR AT GØRE SIKKER AT JS VIRKER 
console.log(pulseCore);



//----------------- //
// DOM SELEKTION
//----------------- //


// 3 BUTTONS BLACK, GREY, GREEN SAMLET SOM EN CLASS
const colorButtons = document.querySelectorAll(".buttons");

// URETS BILLEDER 
const mainImage = document.getElementById("main-image")
const secondImage = document.getElementById("second-image")
const thirdImage = document.getElementById("third-image")

// URETS NAVN 
const textColor = document.getElementById("name-watch")


function updateWatch(watch) {           // watch.images = dot notation
    mainImage.src = watch.images[0];    // [0] =  index(man starter altid med 0 som første)
    secondImage.src = watch.images[1];
    thirdImage.src = watch.images[2];
    textColor.textContent = watch.name;
}


// forEach GENNEMGÅR ALLE TRE KNAPPER 
colorButtons.forEach((item, index) =>
{ 
// ITEM ER VORES TRE BUTTONS - TILFØJER CLICK FUNKTION 
item.addEventListener("click",() => {
updateWatch(pulseCore[index]);});

});


// => er det samme som function (alternativ måde at skrive function på )

// (item, index) => - MED ARROW
// function (item, index) - UDEN ARROW
