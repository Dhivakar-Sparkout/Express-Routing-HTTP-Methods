let books = [
    { id: 1, title: "Rich Dad Poor Dad", author: "Robert kiyosaki" },
    { id: 2, title: "Atomic Habits", author: "James Clear" }
];

// GET all books
exports.getBooks = (req, res) => {
    const { search } = req.query;

    let result = books;

    if (search) {
        result = books.filter(b =>
            b.title.toLowerCase().includes(search.toLowerCase())
        );
    }

    res.status(200).json({
        success: true,
        count: result.length,
        data: result
    });
};

// GET book by ID
exports.getBookById = (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(b => b.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    res.status(200).json({
        success: true,
        data: book
    });
};

// CREATE book
exports.createBook = (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            success: false,
            message: "Title and author are required"
        });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author
    };

    books.push(newBook);

    res.status(201).json({
        success: true,
        data: newBook
    });
};

// UPDATE (PUT)
exports.updateBook = (req, res) => {
    const id = Number(req.params.id);
    const { title, author } = req.body;

    const index = books.findIndex(b => b.id === id);
    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    books[index].title = title || books[index].title;
    books[index].author = author || books[index].author;

    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: books[index]
    });
};

// DELETE
exports.deleteBook = (req, res) => {
    const id = Number(req.params.id);

    const index = books.findIndex(b => b.id === id);
    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    const deletedBook = books.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: deletedBook[0]
    });
};
