DECLARACIÓN - GUÍA RÁPIDA

1. PERSONALIZA EL TEXTO
   Abre js/script.js y modifica:
   - salutation
   - message
   - closing
   - signature

2. AÑADE LA CANCIÓN
   En YouTube, copia el ID del video.
   Ejemplo:
   https://www.youtube.com/watch?v=abcdefghijk
   El ID es: abcdefghijk

   Pega ese ID en youtubeVideoId, en js/script.js.

   IMPORTANTE SOBRE LA MÚSICA:
   Los navegadores suelen bloquear el autoplay con sonido antes de que la persona interactúe.
   Por eso esta página intenta iniciar la música cuando ella toca "Abrir mi carta".
   La reproducción desde YouTube necesita internet y puede depender de la configuración del navegador,
   del video y de las restricciones de inserción del propietario.
   No se descarga ni se copia la canción.

3. PRUEBA LOCAL
   Abre index.html en tu navegador.
   La carta y las animaciones funcionan localmente.
   La música de YouTube necesita internet.

4. PUBLICA GRATIS CON GITHUB PAGES
   - Crea un repositorio público en GitHub.
   - Sube el contenido de esta carpeta (index.html, css y js).
   - En Settings > Pages, selecciona Deploy from a branch.
   - Selecciona la rama main y la carpeta /(root).
   - Guarda y espera a que GitHub publique tu sitio.
   - Tu URL tendrá una forma parecida a:
     https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/

5. CREA EL QR ESTÁTICO DESPUÉS DE PUBLICAR
   No generes el QR antes de conocer la URL definitiva.
   Puedes instalar Python y ejecutar:
       pip install "qrcode[pil]"
       python generar_qr.py "https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/"

   Imprime QR.png en la tarjeta. Es un QR estático: contiene la URL directamente,
   no depende de un servicio de redirección de QR.

6. RESPALDO
   Conserva esta carpeta completa y una copia ZIP en dos lugares.
   Si algún día cambias de alojamiento, puedes volver a publicar los mismos archivos.
   Si la URL cambia, tendrás que imprimir un QR nuevo o conservar un dominio propio.

NOTA:
   El diseño carga fuentes de Google Fonts cuando hay internet. Si quieres que el aspecto
   tipográfico sea idéntico sin conexión, descarga las fuentes y guárdalas localmente.
