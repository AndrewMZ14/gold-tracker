//Generic function to send response 
export function sendResponse(res,content, statusCode, contentType){
    res.setHeader('Content-Type', contentType)
    res.statusCode = statusCode
    res.end(content)
}