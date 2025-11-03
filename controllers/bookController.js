import Book from '../models/Book.js';

export const createBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).send(book);
  } catch (error) {
    res.status(400).send(error);
  }
};

export const calculateFine = async (req, res) => {
  const { bookId, borrowerName } = req.body;
  try {
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).send({ message: 'Book not found' });

    const borrower = book.borrowedBy.find(b => b.name === borrowerName);
    if (!borrower) return res.status(404).send({ message: 'Borrower not found' });

    const currentDate = new Date();
    const dueDate = new Date(borrower.lastDayToReturn);

    if (currentDate > dueDate) {
      const diffDays = Math.ceil((currentDate - dueDate) / (1000 * 60 * 60 * 24));
      borrower.totalFine = diffDays * 10;
      await book.save();
      return res.status(200).send({ totalFine: borrower.totalFine });
    }

    res.status(200).send({ totalFine: 0 });
  } catch (error) {
    res.status(500).send({ message: 'Server error', error });
  }
};
