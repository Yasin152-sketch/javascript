/// method overriding is concept in js explain are here!///

class Animal {
    eat() {
        console.log("the animal is eating...!")
    }
}

class lion extends Animal {
    eat() {
        console.log("the lion is eating...!")
    }
}

let creature =  new Animal()
creature.eat()

let king =  new lion() 
king.eat()




// Parent class
class Payment {
    makePayment(amount) {
        console.log(`₹${amount} का payment process हो रहा है...`);
    }
}

// Child class 1 - Credit Card
class CreditCardPayment extends Payment {
    makePayment(amount) {
        console.log(`Credit Card से ₹${amount} का भुगतान हो रहा है।`);
        console.log("OTP verify हो रहा है...");
        console.log("Credit Card transaction complete ✅");
    }
}

// Child class 2 - PayPal
class PayPalPayment extends Payment {
    makePayment(amount) {
        console.log(`PayPal से ₹${amount} का भुगतान हो रहा है।`);
        console.log("PayPal account से login किया जा रहा है...");
        console.log("PayPal transaction complete ✅");
    }
}

// Child class 3 - UPI
class UPIPayment extends Payment {
    makePayment(amount) {
        console.log(`UPI से ₹${amount} का भुगतान हो रहा है।`);
        console.log("UPI PIN verify हो रहा है...");
        console.log("UPI transaction complete ✅");
    }
}

// अब देखते हैं override method कैसे अलग-अलग काम करता है
const credit = new CreditCardPayment();
const paypal = new PayPalPayment();
const upi = new UPIPayment();

credit.makePayment(1000); // Credit Card से payment
paypal.makePayment(1500); // PayPal से payment
upi.makePayment(500);     // UPI से payment
