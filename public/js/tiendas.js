const API = '/api/tiendas'

const formTienda = document.getElementById("formTienda")
const formBuscar = document.getElementById("formBuscar")
const tablaTienda = document.getElementById("tablaTienda")

//Cajas del formulario de registro de tienda
const ID = document.getElementById('id') //Campo oculto
const ciudad = document.getElementById("ciudad")
const direccion = document.getElementById("direccion")
const telefono = document.getElementById("telefono")
const responsable = document.getElementById("responsable")
const apertura = document.getElementById("apertura")
const cierre = document.getElementById("cierre")

//Caja del formulario de busqueda de tienda
const buscarId = document.getElementById('buscarId')
const mostrarTodos = document.getElementById('mostrarTodos')

//Renderizar los datos obtenidos API REST en el cuerpo de la tabla
function dibujarTabla(tienda) {
    //Si no hay productos registrados en la BD...
    if (tienda.length === 0) {
        tablaTienda.innerHTML = `<tr><td colspan='6' class='text-center'>No hay Tiendas</td></tr>`
        return;
    }

    //Reiniciamos el cuerpo de la tabal de la tienda
    tablaTienda.innerHTML = ''

    //Si encontramos productos (al menos 1)
    //el type='button' requiere control desde JS
    tienda.forEach(p => {
        tablaTienda.innerHTML += `
    <tr>
      <td>${p.id}</td>
      <td>${p.ciudad}</td>
      <td>${p.direccion}</td>
      <td>${p.telefono}</td>
      <td>${p.responsable}</td>
      <td>${p.apertura}</td>
      <td>${p.cierre}</td>
      <td>
        <button type='button' onclick='editarTienda(${p.id})' class='btn-sm btn-solid theme-primary'>Editar</button>
        <button type='button' onclick='eliminarTienda(${p.id})' class='btn-sm btn-outline theme-danger'>Eliminar</button>
      </td>
    </tr>
    `
    })
} //fin dibujarTabla()

//Buscador...
//Conectamos al BACKEND para buscar el ID
async function editarTienda(id) {
    try {
        const respuesta = await fetch(`${API}/${id}`)
        const resultado = await respuesta.json()

        if (!resultado.ok) {
            console.error('El ID no corresponde a ninguna tienda')
            return;
        }

        //En caso exista
        const tienda = resultado.data

        ID.value = tienda.id
        ciudad.value = tienda.marca
        direccion.value = tienda.descripcion
        telefono.value = tienda.precio
        responsable.value = tienda.stock
        apertura.value = tienda.stock
        cierre.value = tienda.stock
    } catch (e) {
        console.error(e)
    }
}

//Eliminacion fisica -> BACKEND
async function eliminarTienda(id) {
    const rpta = confirm('¿Estas seguro de eliminar?')
    if (!rpta) { return; }

    try {
        const respuesta = await fetch(`${API}/${id}`, { method: 'DELETE' })
        const resultado = await respuesta.json()

        if (!resultado.ok) {
            console.error('No se pudo eliminar')
            return;
        }

        cargarTienda()
        alert(resultado.message)
    } catch (e) {
        console.error(e)
    }
}

//¿Como accedemos a los datos? -> BACKEND
async function cargarTienda() {
    try {
        //http://localhost:3000 <-> https://miempresa.com
        //Agregamos el valor API
        const respuesta = await fetch(API)
        const resultado = await respuesta.json()
        dibujarTabla(resultado.data)
    } catch (e) {
        console.error(e)
    }
}

//Funcion para registrar un nuevo producto -> BACKEND
async function guardarTienda() {
    //Crear un objeto en JS -> enviar datos
    const tienda = {
        ciudad: ciudad.value,
        direccion: direccion.value,
        telefono: telefono.value,
        responsable: responsable.value,
        apertura: apertura.value,
        cierre: cierre.value
    }

    try {
        //Debemos evaluar si registramos o actualizamos una tienda
        //true - false
        const editando = ID.value !== ''

        //Construiremos una URL que veria en funcion de la accion
        const url = editando ? `${API}/${ID.value}` : API

        //El metodo puede variar
        const metodo = editando ? 'PUT' : 'POST'

        //Enviamos por el metodo POST o PUT un JSON, convirtiendo el objeto tienda
        const respuesta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(tienda)
        }
        )

        const resultado = await respuesta.json()

        if (!resultado.ok) {
            console.error('No se pudo registrar tienda')
            return;
        }

        //Actualizamos la lista
        cargarTienda()
        formTienda.reset()
        ciudad.focus()

    } catch (e) {
        console.error(e)
    }
}

async function buscarTienda(id) {
    try {
        const respuesta = await fetch(`${API}/${id}`)
        const resultado = await respuesta.json()

        if (!resultado.ok) {
            dibujarTabla([])
            return;
        }

        //Data es un objeto {} por lo que lo enviamos como arreglo [{}]
        dibujarTabla([resultado.data])
    } catch (e) {
        console.error(e)
    }
}

formTienda.addEventListener("submit", function (e) {
    e.preventDefault()
    buscarTienda(buscarId.value)
})

//Controlar el evento SUBMIT (envio) del formulario
formTienda.addEventListener("submit", function (e) {
    e.preventDefault() //Stop

    const rpta = confirm('¿Esta seguro de registrar o actualizar la tienda ?')
    if (!rpta) { return; }

    guardarTienda()  //Esta funcion gestiona el proceso
})

mostrarTodos.addEventListener("click", function () {
    formBuscar.reset()
    cargarTienda()
})

cargarTienda()