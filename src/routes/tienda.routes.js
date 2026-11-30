const { Router } = require('express') //Manejador de rutas
const controller = require('../controllers/tienda.controller') //Controlador (lógica)

const router = Router()

router.get('/', controller.listarTiendas)
router.get('/:id', controller.obtenerTienda)
router.post('/', controller.crearTienda)
router.put('/:id', controller.actualizarTienda)
router.delete('/:id', controller.eliminarTienda)

module.exports = router