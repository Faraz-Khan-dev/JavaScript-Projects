const containerEl=document.querySelector(".container")
const careers=["Youtuber","Web Developer","Freelancer","Student"]
console.log(careers.length);

let careerIndex=0

let characterIndex=0


updateText()
function updateText(){
characterIndex++  
containerEl.innerHTML=`<h1>I am a ${careers[careerIndex].slice(0,characterIndex)}</h1>`
   if(characterIndex === careers[careerIndex].length){
     careerIndex++
     characterIndex=0
}

   if(careerIndex=== careers.length){
      careerIndex=0
}

setTimeout(updateText,400)

}




// my practice
// const containerEl=document.querySelector(".container")
// const careers=["Youtuber","Web Developer","Freelancer","Student"]

// let careerIndex=0
// let characterIndex=0

// updateText()
// function updateText(){
// characterIndex ++   
// containerEl.innerHTML=`I am a ${careers[careerIndex].slice(0,characterIndex)}`

// if(characterIndex === careers[careerIndex].length){
// careerIndex++
// characterIndex=0
// }
// if(careerIndex===careers.length){
// careerIndex=0
//

// }
// setTimeout(updateText,400)
// }

























