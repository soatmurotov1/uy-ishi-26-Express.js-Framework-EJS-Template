import express from "express"
import books from "./database.js"

const app = express()


app.use(express.json())



app.get("/books", (req, res) => {
    res.json(books)

})

app.get("/books/:id", (req, res) => {
    const id = req.params.id
    const book = books.find(book => book.id == id)


    if(!book) {
        return res.status(404).json({ message: "Book not found"})
    }
    res.json(book)

})

app.post("/books", (req, res) => {
    const { title, author, year } = req.body

    if(!title || !author || !year) {
        return res.status(400).json({ message: "Title, author, year not empty"})

    }
    const newBook = {
        id: books.length + 1,
        title, 
        author,
        year

    }
    books.push(newBook)
    res.status(201).json(newBook)
})

app.put("/books/:id", (req, res) => {
    const id = Number(req.params.id)
    const book = books.find(book => book.id == id)

    
    if(!book) {
        return res.status(404).json({ message: "Book id not found"})
    }

    const { title, author, year } = req.body

    if(title) {
        book.title = title
    }
    if(author) {
        book.author = author
    }
    if(year) {
        book.year = year
    }


    res.json(book)
})

app.delete("/books/:id", (req, res) => {
    const id = req.params.id
    const find = books.findIndex(book => book.id == id)

    if(find == -1) {
        return res.status(404).json({ message: "Book not found"})
    }

    const del = books.splice(find, 1)
    res.json({ message: "Book delated"})
})

app.listen(3000, () => {
    console.log("Server running is port 3000");
    
})