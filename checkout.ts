import {calculateDiscount} from "./pricing";
import {taxRate} from "./pricing";
let totalPrice=5000;
function calculatePrice(totalPrice:number):void{
    let discount:number=calculateDiscount(totalPrice,20)
    let final:number=totalPrice-discount+taxRate;
    console.log(final)
}
calculatePrice(5000)