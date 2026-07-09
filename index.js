const express = require("express");
const app = express();
const port = 5000;
const path = require("path");
const users = require('./users')

app.use(express.static("public"));

app.use(
  express.urlencoded({
    extended: true,
  }),
);

const basePath = path.join(__dirname, "templates");
app.use(express.json());


app.use('/users', users)

app.get("/", (req, res) => {
  res.sendFile(`${basePath}/home.html`);
});

app.listen(port, () => {
  console.log(`rodando na porta ${port}`);
});
