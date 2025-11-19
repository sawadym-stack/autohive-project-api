// server.js
const jsonServer = require("json-server");
const path = require("path");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults();

server.use(middlewares);

// To handle POST, PUT, PATCH (Required for Render)
server.use(jsonServer.bodyParser);

// Use Render's port OR default 3000
const port = process.env.PORT || 3000;

server.use(router);

server.listen(port, () => {
  console.log(`JSON Server is running on port ${port}`);
});
