// 1. Import json-server
const jsonServer = require('json-server')

// 2. Create an instance of json-server
const server = jsonServer.create()

// 3. Create middleware
const middleware = jsonServer.defaults()

// 4. Create router (points to your db.json)
const router = jsonServer.router('db.json')

// 5. Use middleware and router
server.use(middleware)
server.use(router)

// 6. Define port
const PORT = process.env.PORT || 3000  

// 7. Listen on port
server.listen(PORT, () => {
  console.log(`JSON Server running on port ${PORT}`)
})
