const express = require("express")
const cors = require("cors")
const router = require("./routes")

const app = express()

app.use(cors())

app.use(router)

const PORT = process.env.PORT || 8080
app.listen(PORT, () => console.log(`Server listening on https://localhost:${PORT}`))