import 'dotenv/config';
import {app} from "../backend/app.js"
import connectDB from "../backend/db/index.js"
import dns from "dns"

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])


connectDB()
.then(()=>{
    app.listen(process.env.PORT || 5000,()=>{
        console.log(`server running at port ${process.env.PORT}`);
    })
})
.catch((error)=>{
    console.log(`server not running!`);
})