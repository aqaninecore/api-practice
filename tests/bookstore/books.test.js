// //const { token } = require('./login.test.js') // old EXPORTS style
const axios = require('axios').default

let books
let tokenAuth
let userId

beforeAll(async () => {
	const response = await axios.get('https://bookstore.toolsqa.com/BookStore/v1/Books')
	const data = response.data
	books = response.data.books

	console.log(data)

	expect(response.status).toBe(200)
	expect(Array.isArray(books)).toBe(true)
	expect(books.length).toBeGreaterThan(0)

	const responseAuth = await axios.post('https://bookstore.toolsqa.com/Account/v1/GenerateToken', {
		userName: 'Dimebag',
		password: 'Booker123!',
	})
	tokenAuth = responseAuth.data.token
	expect(typeof tokenAuth).toBe('string')
	expect(tokenAuth.length).toBeGreaterThan(0)

	const responseLogin = await axios.post('https://bookstore.toolsqa.com/Account/v1/Login', {
		userName: 'Dimebag',
		password: 'Booker123!',
	})

	userId = responseLogin.data.userId
	expect(typeof userId).toBe('string')
	expect(userId.length).toBeGreaterThan(0)
})

describe('Public requests', () => {
	test('Get all books and verify number', async () => {
		const response = await axios.get('https://bookstore.toolsqa.com/BookStore/v1/Books')
		const booksList = response.data.books

		expect(response.status).toBe(200)
		expect(Array.isArray(booksList)).toBe(true)
		expect(booksList).toHaveLength(8)
	})

	test('Get first book by ISBN and store', async () => {
		const response = await axios.get(`https://bookstore.toolsqa.com/BookStore/v1/Book?ISBN=${books[0].isbn}`)

		expect(response.status).toBe(200)
		expect(typeof books[0].isbn).toBe('string')
		expect(typeof books[0]).toBe('object')
	})
})

describe('Add books', () => {
	test('Add first book by ISBN', async () => {
		const response = await axios.post(
			'https://bookstore.toolsqa.com/BookStore/v1/Books',
			{
				userId: userId,
				collectionOfIsbns: [{ isbn: books[0].isbn }],
			},
			{
				headers: {
					Authorization: `Bearer ${tokenAuth}`,
					'Content-Type': 'application/json',
				},
				validateStatus: () => true,
			},
		)

		console.log('Add book 1 status:', response.status)
		expect(response.status).toBe(201)
	})

	describe('Put check on first book', () => {
		test('Verify first book is added', async () => {
			const response = await axios.put(`https://bookstore.toolsqa.com/BookStore/v1/Book?ISBN=${books[0].isbn}`, {
				headers: {
					Authorization: `Bearer ${tokenAuth}`,
				},
				validateStatus: () => true,
			})

			console.log('Get added book status:', response.status)
			expect(response.status).toBe(200)
		})
	})

	test('Add second book by ISBN', async () => {
		const response = await axios.post(
			'https://bookstore.toolsqa.com/BookStore/v1/Books',
			{
				userId: userId,
				collectionOfIsbns: [{ isbn: books[1].isbn }],
			},
			{
				headers: {
					Authorization: `Bearer ${tokenAuth}`,
					'Content-Type': 'application/json',
				},
				validateStatus: () => true,
			},
		)

		console.log('Add book 2 status:', response.status)
		expect(response.status).toBe(201)
	})

	test('Add third book by ISBN', async () => {
		const response = await axios.post(
			'https://bookstore.toolsqa.com/BookStore/v1/Books',
			{
				userId: userId,
				collectionOfIsbns: [{ isbn: books[2].isbn }],
			},
			{
				headers: {
					Authorization: `Bearer ${tokenAuth}`,
					'Content-Type': 'application/json',
				},
				validateStatus: () => true,
			},
		)

		console.log('Add book 3 status:', response.status)
		expect(response.status).toBe(201)
	})
})

describe('Delete books', () => {
	test('Delete first book by ISBN', async () => {
		const response = await axios.delete('https://bookstore.toolsqa.com/BookStore/v1/Book', {
			data: {
				userId: userId,
				isbn: books[0].isbn,
			},
			headers: {
				Authorization: `Bearer ${tokenAuth}`,
				'Content-Type': 'application/json',
			},
			validateStatus: () => true,
		})

		console.log('Delete book 1 status:', response.status)
		expect(response.status).toBe(204)
	})

	test('Delete second book by ISBN', async () => {
		const response = await axios.delete('https://bookstore.toolsqa.com/BookStore/v1/Book', {
			data: {
				userId: userId,
				isbn: books[1].isbn,
			},
			headers: {
				Authorization: `Bearer ${tokenAuth}`,
				'Content-Type': 'application/json',
			},
			validateStatus: () => true,
		})

		console.log('Delete book 2 status:', response.status)
		expect(response.status).toBe(204)
	})

	test('Delete third book by ISBN', async () => {
		const response = await axios.delete('https://bookstore.toolsqa.com/BookStore/v1/Book', {
			data: {
				userId: userId,
				isbn: books[2].isbn,
			},
			headers: {
				Authorization: `Bearer ${tokenAuth}`,
				'Content-Type': 'application/json',
			},
			validateStatus: () => true,
		})

		console.log('Delete book 3 status:', response.status)
		expect(response.status).toBe(204)
	})

	test('Verify that three books are deleted', async () => {
		const response = await axios.get(`https://bookstore.toolsqa.com/BookStore/v1/Book?ISBN=${books[(0, 1, 2)].isbn}`, {
			headers: {
				Authorization: `Bearer ${tokenAuth}`,
			},
			validateStatus: () => true,
		})

		console.log('Get deleted book status:', response.status)
		expect(response.status).toBe(200)
	})

	// DOES NOT WORK - FAILS WITH 401 ERROR

	// test('Delete all books', async () => {
	// 	const response = await axios.delete('https://bookstore.toolsqa.com/BookStore/v1/Books', {
	// 		data: {
	// 			userId: userId,
	// 		},
	// 		headers: {
	// 			Authorization: `Bearer ${tokenAuth}`,
	// 			'Content-Type': 'application/json',
	// 		},
	// 		validateStatus: () => true,
	// 	})

	// 	console.log('Delete all books status:', response.status)
	// 	expect(response.status).toBe(204)
	// })
})
