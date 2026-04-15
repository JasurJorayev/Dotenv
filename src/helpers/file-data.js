import {readFile , writeFile} from "node:fs/promises"
import {join} from "node:path"

const fileName=join(process.cwd(),"data/users.json")

export async function getData(){
    try{
        const users=await readFile(fileName,`utf-8`)
        return JSON.parse(users)
    }catch(error){
        console.error(`Error is on getData : ${error.message}`)
    }
}

export async function setData(data){
    try{
        await writeFile(fileName,JSON.stringify(data,null,2))
    }catch(error){
        console.error(`Error is on setData : ${error.message}`)
    }
}