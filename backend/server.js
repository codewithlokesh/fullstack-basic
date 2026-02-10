import express from "express"
import 'dotenv/config' //without these .env varialbes won't work.
const app = express();

const port = process.env.PORT || 3000;

app.get('/', (req, res)=>{
    res.send("route page")
})

app.get('/api/jokes', (req, res)=>{
    const jokes = [
        {
            id: 1,
            title :"First ",
            content: "This is not a joke"
        },
        {
            id: 2,
            title :"Second ",
            content: "But This is a joke"
        },
        {
            id: 3,
            title :"Third ",
            content: "I'm trying to write a joke"
        },
        {
            id: 4,
            title :"Fourth ",
            content: "Joke could be anything."
        },
    ]
    res.send(jokes)
})
app.listen(port, ()=>{
    console.log(`Server listening on Port: ${port}`);  
})
// console.log(process.env.PORT);
// console.log(process.env.PASSWORD);
