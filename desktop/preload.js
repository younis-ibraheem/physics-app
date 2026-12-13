const {contextBridge,ipcRenderer}=require("electron");
contextBridge.exposeInMainWorld("desktop",{secure:on=>ipcRenderer.send("secure",!!on)});
