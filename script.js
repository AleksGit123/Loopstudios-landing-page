"use strict"

// burger menu
let burgerMenu = document.querySelector(".burger__menu");
let dropdownMenu = document.querySelector(".dropdown__menu");

burgerMenu.addEventListener("click", () => {
    dropdownMenu.classList.toggle("active");
    burgerMenu.classList.toggle("open");
    
})
let articleDiv = document.querySelector(".article__div");
let backgroundImages = {
    1:"./images/desktop/image-deep-earth.jpg",
    2:"./images/desktop/image-night-arcade.jpg",
    3:"./images/desktop/image-soccer-team.jpg",
    4:"./images/desktop/image-grid.jpg",
    5:"./images/desktop/image-from-above.jpg",
    6:"./images/desktop/image-pocket-borealis.jpg",
    7:"./images/desktop/image-curiosity.jpg",
    8:"./images/desktop/image-fisheye.jpg"
}

let articleText = {
    1:"DEEP\nEARTH",
    2:"NIGHT\nARCADE",
    3:"SOCER\nTEAM VR",
    4:"THE\nGRID",
    5:"FROM UP\nABOVE VR",
    6:"POCKET\nBOREALIS",
    7:"THE\nCURIOSITY",
    8:"MAKE IT\nFISHEYE"
}


let createArticle = () =>{
    for(let i = 1;i <= 8;i++){
        let article = document.createElement("article");
        let articleH3 = document.createElement("h3");

        // set classes
        article.setAttribute("class",`article a${i}`)
        articleH3.setAttribute("class",`article__text text${i}`)
        // seting styles
        article.style.backgroundImage = `url(${backgroundImages[i]})`;
        article.style.gridArea = `article${i}`;
        
        // append article text
        articleH3.textContent = articleText[i];
        article.appendChild(articleH3);
        articleDiv.appendChild(article);
    }
}

createArticle()