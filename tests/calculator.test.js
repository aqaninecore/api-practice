const { add, divide } = require('../calculator.js') // old EXPORTS style

// test('Test 1', () => {
//     console.log('Hello from test 1')
// })

// test('Test 2', () => {
//     console.log('Hello from test 2')
// })

// test('Expect 1 + 2 = 3 ', () => {
//     let num1 = 1
//     let num2 = 2
//     let result = 3 //try with 5

//     expect(3).toBe(3) //try with 4
//     console.log('Console msg after success')
//     expect(num1+num2).toBe(result)
// })

beforeAll(() => {
	console.log('Before all log')
})

afterAll(() => {
	console.log('After all log')
})

describe('Add function tests', () => {
	beforeEach(() => {
		console.log('Before each log')
	})

	afterEach(() => {
		console.log('After each log')
	})
	describe('Level 2 describe', () => {
		//    describe('Level 3 describe', () => {
		test('Verify add positives function: 10 + 10 = 20', () => {
			//try with test.skip
			let result = add(10, 10)
			expect(result).toBe(20)
		})

		test('Verify add negatives function: -10 + 10 = 0', () => {
			let result = add(-10, 10)
			expect(result).toEqual(0)
		})
		//    })

		test.only('Verify add 0 function: 0 + 10 = 10', () => {
			let result = add(0, 10)
			expect(result).toBe(10)
		})
	})
})

describe.only('Divide function tests', () => {
	test('Verify divide function: 100 / 5 = 20', () => {
		const result = divide(100, 5)
		expect(result).toBe(20)
	})

	test('Verify divide function: -100 / 10 = -10', () => {
		const result = divide(-100, 10)
		expect(result).toEqual(-10)
	})
	test('Verify divide function: 0 / 10 = 0', () => {
		const result = divide(0, 10)
		expect(result).toBe(0)
	})
})
