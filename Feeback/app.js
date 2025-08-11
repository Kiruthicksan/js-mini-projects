const ratings  = document.querySelectorAll('.rating');
const panel = document.querySelector('#panel')
const sendBtn = document.querySelector('.btn')

let selectedRating = "Satisfied"


ratings.forEach(rating => {
    rating.addEventListener('click', () => {
    removeActive()
    
    rating.classList.add('active')
    selectedRating =  rating.querySelector('small').innerText
    })
})

function removeActive(){
    ratings.forEach(rating => {
        rating.classList.remove('active')
    })
}


sendBtn.addEventListener('click', () => {
    panel.innerHTML = `
    <i class = "heart"> ❤️</i>
    <strong> Thank you </strong>
    <br>
    <p> Feedback: ${selectedRating}</p>
    <p>We'll use your feeeback to improve our service</p>
    `
})