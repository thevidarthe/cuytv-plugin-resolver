# cuytv-plugin-resolver

Resolución de enlaces directos autorizados para Cuy TV.

El resolver clasifica enlaces HTTPS directos MP4, HLS, DASH, WebM, MP3, M4A, Ogg, AAC, WAV y FLAC. La aplicación que lo llama proporciona los hosts autorizados. El resolver conserva los parámetros del enlace y funciona sin hacer solicitudes de red. Cuy TV 0.3.0 admite estos formatos desde **Enlaces directos** mediante Media3.

```sh
node ../cuytv-plugin-sdk/run.mjs . playback.resolve '{"url":"https://media.example/film.m3u8","allowedHosts":["media.example"]}'
```

## Cuy TV 0.8.0

En Plugins, busca «Resolver de reproductores» y pulsa Instalar o Actualizar. La app abre medios HTTPS con Media3, reconoce fuentes HTML5 de audio y video y ofrece abrir páginas interactivas en el navegador del dispositivo. Los plugins integrados pueden usar `kino.plugins.call("resolver", "resolve", {url})`. Para leer una página desde un plugin debe figurar el dominio en su manifiesto y ejecutarse fuera del hilo de interfaz. La utilidad JavaScript de este repositorio clasifica enlaces sin hacer peticiones. La lectura HTML5 está implementada en Android.

[Implementación Android](https://github.com/thevidarthe/cuytv-android/blob/main/app/src/main/java/com/cuytv/app/PlaybackResolver.kt) · [Contrato de referencia](https://github.com/xuper-plugin/kino-plugin-kino-resolver)

## Cuy TV 0.9.0

VerPelis llama al resolver al elegir un título. En Android el resolver lee fuentes HTML5 y medios declarados por la página mediante Open Graph. Si el servidor entrega un reproductor interactivo, VerPelis lo presenta en la aplicación. La utilidad resolver.mjs sigue siendo la variante para clasificación sin acceso a la red.
