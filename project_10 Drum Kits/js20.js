const kits=["crash","kick","snare","tom"]
const containerEl=document.querySelector(".container")

kits.forEach(kit=>{
    const btnEl = document.createElement("button");
    btnEl.classList.add("btn")
    btnEl.innerText = kit            // kit yaha per 4 bar chale ga QK kits(array) me 4 elements hai


     if(kit.slice(0,1) == "k")       // OR  if (kit === "kick")      
        {
      btnEl.style.backgroundImage = "url(images/" + kit + ".webp)"   
      }
      else{ 
    btnEl.style.backgroundImage = "url(images/" + kit + ".png)"
     }

    
    containerEl.appendChild(btnEl)
    const audioEl=document.createElement("audio")
    audioEl.src = "sounds/" + kit + ".mp3"
    containerEl.appendChild(audioEl)
    btnEl.addEventListener("click", ()=>{
        audioEl.play()
    });
    window.addEventListener("keydown", (event)=>{
        if(event.key == kit.slice(0,1)){
            audioEl.play()
            btnEl.style.transform= "scale(.9)"       //animation hoga jub keyword press karenge
            setTimeout(()=>{
                btnEl.style.transform= "scale(1)"    // animation reverse hojaega apni asal halat me ajaega 
            },100)
        }
    })
})