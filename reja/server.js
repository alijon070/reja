const http = require("http");
const mongodb = require("mongodb");

// MongoDB connect


const connectionString =
  "mongodb+srv://albert:RdU0Ly56SnkQc9A3@cluster0.hyvwx8u.mongodb.net/";

mongodb.connect(
  connectionString,
  { useUnifiedTopology: true },
  (err, client) => {
    if (err) {
      console.log("Error MongoDB connection: stop building backend server");
    } else {
      console.log("MongoDB connection succeed");
      module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = process.env.PORT || 3000;
      server.listen(PORT, function () {
        console.log(
          `The server is running successfully on ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);
