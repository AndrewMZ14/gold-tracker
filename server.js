import http from 'node:http'
import path from 'node:path'
import fs from 'fs/promises'
import { getContentType } from './utils/getContentType.js'
import { sendResponse } from './utils/sendResponse.js'
import { getFileAndPath } from './utils/getFileAndPath.js'
import { goldPrices } from './utils/getPrice.js'
import { sendPrice } from './utils/sendPrice.js'
import { processPurchase } from './utils/processPurchase.js'

const PORT = 8000
//Gretting the directory for the server file
const baseDir = import.meta.dirname

const server = http.createServer(async (req,res) => {
    const { pathname } = new URL(req.url, `http://${req.headers.host}`)
    try{
        //Defining home url
        
        if(req.method === 'GET'){
            
            if(pathname === '/prices'){
                sendPrice(res)
            return
        
            }

            const file = req.url === '/' ? 'index.html' : req.url
            const {fileContent, contentType} = await getFileAndPath(baseDir, file)
            sendResponse(res, fileContent, 200, contentType)
        }
        else if(req.method === 'POST' && pathname === '/buy'){
            processPurchase(req, res)
        }
    }
    catch(err){
        const {fileContent, contentType} = await getFileAndPath(baseDir, '404.html')
        console.log(err)
        sendResponse(res, fileContent, 404, contentType)
    }
})

server.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`)
})