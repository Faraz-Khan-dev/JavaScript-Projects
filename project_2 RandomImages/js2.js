const imgEl=document.querySelector(".img-container")

const btnEl=document.querySelector(".btn")
let imgNumber=10;
btnEl.addEventListener("click", function(){
  
    addNewImages()
})


function addNewImages(){
for (let i = 0; i < imgNumber; i++) {
    const newImg=document.createElement("img")
    newImg.src=`https://picsum.photos/300?random=${Math.floor(Math.random()*2000)}`
    imgEl.appendChild(newImg)
    
}

}


