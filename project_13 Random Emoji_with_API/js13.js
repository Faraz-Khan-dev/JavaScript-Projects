const btnEl=document.querySelector(".btn")
const emojiNameEl=document.querySelector(".emoji-name")

const emoji =[];

async function getEmoji(){   

   let response = await fetch("https://emoji-api.com/emojis?access_key=6c5aee527963fa8c322f0251305ba422e6754c15")  

   data = await response.json() 
                                     

   for(let i=0; i<1500; i++){
    emoji.push({
        emojiName: data[i].character,
        emojiCode: data[i].unicodeName,
    })
   }
   


}

getEmoji()


btnEl.addEventListener("click", ()=>{
     const randomNumber = Math.floor(Math.random() *emoji.length); 
     btnEl.innerText = emoji[randomNumber].emojiName
     emojiNameEl.innerText = emoji[randomNumber].emojiCode

    })