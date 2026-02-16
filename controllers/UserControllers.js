const BaseController = require('./BaseController')

class UserController extends BaseController {
	async generateToken(username, password) {
		return await this.axiosInstance.post('/Account/v1/GenerateToken', {
			userName: username,
			password,
		})
	}

	async login(username, password) {
		return await this.axiosInstance.post('/Account/v1/Login', {
			userName: username,
			password,
		})
	}

	async checkAuthorized(username, password) {
		return await this.axiosInstance.post('/Account/v1/Authorized', {
			userName: username,
			password,
		})
	}

	async getUserInfoById(userId, tokenAuth) {
		return await this.axiosInstance.get(`/Account/v1/User/${userId}`, {
			headers: {
				Authorization: `Bearer ${tokenAuth}`,
				'Content-Type': 'application/json',
			},
		})
	}
}

module.exports = new UserController()
