const axios = require('axios').default
const { users } = require('../../test-data/users')
const UserControllers = require('../../controllers/UserControllers')

let token
let userIdFix

beforeAll(async () => {
	const response = await UserControllers.generateToken(users.user1.username, users.user1.password)
	token = response.data.token

	console.log(token)
	console.log('GenerateToken:', response.data)

	expect(response.status).toBe(200)
	expect(token).toBeDefined()
	expect(typeof token).toBe('string')
	expect(token.length).toBeGreaterThan(0)
	expect(typeof response.data.expires).toBe('string')
	expect(response.data.result).toBe('User authorized successfully.')
	expect(response.data.status).toBe('Success')

	const responseLogin = await UserControllers.login(users.user1.username, users.user1.password)
	userIdFix = responseLogin.data.userId

	console.log('User ID:', userIdFix)

	expect(typeof userIdFix).toBe('string')
	expect(userIdFix).toBeDefined()
	expect(userIdFix.length).toBeGreaterThan(0)
})

describe('Login Area', () => {
	test('Account authorized', async () => {
		const response = await UserControllers.checkAuthorized(users.user1.username, users.user1.password)

		console.log('Check authorized response:', response.data)

		expect(response.status).toBe(200)
		expect(response.data).toBe(true)
	})

	test('Get user info by ID', async () => {
		const response = await UserControllers.getUserInfoById(userIdFix, token)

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
