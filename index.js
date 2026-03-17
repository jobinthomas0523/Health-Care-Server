//1. Import json Server

const jsonServer = require('json-server')

//2. Create an app using json server

const healthcareServer = jsonServer.create()

//3. Creating a router for your json server

const router = jsonServer.router('db.json')

//4. Creating  a middleware used for parsing

const middleware = jsonServer.defaults()

//5. define port

const PORT = 4000

//6 
healthcareServer.use(middleware)
healthcareServer.use(router)

//7 

healthcareServer.listen(PORT,()=>{
    console.log("Health Care server running on th port",PORT);
    
})