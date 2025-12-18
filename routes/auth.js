router.post("/login", async (req, res) => {
  const { usuario, senha } = req.body;
  const user = await User.findOne({ usuario, senha });
  if(user) res.json({ message: "Login correto!" });
  else res.status(401).json({ error: "Usuário ou senha incorretos!" });
});
