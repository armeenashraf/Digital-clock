    let time = document.getElementById('time')
setInterval(()=>{
time.innerHTML = textContent = new Date().toLocaleTimeString()
} , 1000)