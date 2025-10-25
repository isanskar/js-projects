const PopupBtn = document.querySelector("button");
const closeIcon = document.querySelector(".close-icon");
const Popup = document.querySelector(".popup-container")
const overlay = document.querySelector(".overlay")

PopupBtn.addEventListener('click',()=>{
    Popup.classList.add('popup-open');
})

closeIcon.addEventListener('click',()=>{
    Popup.classList.remove('popup-open');
})

overlay.addEventListener('click',()=>{
    Popup.classList.remove('popup-open');
})