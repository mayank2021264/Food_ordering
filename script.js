/*UI COULD HAVE BEEN MADE BETTER, BUT SINCE THIS PROJECT WAS MORE FOCUSED ON PROMISES, I HAVE KEPT THE UI VERY BASIC AND HAVEN'T MADE IT VERY FLEXIBLE FOR SMALLER SCREENS */


let menu = document.querySelector('.menu');
let order = [];

function getMenu(){
    return fetch("https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json")
    .then((response) => response.json())
    .then((data) => {
        // Process the fetched data
        console.log(data);
        data.forEach(element => {
            const card = document.createElement('div');
            card.classList.add("card");

            card.innerHTML = `
                <img src="./assets/burger.jpg" alt="item image">
                <div class="card-content">
                    <span>
                        <h3>${element.name}</h3>
                        <p>Price: $${element.price} </p>
                    </span>
                    <button>Add</button>
                </div>
            `;

            menu.appendChild(card);
        });
        return data;
    });
}

function TakeOrder(obj) {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            for(let i=0;i<3;i++){
                let index = Math.floor(Math.random() * obj.length);
                //console.log(index);
                order.push(obj[index]);
            }
            console.log("order given: ", order);
            resolve(order);
        },2500);
    })
}

function OrderPrep(obj){
    return new Promise ((resolve,reject) => {
        setTimeout(() => {
            console.log("Your Order is being prepared....");
            console.log("below are your items:", order);
            console.log("Kindly pay the payment");
            resolve({
                order_status: true,
                paid: false
            });
        }, 1500);
    })
}

function PayOrder(orderStatusobj) {
    return new Promise ((resolve,reject) => {
        let total = 0;
        order.forEach(element => {
            total += element.price;
        });
        console.log("Your total for the order is: ",total);
        setTimeout(() => {
            console.log("Payment is being processed...");
            console.log("thankyou for making payment, pls visit again!");
            resolve({
                order_status: true,
                paid: true
            });
        },1000);
    })
}

function Thankyou(paymentObj){
    if(paymentObj.paid) alert("Thank you for dining with us, pls visit again!");
}

getMenu()
.then((data) => TakeOrder(data))
.then((order) => OrderPrep(order))
.then((orderStatusobj) =>PayOrder(orderStatusobj))
.then((paymentObj) => Thankyou(paymentObj))
.catch((error) => {
    console.log(error);
});
