//En este archivo contiene la logica de la aplicacion de la tienda
//tenemos: buscar, listar, registrar, actulizar, eliminar
const { pool } = require('../config/database')
const CAMPOS = 'id, ciudad, direccion, telefono, responsable, apertura, cierre, create_at, update_at'

//crear - actualizar
const validarCampos = ({ ciudad, direccion, telefono, responsable, apertura, cierre } = {}) => {
    const errores = []

    if (ciudad.trim() === '') errores.push('La ciudad es obligatoria')
    if (direccion.trim() === '') errores.push('La dirección es obligatoria')
    if (telefono.trim() === '') errores.push('El teléfono es obligatorio')
    if (responsable.trim() === '') errores.push('El responsable es obligatorio')

    //La hora debe venir como 08:00 (mínimo 5 caracteres y los dos puntos en la posición 2)
    if (apertura.length < 5 || apertura[2] !== ':') errores.push('Verifique la hora de apertura')
    if (cierre.length < 5 || cierre[2] !== ':') errores.push('Verifique la hora de cierre')

    //Es posible tener más de un error
    return errores
}

const listarTiendas = async (req, res) => {
    try {
        const [tiendas] = await pool.query(`SELECT ${CAMPOS} FROM tiendas ORDER BY id`)
        res.status(200).json({
            ok: true,
            total: tiendas.length,
            data: tiendas
        })
    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno del servidor'
        })
    }
}

//Buscar
//API REST => http://miaplicacion.com/api/tiendas/10
const obtenerTienda = async (req, res) => {
    try {
        const id = Number(req.params.id)
        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                ok: false,
                message: 'El ID no puede ser negativo o cero'
            })
        }

        const [registro] = await pool.execute(`SELECT * FROM tiendas WHERE id = ?`, [id])
        if (registro.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'No existe la tienda'
            })
        }
        //Si llegamos hasta aquí, entonces SÍ existe el registro
        res.status(200).json({
            ok: true,
            data: registro[0]
        })
    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

const crearTienda = async (req, res) => {
    try {
        const errores = validarCampos(req.body) //req.body contiene todos los a registrar
        if (errores.length > 0) {
            return res.status(400).json({
                ok: false,
                message: 'Verifique los datos solicitados',
                errores
            })
        }

        const { ciudad, direccion, telefono, responsable, apertura, cierre } = req.body
        const consulta = `INSERT INTO tiendas (ciudad, direccion, telefono, responsable, apertura, cierre ) VALUES (?,?,?,?,?,?)`
        const [registro] = await pool.execute(consulta, [ciudad, telefono, responsable, apertura, cierre])

        res.status(201).json({
            ok: true,
            id: registro.insertId
        })
    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

const actualizarTienda = async (req, res) => {
    try {
        //Obtenemos el id de la tienda (obtenerTienda)
        const id = Number(req.params.id)

        if (id < 0) {
            return res.status(400).json({
                ok: false,
                message: 'El ID no puede ser negativo'
            })
        }

        //Validar los campos (crearTienda)
        const errores = validarCampos(req.body)
        if (errores.length > 0) {
            return res.status(400).json({
                ok: false,
                message: 'Verifique los datos solicitados',
                errores
            })
        }

        //¿Y si el ID no existe?
        const [existe] = await pool.execute('SELECT id FROM tiendas WHERE id = ?', [id])
        if (existe.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'El ID no existe'
            })
        }

        //Finalmente actualizaremos...
        const consulta = 'UPDATE tiendas SET ciudad=?, direccion=?, telefono=?, responsable=?, apertura=?, cierre=? WHERE id=?'
        const { ciudad, direccion, telefono, responsable, apertura, cierre } = req.body
        const [resultado] = await pool.execute(consulta, [ciudad, direccion, telefono, responsable, apertura, cierre, id])

        res.status(200).json({
            ok: true,
            filasAfectadas: resultado.affectedRows
        })
    } catch (e) {
        console.error(e)
        res.status(500).json({
            ok: false,
            message: 'Error interno en el servidor'
        })
    }
}

const eliminarTienda = async(req, res) => {
  try{
    const id = Number(req.params.id)
    //Agregar validación ID no puede ser negativo

    const [resultado] = await pool.execute('DELETE FROM tiendas WHERE id = ?', [id])

    if (resultado.affectedRows === 0){
      return res.status(404).json({
        ok: false,
        message: 'El ID no existe'
      })
    }

    res.status(200).json({
      ok: true,
      message: 'Producto eliminado'
    })

  }catch(e){
    console.error(e)
    res.status(500).json({
      ok: false,
      message: 'Error interno en el servidor'
    })
  }
}

module.exports = {
    listarTiendas,
    obtenerTienda,
    crearTienda,
    actualizarTienda,
    eliminarTienda
}