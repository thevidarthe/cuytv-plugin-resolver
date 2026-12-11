const formats = {
    ".mp4": "video/mp4",
    ".m3u8": "application/vnd.apple.mpegurl",
    ".mpd": "application/dash+xml",
    ".webm": "video/webm",
    ".mp3": "audio/mpeg",
    ".m4a": "audio/mp4",
    ".ogg": "audio/ogg",
    ".aac": "audio/aac",
    ".wav": "audio/wav",
    ".flac": "audio/flac"
};

export const doors = {
    "playback.resolve": ({ url, allowedHosts }) => {
        if (typeof url !== "string" || !Array.isArray(allowedHosts)) {
            throw new TypeError("Se requiere un enlace y una lista de hosts");
        }
        const address = new URL(url);
        if (address.protocol !== "https:" || address.username || address.password ||
            !allowedHosts.includes(address.host)) {
            throw new Error("Origen de reproducción no permitido");
        }
        const extension = address.pathname.slice(address.pathname.lastIndexOf(".")).toLowerCase();
        if (!Object.hasOwn(formats, extension)) throw new Error("Formato de enlace no admitido");
        return { url: address.href, mimeType: formats[extension] };
    }
};

