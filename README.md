# Minilab Stock

Aplicación para llevar el stock de medios de cultivo y caldos de Minilab TNT Osorno: insumos, elaboración por lote con cálculo exacto de lo que hay que pesar, ventas, historial, estadísticas, asistente de voz e informes en PDF y Excel con el logo del laboratorio.

Se instala en Android desde Chrome y funciona sin señal. Los cambios se sincronizan cuando vuelve la conexión.

## Instalar en el teléfono

1. Abre en Chrome: https://sebagutierrez777-tech.github.io/minilab-stock/
2. Toca **Instalar app** (o menú ⋮ › **Instalar app**).
3. Queda un ícono en la pantalla de inicio, como cualquier otra app.

## Activar la nube (Firebase)

Mientras `firebase-config.js` diga `null`, los datos se guardan solo en el teléfono. Para tenerlos respaldados y con contraseña:

1. Entra a https://console.firebase.google.com con una cuenta de Google y crea un proyecto llamado `minilab-stock`. Analytics no hace falta.
2. **Authentication** › Comenzar › **Correo electrónico/contraseña** › Habilitar.
3. **Authentication** › Usuarios › **Agregar usuario**: el correo de Verena y una contraseña.
4. **Firestore Database** › Crear base de datos › ubicación `southamerica-east1` (São Paulo) › modo producción.
5. **Firestore** › Reglas: pega el contenido de `firestore.rules` y publica.
6. **Configuración del proyecto** (engranaje) › Tus apps › ícono web `</>` › registra la app y copia el bloque `firebaseConfig`.
7. Pega esos valores en `firebase-config.js`, en lugar de `null`.
8. Authentication › Configuración › **Dominios autorizados** › agrega `sebagutierrez777-tech.github.io`.

La configuración web de Firebase no es secreta: lo que protege los datos son las reglas y el inicio de sesión. Cada usuaria ve solo su información.

Si ya había datos guardados en el teléfono, la primera vez que Verena inicie sesión la app ofrece subirlos a la nube.

## Archivos

- `index.html` y `app.js`: la aplicación.
- `manifest.webmanifest`, `sw.js` e `icons/`: lo que permite instalarla y usarla sin señal.
- `firebase-config.js`: conexión con la nube.
- `firestore.rules`: reglas de seguridad de la base de datos.
