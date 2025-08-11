const buttons = document.querySelectorAll('.btn')

const body = document.querySelector('body')

buttons.forEach(button => {
    button.addEventListener('click', ()=> {
        let color = button.value 
        changeBackgroundColor(color)
    })
})

function changeBackgroundColor(color){
    
    body.className = ""
    body.classList.add(color)

    
}


