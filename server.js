const express = require('express')
const app = express();

app.use(express.json())

let books = [
    {id:1,title:"The Alchemist",author:"Paul Coelho"},
    {id:2,title:"Atomic Habits",author:"James Clear"}
];

// GET all books
app.get('/api/books',(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Books retrived successfully",
        data:books
    });
});

app.get('/api/books/:id',(req,res)=>{
    const book = books.find(b=> b.id === parseInt(req.params.id))
    if(!book){
        return res.status(404).json({
            success:false,
            message:"Book not found"
        })
    }

    res.status(200).json({
        success:true,
        data : book
    })
})


app.post('/api/books',(req,res)=>{
    const {title,author} = req.body;

    if(!title || !author){
        return res.status(400).json({
            success:false,
            message:"Title and author are required"
        });
    }

    const newBook = {
        id:books.length+1,
        title,
        author
    };

    books.push(newBook)

    res.status(201).json({
        success:true,
        message:"Book and successfully",
        data:newBook
    });
})

app.put('/api/books/:id',(req,res)=>{
    const{id} = req.params;
    const {title,author} = req.body;
    const book = books.find(b => b.id === parseInt(id))

    if(!book) {
        return res.status(404).json({
            success:false,
            message: "Book not found"
        })
    }

    book.title = title || book.title;
    book.author = author || book.author;

    res.status(200).json({
        success: true,
        message:"Book update successfully",
        data:book
    })
})

app.delete('/api/books/:id',(req,res)=>{
    const{id} = req.params;
    const bookIndex = books.findIndex(b => b.id === parseInt(id));

    if(bookIndex == -1){
        return res.status(404).json({
            success: false,
            message:"Book not found",
        });
    }

    const deleteBook = books.splice(bookIndex,1)[0];

    res.status(200).json({
        success:true,
        message:"Book deleted successfully",
        data:deleteBook
    })
})

app.use((err,req,res,next)=>{
    res.status(500).json({
        success:false,
        message:"Internal Server Error",
        error:err.message
    })
})

const PORT = process.env.PORT || 3000;
app.listen(PORT,()=> console.log(`Sever running on port ${PORT}`))