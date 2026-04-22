const express = require("express");
const app = express();

const dbConnect = require("./config");
const User = require("./Model");

dbConnect();

app.use(express.json());

const router = express.Router();

/* CREAR USUARIO */
router.post("/", async (req, res) => {
  try {
    const nuevo = new User(req.body);
    await nuevo.save();
    res.send("Usuario registrado correctamente");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

/* CONSULTAR TODOS */
router.get("/", async (req, res) => {
  try {
    const respuesta = await User.find({});
    res.send(respuesta);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

/* CONSULTAR POR ID */
router.get("/:id", async (req, res) => {
  try {
    const respuesta = await User.findById(req.params.id);
    res.send(respuesta);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.use(router);

app.listen(3005, () => {
  console.log("Servidor corriendo en el puerto 3005");
});