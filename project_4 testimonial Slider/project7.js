const testimonials=[
    {
      name:"Anthony",
      photoURL:"https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D",
      text:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis molestiae corrupti cumque quo quis officia cupiditate ipsa sit ipsum incidunt accusamus sunt nisi reiciendis nobis obcaecati?"
    },
    {
      name:"Charles",
      photoURL:"https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D",
      text:"Here you are i'm looking for you for two days and you are here doing some unneccesary things about your future" 
    },
      {
      name:"John Ken",
      photoURL:"https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D",
      text:"Where you have been for two days i was worried about you and you went to picnic with your friends that's simply not acceptable"
    },
]

const imgEL=document.querySelector("img")
const textEl=document.querySelector(".text")
const usernameEl=document.querySelector(".username")

let index=0;

updateTestimonial()

function updateTestimonial (){
    const{name,photoURL,text}=testimonials[index]
    imgEL.src = photoURL
    textEl.innerText = text
    usernameEl.innerText= name
    index++
    if(index == testimonials.length){
        index=0
    }
    setTimeout(()=>{
     updateTestimonial()
    },3000)
}





