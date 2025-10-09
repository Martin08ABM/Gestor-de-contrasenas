# Gestor de Contraseñas Autohosteado

Un gestor de contraseñas simple y autohosteado construido con Astro.

## Concepto

Este proyecto es un gestor de contraseñas que puedes alojar tú mismo. A diferencia de los gestores de contraseñas en la nube, tus datos no se almacenan en servidores de terceros. Tú tienes el control total sobre tu información. El backend es mínimo y no depende de bases de datos, el almacenamiento de las contraseñas se gestiona en el lado del cliente.

## Funcionamiento

La aplicación funciona de la siguiente manera:

1.  **Registro**: Creas un usuario y una contraseña maestra. La aplicación genera un hash de tu contraseña maestra y un nombre de usuario cifrado. **Es crucial que guardes estos datos de forma segura**, ya que son necesarios para iniciar sesión.
2.  **Inicio de sesión**: Usas tu contraseña maestra para iniciar sesión. La aplicación la compara con el hash que guardaste.
3.  **Dashboard**: Una vez iniciada la sesión, puedes acceder a tu panel para gestionar tus contraseñas.

### Tecnologías

*   **Frontend**: [Astro](https://astro.build/)
*   **Backend**: API endpoints de Astro (serverless)
*   **Cifrado**: [bcrypt](https://www.npmjs.com/package/bcrypt) para el hash de contraseñas y [crypto-js](https://www.npmjs.com/package/crypto-js) para el cifrado AES.

## Puesta en Marcha

Sigue estos pasos para poner en funcionamiento la aplicación en tu máquina local.

### Prerrequisitos

*   [Node.js](https://nodejs.org/) (versión 18 o superior)

### Pasos

1.  **Clonar el repositorio**
    ```bash
    git clone https://github.com/Martin08ABM/Gestor-de-contrasenas.git
    cd gestor-de-contrasenas
    ```

2.  **Instalar dependencias**
    ```bash
    npm install
    ```

3.  **Iniciar el servidor de desarrollo**
    ```bash
    npm run dev
    ```
    La aplicación estará disponible en `http://localhost:4321`.

4.  **Construir para producción**
    ```bash
    npm run build
    ```
    Esto generará una versión de producción en la carpeta `dist/`.

5.  **Ejecutar en producción**
    ```bash
    npm run preview
    ```
    Esto iniciará un servidor local para previsualizar la versión de producción. Para un despliegue real, deberías usar un adaptador de Astro como el de Node.js y ejecutarlo en tu propio servidor.