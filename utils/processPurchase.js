import { sendResponse } from "./sendResponse.js"
import { purchaseEventEmitter } from "../events/purchaseEvent.js"
import { logPurchase } from "./logPurchase.js"

//function to process the users investment
export async function processPurchase(req, res){
    //Converting the buffer stream to an ordinary JSON object
    const bodyChunks = []
    
    for await(const chunk of req){
            bodyChunks.push(chunk)
    }
    
    const rawBody = Buffer.concat(bodyChunks).toString()
    const body = JSON.parse(rawBody)
    const goldSold = body.purchaseAmount / body.currentPrice
    const currentDate = new Date().toLocaleString()
    logPurchase(currentDate, body.currentPrice, body.purchaseAmount, goldSold)

    const resContent = JSON.stringify({"success":`invested amount K${body.purchaseAmount} at K${body.currentPrice} / oz`,
                                        purchaseAmount: body.purchaseAmount,
                                        currentPrice: body.currentPrice,
                                        goldSold: goldSold})
    sendResponse(res, resContent , 200, 'application/json')
}