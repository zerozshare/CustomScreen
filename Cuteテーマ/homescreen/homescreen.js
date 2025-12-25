
function safeCall(fnName) {
    if (window.FastServerUI && typeof window.FastServerUI[fnName] === "function") {
        window.FastServerUI[fnName]();
    } else {
        console.log("FastServerUI." + fnName + " が見つかりません");
    }
}

function onCreateServer() {
    safeCall("CustomOnServerClick");
}

function onServerConsole() {
    safeCall("CustomOnServerConsoleClick");
}

function onServerConnect() {
    safeCall("CustomOnServerConnectClick");
}

function onPortManager() {
    safeCall("CustomOnPortManagerClick");
}
function pad(n){ return String(n).padStart(2,'0'); }
function updateClock(){
  const el = document.getElementById("clock");
  if(!el) return;

  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const jst = new Date(utc + 9 * 3600000);

  const hh = pad(jst.getHours());
  const mm = pad(jst.getMinutes());
  const ss = pad(jst.getSeconds());
  el.textContent = `${hh}:${mm}:${ss} JST`;
}

updateClock();
setInterval(updateClock, 1000);
