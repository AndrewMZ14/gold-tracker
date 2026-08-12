
//holds extension and Content-Type pairs
const MIME_TYPES = {
  // Text and web layouts
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.xml': 'application/xml',

  // Images
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',

}

//function to return matching Content-Type from file extention
export function getContentType(ext){
    return MIME_TYPES[ext] || 'application/octet-stream'
}