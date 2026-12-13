const {app,BrowserWindow,Menu,shell,ipcMain}=require("electron");
const URL_="https://physics-13292.web.app/app.html";
function create(){
  const w=new BrowserWindow({width:1200,height:800,autoHideMenuBar:true,icon:__dirname+"/icon.png",webPreferences:{devTools:false,preload:__dirname+"/preload.js",contextIsolation:true}});
  Menu.setApplicationMenu(null);
  w.webContents.setUserAgent(w.webContents.getUserAgent().replace(/ Electron\/\S+/,""));
  w.loadURL(URL_);
  w.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:"deny"}});
  w.webContents.on("will-navigate",(e,u)=>{if(!u.startsWith(URL_)&&!u.includes("firebaseapp.com")){e.preventDefault();shell.openExternal(u)}});
}
ipcMain.on("secure",(e,on)=>{const w=BrowserWindow.fromWebContents(e.sender);if(w)w.setContentProtection(!!on)});
app.whenReady().then(create);
app.on("window-all-closed",()=>app.quit());
