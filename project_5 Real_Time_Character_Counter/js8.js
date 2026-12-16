const textareaEl= document.getElementById("textarea")
const totalChar= document.getElementById("total")
const remainingChar=document.getElementById("remain")

textareaEl.addEventListener("keyup", ()=>{
    updateCounter()
})
updateCounter()

function updateCounter(){
    totalChar.innerText=textareaEl.value.length
    remainingChar.innerText=textareaEl.getAttribute("maxlength")- textareaEl.value.length
    // remainingChar.innerText=textareaEl.getAttribute("maxlength")- totalChar.innerText
}
