const TOKEN="8710825122:AAG9UoP8dJ4hGldYRfl42zgsL99WHDwdL8g"
const CHAT_ID="8372481440"

document
.getElementById("form")
.addEventListener("submit",(e)=>{

e.preventDefault()

let name=
document.getElementById("name").value

let surname=
document.getElementById("surname").value

let phone=
document.getElementById("phone").value

let address=
document.getElementById("address").value

let product=
document.getElementById("product").value


let text=

`Yangi buyurtma

Ism: ${name}

Familiya: ${surname}

Telefon: ${phone}

Manzil: ${address}

Mahsulot: ${product}`


fetch(

`https://api.telegram.org/bot${TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(text)}`

)

.then(()=>{

alert("Buyurtma yuborildi")

})

})