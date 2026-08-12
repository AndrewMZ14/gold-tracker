import { goldPrices } from "./getPrice.js"

//Uses Server-Sent Events to update prices

export function sendPrice(res){
    res.setHeader("Content-Type", "text/event-stream")
                    res.setHeader("Cache-Control", "no-cache")
                    res.setHeader("Connection", "keep-alive")
                    const intervalID = setInterval(() => {               
                    res.write(`data: ${JSON.stringify(goldPrices())}\n\n`)
                }, 2500)
    
                res.on('close', () => {
                    clearInterval(intervalID)
                    res.end()
                })
}