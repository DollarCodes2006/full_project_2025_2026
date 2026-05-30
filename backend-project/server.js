const express= require('express')
const cors= require('cors')
const packageRouter = require('./router/Package')
const carRouter = require('./router/Car')
const serviceRouter = require('./router/ServicePackage')
const paymentRouter = require('./router/Payment')
const authRouter = require('./router/auth')
const session = require('express-session')
const reportRouter = require('./router/report')
const port =7000
const app = express()


//middleware 

app.use(express.json())
app.use(cors({
    origin: true,
    credentials: true
}));


app.use(
    session({
        secret:"my_secret",
        resave:false,
        saveUninitialized:false
    })
)

app.use(packageRouter)
app.use(carRouter)
app.use(serviceRouter)
app.use(paymentRouter)
app.use(authRouter)
app.use(reportRouter)


app.listen(port, ()=>{
    console.log(`express is running port:${port}`)
})