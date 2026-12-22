# Formulario de consulta

El formulario de contacto se implementa en `ContactForm`, dentro de `src/App.tsx`.

## Flujo

El formulario mantiene al usuario dentro de la SPA: al enviar, React ejecuta `preventDefault()`, crea un `FormData` con los campos y realiza un `POST` mediante `fetch` a `https://api.web3forms.com/submit`.

`preventDefault()` evita la navegación y la recarga que produciría un envío HTML tradicional. La respuesta se procesa en React para mostrar estados de éxito o error.

## Configuración

La clave se configura localmente en `.env.local`:

```dotenv
VITE_WEB3FORMS_ACCESS_KEY=tu_access_key
```

`.env.local` está excluido por `.gitignore`. Las variables `VITE_*` quedan incluidas en el bundle del cliente y no deben usarse para almacenar secretos.

Después de cambiar `.env.local`, reiniciar el servidor de Vite.

## Campos

- `nombre`: nombre del remitente.
- `empresa`: empresa u organización.
- `correo`: correo electrónico del remitente.
- `telefono`: teléfono de contacto.
- `consulta`: necesidad o proceso a resolver.
- `access_key`: clave de Web3Forms.
- `subject` y `from_name`: datos ocultos usados para identificar el correo generado.

## Estados

- Si falta la configuración: se informa que falta la clave.
- Durante el envío: el botón queda deshabilitado y muestra “Enviando…”.
- Respuesta exitosa: se limpia el formulario y se muestra confirmación.
- Respuesta con error: se muestra el mensaje devuelto por Web3Forms o uno genérico.
- Error de red: se solicita intentar nuevamente.

## Validación

1. Crear o verificar `.env.local`.
2. Ejecutar `npm run dev`.
3. Completar nombre, empresa, correo electrónico, teléfono y consulta y enviar.
4. Confirmar la recepción en Web3Forms y el mensaje visible en la página.
5. Probar también un envío sin conexión o con una clave inválida para verificar el manejo de errores.

Todos los campos visibles son obligatorios. El formulario informa los campos vacíos y valida el formato del correo electrónico antes de realizar el envío.
