const emoji = document.querySelector('#emoji')

const emojis = ["😀", "😂", "😎", "🥳", "🤯", "😇", "🤡", "👻", "🐱", "🐶", "🦄", "🍕", "🍔", "⚽", "🎮"]

emoji.addEventListener('mouseover', ()=> {
    const randomIndex = Math.floor(Math.random() * emojis.length)
    emoji.innerText = emojis[randomIndex]
})

