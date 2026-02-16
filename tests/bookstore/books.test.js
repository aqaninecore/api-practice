const axios = require('axios').default
const { users } = require('../../test-data/users')
const BooksController = require('../../controllers/BooksController')
const UserControllers = require('../../controllers/UserControllers')

let books
let tokenAuth
let userId

beforeAll(async () => {
	const responseToken = await UserControllers.generateToken(users.user1.username, users.user1.password)
	tokenAuth = responseToken.data.token
	expect(typeof tokenAuth).toBe('string')

	expect(tokenAuth.length).toBeGreaterThan(0)

	const response = await BooksController.getAllBooks()
	const data = response.data
	books = response.data.books

	console.log('Books:', data)

	expect(response.status).toBe(200)
	expect(Array.isArray(books)).toBe(true)
	expect(books.length).toBeGreaterThan(0)

	const responseLogin = await UserControllers.login(users.user1.username, users.user1.password)
	userId = responseLogin.data.userId

	console.log('User ID:', userId)

	expect(typeof userId).toBe('string')
	expect(userId.length).toBeGreaterThan(0)
})

afterAll(async () => {
	const response = await BooksController.deleteAllBooks(userId, tokenAuth)

	console.log('Delete all books status:', response.status)
	console.log(response.data)

	expect(response.status).toBe(204)
})

describe('Public requests', () => {
	test('Get all books and verify number', async () => {
		const response = await BooksController.getAllBooks()
		const booksList = response.data.books

		expect(response.status).toBe(200)
		expect(Array.isArray(booksList)).toBe(true)
		expect(booksList).toHaveLength(8)
	})

	test('Get first book by ISBN and store', async () => {
		const response = await BooksController.getBookByISBN(books[0].isbn)

		expect(response.status).toBe(200)
		expect(typeof books[0].isbn).toBe('string')
		expect(typeof books[0]).toBe('object')
	})
})

describe('Add books', () => {
	test('Add first book by ISBN', async () => {
		const response = await BooksController.addBook(userId, tokenAuth, [books[0]])

		console.log('Add book 1 status:', response.status)
		expect(response.status).toBe(201)
	})

	describe('Put check on first book', () => {
		test('Verify first book is added', async () => {
			const response = await BooksController.updateBook(userId, tokenAuth, books[0])

			console.log('Put updates to the added book status:', response.status)

			expect(response.status).toBe(200)
		})
	})

	test('Add second book by ISBN', async () => {
		const response = await BooksController.addBook(userId, tokenAuth, [books[1]])

		console.log('Add book 2 status:', response.status)
		console.log(response.data)

		expect(response.status).toBe(201)
	})

	test('Add third book by ISBN', async () => {
		const response = await BooksController.addBook(userId, tokenAuth, [books[2]])

		console.log('Add book 3 status:', response.status)

		expect(response.status).toBe(201)
	})
})

describe('Delete book', () => {
	test('Delete first book by ISBN', async () => {
		const response = await BooksController.deleteBook(userId, tokenAuth, [books[0]])

		console.log('Delete book 1, status:', response.status)
		expect(response.status).toBe(204)
	})
})
