const PopupBtn = document.querySelector("body > button");
const Popup = document.querySelector("body > div")

PopupBtn.addEventListener('click',()=>{
    Popup.classList.add('open');
})