require('dotenv').config()
const port = 3000
const { json } = process.env.PORT || require('body-parser');

const cors = require('cors');
const express = require('express')
const app = express()
const path = require('path');
app.use(express.json())
app.use(express.static(path.join(__dirname, 'static')))
app.use(cors({
    origin: '*'
}));
app.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'index.html'))
})
app.post('/', async (req, res) => {
    try {
        console.log(req.body.city)
        var url = `http://api.openweathermap.org/data/2.5/weather?q=${req.body.city}&units=metric&lang=hi&appid=${process.env.API}`
        var out
        try {
            const response = await fetch(url)
            const text = await response.text()
            let body
            try {
                body = JSON.parse(text)
            } catch (err) {
                console.log(url, err, text)
                console.log(err)
                res.send(err)
                return
            }
            console.log(url, null, body)
            console.log(body)
            res.send(body)
        } catch (err) {
            console.log(url, err, undefined)
            console.log(err)
            res.send(err)
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({ res: "Something went wrong!" })
    }
})

app.listen(port, () => {
    console.log(`http://localhost:${port}`)
})