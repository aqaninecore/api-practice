const axios = require('axios').default
const { users } = require('../../test-data/users')

let books
let tokenAuth
let userId

beforeAll(async () => {
	const responseToken = await axios.post('https://bookstore.toolsqa.com/Account/v1/GenerateToken', {
		userName: users.user1.username,
		password: users.user1.password,
	})
	tokenAuth = responseToken.data.token
	expect(typeof tokenAuth).toBe('string')

	expect(tokenAuth.length).toBeGreaterThan(0)

	const response = await axios.get('https://bookstore.toolsqa.com/BookStore/v1/Books')
	const data = response.data
	books = response.data.books

	console.log('Books:', data)

	expect(response.status).toBe(200)
	expect(Array.isArray(books)).toBe(true)
	expect(books.length).toBeGreaterThan(0)

	const responseLogin = await axios.post('https://bookstore.toolsqa.com/Account/v1/Login', {
		userName: users.user1.username,
		password: users.user1.password,
	})

	userId = responseLogin.data.userId
	expect(typeof userId).toBe('string')
	expect(userId.length).toBeGreaterThan(0)
})

afterAll(async () => {
	const response = await axios.delete(`https://bookstore.toolsqa.com/BookStore/v1/Books?UserId=${userId}`, {
		headers: {
			Authorization: `Bearer ${tokenAuth}`,
			'Content-Type': 'application/json',
		},
		validateStatus: () => true,
	})

	console.log('Delete all books status:', response.status)
	console.log(tokenAuth)
	console.log('Debug')

	expect(response.status).toBe(204)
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
				userId,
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
					'Content-Type': 'application/json',
				},
				validateStatus: () => true,
			})

			console.log('Put updates to the added book status:', response.status)
			expect(response.status).toBe(200)
		})
	})

	test('Add second book by ISBN', async () => {
		const response = await axios.post(
			'https://bookstore.toolsqa.com/BookStore/v1/Books',
			{
				userId,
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
				userId,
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
				userId,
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
				userId,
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
				userId,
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
				'Content-Type': 'application/json',
			},
			validateStatus: () => true,
		})

		console.log('Get deleted book status:', response.status)
		expect(response.status).toBe(200)
	})
})
