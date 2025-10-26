
require('dotenv').config()
const express = require('express')

const TARGET = process.env.TARGET || 'http://127.0.0.1:2000'
const PORT = process.env.PORT || 3000
const CORS = process.env.CORS || '*'

const app = express()

app.use(express.json())

const setCors = response => {
	response.setHeader('Access-Control-Allow-Origin', CORS)
	response.setHeader('Access-Control-Allow-Headers', '*, Content-Type')
	response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
}

app.use((request, response, next) => {
	setCors(response)

	if (request.method === 'OPTIONS') {
		return response.status(204).end()
	}

	next()
})

app.get('/api/v2/runtimes', async (_, response) => {
	const url = new URL('/api/v2/runtimes', TARGET)
	try {
		const fetchResponse = await fetch(url.toString())
		const body = await fetchResponse.json()
		response.status(fetchResponse.status)
			.type(fetchResponse.headers.get('Content-Type') || 'application/json')
			.send(body)
	} catch (error) {
		response.status(500).json({ error: error.message })
	}
})

app.post('/api/v2/execute', async (request, response) => {
	const url = new URL('/api/v2/execute', TARGET)
	try {
		const fetchResponse = await fetch(url.toString(), {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(request.body)
		})
		const body = await fetchResponse.json()
		response.status(fetchResponse.status)
			.type(fetchResponse.headers.get('Content-Type') || 'application/json')
			.send(body)
	} catch (error) {
		response.status(500).json({ error: error.message })
	}
})

app.listen(PORT, () => {
	console.log(`Piston (proxy) server is running on port ${PORT}, forwarding to ${TARGET}`)
})