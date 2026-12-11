# cuytv-plugin-resolver

Resolución de enlaces directos autorizados para Cuy TV.

El resolver clasifica enlaces HTTPS directos MP4, HLS, DASH, WebM, MP3, M4A, Ogg, AAC, WAV y FLAC. La aplicación que lo llama proporciona los hosts autorizados. El resolver conserva los parámetros del enlace y funciona sin hacer solicitudes de red. Cuy TV 0.3.0 admite estos formatos desde **Enlaces directos** mediante Media3.

```sh
node ../cuytv-plugin-sdk/run.mjs . playback.resolve '{"url":"https://media.example/film.m3u8","allowedHosts":["media.example"]}'
```
