# Documentación del Proyecto: IoT Dashboard

## 1. Descripción

Este proyecto es una aplicación web de panel de control (dashboard) para la visualización de datos de sensores de Internet de las Cosas (IoT). La aplicación presenta los datos en tiempo real a través de tarjetas de indicadores clave de rendimiento (KPI) y gráficos de series temporales.

## 2. Arquitectura

La aplicación sigue una arquitectura cliente-servidor desacoplada:

*   **Backend:** Una API RESTful construida con Node.js y Express.js. Es responsable de conectarse a la base de datos (MongoDB), recuperar los datos de los sensores y exponer los endpoints para que el frontend los consuma.
*   **Frontend:** Una Single Page Application (SPA) construida con React.js. Se encarga de la interfaz de usuario, de realizar peticiones a la API del backend para obtener los datos y de visualizarlos de forma interactiva.

## 3. Herramientas Usadas

### Backend
*   **Node.js:** Entorno de ejecución de JavaScript del lado del servidor.
*   **Express.js:** Framework para construir la API REST.
*   **Mongoose:** ODM (Object Data Modeling) para interactuar con la base de datos MongoDB.
*   **MongoDB:** Base de datos NoSQL para almacenar los datos de los sensores.
*   **dotenv:** Para gestionar variables de entorno.
*   **cors:** Para habilitar Cross-Origin Resource Sharing.

### Frontend
*   **React.js:** Biblioteca para construir la interfaz de usuario.
*   **Vite:** Herramienta de desarrollo y empaquetado para el frontend.
*   **Axios:** Cliente HTTP para realizar peticiones a la API del backend.
*   **Recharts:** Biblioteca para la creación de gráficos.
*   **dayjs:** Librería para el formateo de fechas y horas.

## 4. Ruta para Entender la Aplicación

Para comprender el funcionamiento completo de la aplicación, se recomienda seguir el siguiente orden de revisión de archivos:

1.  **`backend/server.js`**: Es el punto de entrada del servidor. Aquí se configura Express, se conecta a la base de datos y se definen los middlewares.
2.  **`backend/routes/api.js`**: Define las rutas de la API que el frontend utilizará para solicitar datos.
3.  **`backend/models/SensorData.js`**: Define el esquema de Mongoose para los datos de los sensores que se almacenan en MongoDB.
4.  **`frontend/src/main.jsx`**: Punto de entrada de la aplicación React.
5.  **`frontend/src/App.jsx`**: Componente principal de React que define la estructura general de la aplicación.
6.  **`frontend/src/lib/api.js`**: Contiene la lógica para hacer peticiones a la API del backend usando Axios.
7.  **`frontend/src/components/Layout.jsx`**: Define la estructura visual principal de la página.
8.  **`frontend/src/components/DataTable.jsx`**, **`frontend/src/components/KpiCard.jsx`**, **`frontend/src/components/SensorLineChart.jsx`**: Son los componentes de React que visualizan los datos obtenidos del backend.
