import {createServer} from "http"
import {config} from "dotenv"
import { getData,setData } from "./helpers/file-data.js"

config()

const port=process.env.PORT || 3001     

const server = createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/users' && req.method === 'GET') {
        const data = await getData();
        return res.end(JSON.stringify(data));
    }

    // -----------------------GET-----------------------------


    if (req.url.startsWith('/users/') && req.method === 'GET') {
        const id = req.url.split('/')[2];
        const users = await getData();
        const user = users.find(el => el?.id === +id);

        if (!user) {
            res.writeHead(404);
            return res.end(JSON.stringify({ message: `Not found user ${id}` }));
        }
        
        res.writeHead(200);
        return res.end(JSON.stringify(user)); 
    }

    // ------------------------------POST--------------------------------------


    if (req.url === '/users' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
             body += chunk
        });
           req.on('end',async ()=>{
            const users=await getData()
            const newUser={
                id:users.length ? users.at(-1).id+1 : 1,
                ...JSON.parse(body)
            }
            users.push(newUser)
            await setData(users)
            res.writeHead(201)
            return res.end(JSON.stringify(newUser))
           })
        }

    // -----------------------------------PUT---------------------------------------------------
    if (req.url.startsWith('/users/') && req.method === 'PUT') {
        const id = req.url.split('/')[2];
        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
            const users = await getData();
            const index = users.findIndex(el => el?.id === +id);

            if (index === -1) {
                res.writeHead(404);
                return res.end(JSON.stringify({ message: `Not found id ${id}` }));
            }

            users[index] = { id: +id, ...JSON.parse(body) };
            await setData(users);
            res.writeHead(200);
            return res.end(JSON.stringify(users[index]));
        });
    }

//-------------------------------DELETE---------------------------

        if(req.url.startsWith('/users/') && req.method==='DELETE'){
            const id=req.url.split('/')[2];
            const users = await getData()
            const index = users.findIndex(el=>el?.id===+id)
            if(index===-1){
                res.writeHead(404);
                return res.end(JSON.stringify({
                    message:`Not found id ${id}`
                }))
            }
            users.splice(index,1)
            await setData(users)
            res.writeHead(200)
            return res.end(JSON.stringify({}))
        }
});
server.listen(port, ()=>{
    console.log(`${port} ishga tushdi`);
})