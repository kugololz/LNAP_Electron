const { contextBridge } = require("electron");


contextBridge.exposeInMainWorld("APP_CONFIG", {
    BACKEND_URL: "https://api.lnap.dev/api/generate",
});
