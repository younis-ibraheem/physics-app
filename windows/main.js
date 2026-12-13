const {app,BrowserWindow,shell,Menu}=require("electron");
const HOME="https://physics-13292.web.app";
app.whenReady().then(()=>{
  Menu.setApplicationMenu(null);
  const w=new BrowserWindow({width:1100,height:750,backgroundColor:"#10082a",title:"الأستاذ توفيق حمود",icon:__dirname+"/icon.png",webPreferences:{devTools:false}});
  w.setContentProtection(true);
  w.webContents.setUserAgent(w.webContents.getUserAgent().replace(/ Electron\/\S+/,"").replace(/ physics-desktop\/\S+/,""));
  w.loadURL(HOME+"/app.html");
  w.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:"deny"}});
  w.webContents.on("will-navigate",(e,u)=>{if(!u.startsWith(HOME)){e.preventDefault();shell.openExternal(u)}});
});
app.on("window-all-closed",()=>app.quit());
