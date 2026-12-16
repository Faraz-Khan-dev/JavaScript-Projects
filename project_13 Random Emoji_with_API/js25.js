const btnEl=document.querySelector(".btn")
const emojiNameEl=document.querySelector(".emoji-name")

const emoji =[];

async function getEmoji(){   // fetch aur await jb use hoga to async function hi use hoga normal function nahi

   let response = await fetch("https://emoji-api.com/emojis?access_key=6c5aee527963fa8c322f0251305ba422e6754c15")  //ye key value hame emoji-api website se mili hai

   data = await response.json() 
                                     // console.log(data) karenge to hame fetch api se emoji name aur uniocode milega aur b cheezebn milengi lekin hum sirf name aur unicode use karenge

   for(let i=0; i<1500; i++){
    emoji.push({
        emojiName: data[i].character,
        emojiCode: data[i].unicodeName,
    })
   }
   


}

getEmoji()


btnEl.addEventListener("click", ()=>{
     const randomNumber = Math.floor(Math.random() *emoji.length); // hamare emoji ki length 0 se 1500 hai for loop k hisab se isliye 1500 se multiply kiya hai
     btnEl.innerText = emoji[randomNumber].emojiName
     emojiNameEl.innerText = emoji[randomNumber].emojiCode

    })