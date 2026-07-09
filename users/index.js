const express = require('express')
const router = express.Router()
const path = require('path')

const basePath = path.join(__dirname, "../templates");



router.get("/login", (req, res) => {
  res.sendFile(`${basePath}/login.html`);
});

router.post("/save", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  console.log(username);
  console.log(password);
  res.send("Usuário cadastrado!");
});

module.exports = router