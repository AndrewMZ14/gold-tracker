import path from 'node:path'
import fs from 'fs/promises'
import { getContentType } from './getContentType.js'

//returns the actual file and its content type
export async function getFileAndPath(baseDir, file){
    const pathToFile = path.join(baseDir, 'public', file)
    const fileContent = await fs.readFile(pathToFile)
    const ext = path.extname(pathToFile)
    const contentType = getContentType(ext)

    return { fileContent: fileContent, contentType: contentType}
}