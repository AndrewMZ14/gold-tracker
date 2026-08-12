let price = 2000.00

//keep generated numbers to 2 decimal places 
const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
})

//increase or decrease gold price
export function goldPrices(){
    const randInt = Math.random()
    if(randInt > 0.5){
        price += randInt
        return formatter.format(price)
    }
    else{
        price -= randInt
        return formatter.format(price)
    }
}

