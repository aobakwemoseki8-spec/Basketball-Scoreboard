let scoreHome= document.getElementById("homeId")
let scoreGuest= document.getElementById("guestId")

let home=12
let guest=5

function home1(){
    home+=1
    scoreHome.textContent=home
}

function home2(){
    home+=2
    scoreHome.textContent=home
}

function home3(){
    home+=3
    scoreHome.textContent=home
}

//guest scores
function guest1(){
    guest+=1
    scoreGuest.textContent=guest
}

function guest2(){
    guest+=2
    scoreGuest.textContent=guest
}

function guest3(){
    guest+=3
    scoreGuest.textContent=guest
}