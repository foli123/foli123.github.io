// 摇一摇彩蛋
let lastX = null, lastY = null, lastZ = null, threshold = 3000, lastShake = 0;
window.addEventListener('devicemotion', function(event) {
    let acceleration = event.accelerationIncludingGravity;
    if (!acceleration) return;
    let curTime = new Date().getTime();
    if ((curTime - lastShake) < 1000) return;
    let x = acceleration.x, y = acceleration.y, z = acceleration.z;
    if (lastX !== null) {
        let deltaX = Math.abs(x - lastX), deltaY = Math.abs(y - lastY), deltaZ = Math.abs(z - lastZ);
        if ((deltaX > threshold && deltaY > threshold) || (deltaX > threshold && deltaZ > threshold) || (deltaY > threshold && deltaZ > threshold)) {
            lastShake = curTime;
            alert("🎉 恭喜你发现了隐藏彩蛋！\n\n温佳岩大骚骚！");
        }
    }
    lastX = x; lastY = y; lastZ = z;
});

// 底部热评
window.addEventListener('load', function() {
    fetch('https://api.uomg.com/api/comments.163?format=json')
    .then(res => res.json())
    .then(data => {
        if (data.code === 200) {
            let footer = document.querySelector('footer') || document.body;
            let div = document.createElement('div');
            div.style.cssText = 'text-align:center; font-size:13px; color:#888; margin: 15px auto; max-width: 85%; line-height: 1.5;';
            div.innerHTML = `🎵 「${data.data.content}」<br><span style="color:#555;">—— ${data.data.nickname}</span>`;
            footer.insertBefore(div, footer.firstChild);
        }
    }).catch(e => console.log("热评加载失败"));
});