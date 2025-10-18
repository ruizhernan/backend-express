# Node.js & Express Backend Boilerplate

Este es un proyecto base para un backend construido con Node.js, Express y MySQL, completamente dockerizado. El proyecto incluye un sistema de gestión de usuarios con operaciones CRUD y autenticación basada en JWT.

## Nota Importante sobre la Base de Datos

Este proyecto utiliza Docker para gestionar todos los servicios, incluida la base de datos MySQL. **No es necesario instalar ni ejecutar un servidor de bases de datos local como XAMPP.** Docker se encarga de crear y ejecutar un contenedor aislado para la base de datos.

Puedes ver el estado de todos los contenedores (el de la aplicación Node.js y el de la base de datos) a través de la aplicación **Docker Desktop**, que proporciona una interfaz gráfica para gestionar tus contenedores.

## Requisitos Previos

-   [Docker](https://www.docker.com/get-started)
-   [Docker Compose](https://docs.docker.com/compose/install/)

## Cómo Empezar

1.  Clona el repositorio.
2.  Navega al directorio raíz del proyecto.
3.  Ejecuta el siguiente comando para construir las imágenes de Docker e iniciar los contenedores:

    ```bash
    docker-compose up --build
    ```

La API estará disponible en `http://localhost:3000`.

## Flujo de Trabajo de Desarrollo

### Detener los Contenedores

Para detener la aplicación y la base de datos, puedes presionar `Ctrl + C` en la terminal donde se está ejecutando `docker-compose up`. Para asegurarte de que los contenedores se detengan y eliminen correctamente, ejecuta:

```bash
docker-compose down
```

### Reiniciar después de Cambios

Si realizas cambios en el código (por ejemplo, en los controladores o rutas), `nodemon` reiniciará automáticamente el servidor de Node.js dentro del contenedor. No necesitas hacer nada.

Sin embargo, si realizas cambios que afectan a las dependencias (`package.json`) o a la configuración de Docker (`Dockerfile`, `docker-compose.yml`), necesitarás reconstruir la imagen y reiniciar los contenedores. El comando para esto es el mismo que el de inicio:

```bash
docker-compose up --build
```

### Ver Logs

Puedes ver los logs (salida de la consola) de los contenedores en tiempo real en la terminal donde ejecutaste `docker-compose up` o a través de Docker Desktop.

## Estructura del Proyecto

El proyecto sigue una arquitectura orientada a funcionalidades, donde el código se organiza según su responsabilidad.

```
/src
├── controllers/
│   └── user.controller.js  // Contiene la lógica de negocio para manejar las peticiones del user.
├── routes/
│   ├── index.js            // Enrutador principal que agrega todos los enrutadores de entidades.
│   └── user.routes.js      // Define los endpoints de la API para la entidad User.
├── config/
│   └── database.js         // Gestiona la conexión con la base de datos MySQL.
└── server.js               // Punto de entrada principal de la aplicación. Configura Express e inicia el servidor.
```

-   **`server.js`**: El punto de entrada que inicializa la aplicación Express, aplica los middlewares y conecta el enrutador principal.
-   **`/config`**: Contiene los archivos de configuración. `database.js` configura y exporta la conexión a la base de datos.
-   **`/routes`**: Define los endpoints de la API.
    -   `index.js` es el enrutador raíz. Importa todos los demás módulos de rutas y define un prefijo global (ej. `/api`).
    -   `user.routes.js` define los endpoints específicos para la entidad de usuario (ej. `/usuarios`, `/login`) y los mapea a las funciones en su controlador correspondiente.
-   **`/controllers`**: Alberga la lógica para cada ruta. `user.controller.js` contiene funciones como `createUser`, `login`, etc. Estas funciones interactúan con la base de datos y formulan la respuesta HTTP.

## Endpoints de la API

### Usuario

-   `POST /api/usuarios`: Crea un nuevo usuario.
-   `GET /api/usuarios`: Obtiene una lista de todos los usuarios.
-   `PUT /api/usuarios/:id`: Actualiza un usuario por su ID.
-   `DELETE /api/usuarios/:id`: Elimina un usuario por su ID.
-   `POST /api/login`: Autentica a un usuario y recibe un JWT.

## Cómo Escalar la Aplicación

Para añadir una nueva entidad (ej. "Productos"), sigue estos pasos:

**1. Crea el Controlador**

Crea un nuevo archivo en `src/controllers/product.controller.js`. Este archivo contendrá las funciones para manejar la lógica de negocio de los productos (ej. `createProduct`, `getAllProducts`).

```javascript
// src/controllers/product.controller.js
const db = require('../config/database');

const createProduct = (req, res) => {
    // Lógica para crear un producto
};

const getAllProducts = (req, res) => {
    // Lógica para obtener todos los productos
};

module.exports = {
    createProduct,
    getAllProducts
};
```

**2. Crea el Archivo de Rutas**

Crea un nuevo archivo en `src/routes/product.routes.js`. Este archivo define los endpoints para la nueva entidad y los mapea a las funciones del controlador.

```javascript
// src/routes/product.routes.js
const { Router } = require('express');
const { createProduct, getAllProducts } = require('../controllers/product.controller');

const router = Router();

router.post('/products', createProduct);
router.get('/products', getAllProducts);

module.exports = router;
```

**3. Conecta las Nuevas Rutas**

Finalmente, abre `src/routes/index.js` e importa las nuevas rutas de productos, añadiéndolas al enrutador principal de la API.

```javascript
// src/routes/index.js
const { Router } = require('express');
const userRoutes = require('./user.routes');
const productRoutes = require('./product.routes'); // 1. Importa

const router = Router();

router.use('/api', userRoutes);
router.use('/api', productRoutes); // 2. Usa las nuevas rutas

module.exports = router;
```

Esta estructura asegura que a medida que la aplicación crezca, el código se mantenga organizado y fácil de mantener.
