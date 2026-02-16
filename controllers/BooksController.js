const BaseController = require('./BaseController')

class BooksController extends BaseController {
	async getAllBooks() {
		return await this.axiosInstance.get('/BookStore/v1/Books')
	}

	async addBook(userId, tokenAuth, books) {
		return await this.axiosInstance.post(
			'/BookStore/v1/Books',
			{
				userId,
				collectionOfIsbns: books.map((book) => ({ isbn: book.isbn })),
			},
			{
				headers: {
					Authorization: `Bearer ${tokenAuth}`,
					'Content-Type': 'application/json',
				},
			},
		)
	}

	async deleteBook(userId, tokenAuth, books) {
		return await this.axiosInstance.delete('/BookStore/v1/Book', {
			data: {
				userId,
				isbn: books[0].isbn,
			},
			headers: {
				Authorization: `Bearer ${tokenAuth}`,
				'Content-Type': 'application/json',
			},
		})
	}

	async deleteAllBooks(userId, tokenAuth) {
		return await this.axiosInstance.delete(`/BookStore/v1/Books?UserId=${userId}`, {
			data: {
				userId,
			},
			headers: {
				Authorization: `Bearer ${tokenAuth}`,
				'Content-Type': 'application/json',
			},
		})
	}

	async getBookByISBN(isbn) {
		return await this.axiosInstance.get(`/BookStore/v1/Book?ISBN=${isbn}`)
	}

	async updateBook(userId, tokenAuth, book) {
		return await this.axiosInstance.put(
			`/BookStore/v1/Book?ISBN=${book.isbn}`,
			{
				userId,
				isbn: book.isbn,
			},
			{
				headers: {
					Authorization: `Bearer ${tokenAuth}`,
					'Content-Type': 'application/json',
				},
			},
		)
	}
}

module.exports = new BooksController()
