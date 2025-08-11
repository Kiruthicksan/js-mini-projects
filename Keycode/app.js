const key = document.getElementById('key')
const keyCode = document.getElementById('key-code')
const code = document.getElementById('code')

window.addEventListener("keydown", (e) => {
    e.preventDefault()

    key.textContent = `Key: ${e.key === ' ' ? 'space' : e.key}`
    keyCode.textContent = `KeyCode: ${e.keyCode}`
    code.textContent = `Code: ${e.code}`
})