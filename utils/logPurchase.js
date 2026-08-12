import path from 'node:path'
import fs from 'fs/promises'

const baseDir = import.meta.dirname
//log the purchase to a text file
export async function logPurchase(date, currentPrice, purchaseAmount, goldSold){
    console.log(date, currentPrice, purchaseAmount)
    const logString = `${date}, amount paid: K${purchaseAmount}, price per oz: k${currentPrice}, gold sold: ${goldSold} oz \n`
    const pathToFile = path.join(baseDir, '..' ,'logs', 'log.txt')
    await fs.appendFile(pathToFile, logString, 'utf-8')
}