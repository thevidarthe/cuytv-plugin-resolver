# cuytv-plugin-resolver

Resolución de enlaces directos autorizados para Cuy TV.

El resolver clasifica enlaces HTTPS directos MP4, HLS, DASH y formatos de audio compatibles. La aplicación que lo llama debe proporcionar una lista de hosts autorizados. El resolver conserva los parámetros del enlace y funciona sin hacer solicitudes de red.

```sh
node ../cuytv-plugin-sdk/run.mjs . playback.resolve '{"url":"https://media.example/film.m3u8","allowedHosts":["media.example"]}'
```
