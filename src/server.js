import express from 'express'

const START_SERVER = () => {
    const app = express()

    //allow use req, res
    app.use(express.json())
    //call routes
    app.get()
}