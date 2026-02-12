const axios = require('axios').default

let token

beforeAll(async () => {
	const response = await axios.post('https://bookstore.toolsqa.com/Account/v1/GenerateToken', {
		userName: 'Dimebag',
		password: 'Booker123!',
	})
	const data = response.data
	token = data.token

	console.log(data)

	expect(response.status).toBe(200)
	expect(typeof token).toBe('string')
	expect(token.length).toBeGreaterThan(0)
	expect(typeof data.expires).toBe('string')
	expect(data.result).toBe('User authorized successfully.')
	expect(data.status).toBe('Success')
})

describe('Login Area', () => {
	test('Success login', async () => {
		const response = await axios.post('https://bookstore.toolsqa.com/Account/v1/Login', {
			userName: 'Dimebag',
			password: 'Booker123!',
		})
		const info = response.data
		const userId = info.userId

		console.log(info)

		expect(response.status).toBe(200)
		expect(typeof info.userId).toBe('string')
		expect(info.userId.length).toBeGreaterThan(0)
		expect(typeof info.password).toBe('string')
		expect(info.password.length).toBeGreaterThan(0)
		expect(typeof info.isActive).toBe('boolean')

		module.exports = { userId }
	})

	test('Account authorized', async () => {
		const response = await axios.post('https://bookstore.toolsqa.com/Account/v1/Authorized', {
			userName: 'Dimebag',
			password: 'Booker123!',
		})

		expect(response.status).toBe(200)
		expect(response.data).toBe(true)
	})

	test('Get user info by ID', async () => {
		const response = await axios.get(
			'https://bookstore.toolsqa.com/Account/v1/User/0d2a9a59-b91b-4554-9784-8bc944f37c4a',
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		)

		const userInfo = response.data
		console.log(userInfo)

		expect(response.status).toBe(200)
		expect(typeof userInfo.userId).toBe('string')
		expect(userInfo.userId.length).toBeGreaterThan(0)
		expect(typeof userInfo.username).toBe('string')
		expect(userInfo.username.length).toBeGreaterThan(0)
		expect(userInfo.books).toBeInstanceOf(Array)
	})
})

module.exports = { token }
