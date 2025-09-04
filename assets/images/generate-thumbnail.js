// Script để tạo ảnh thumbnail PNG
const canvas = document.createElement('canvas');
canvas.width = 300;
canvas.height = 200;
const ctx = canvas.getContext('2d');

// Tạo gradient background
const gradient = ctx.createLinearGradient(0, 0, 300, 200);
gradient.addColorStop(0, '#4CAF50');
gradient.addColorStop(1, '#2E7D32');

// Vẽ background
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 300, 200);

// Vẽ các vòng tròn trang trí
ctx.fillStyle = 'rgba(129, 199, 132, 0.6)';
ctx.beginPath();
ctx.arc(50, 50, 20, 0, 2 * Math.PI);
ctx.fill();

ctx.beginPath();
ctx.arc(250, 150, 25, 0, 2 * Math.PI);
ctx.fill();

ctx.beginPath();
ctx.arc(200, 40, 15, 0, 2 * Math.PI);
ctx.fill();

// Vẽ thanh âm nhạc
ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
const barHeights = [20, 35, 25, 40, 30, 45, 28];
let x = 80;
barHeights.forEach(height => {
    ctx.fillRect(x, 100 - height, 8, height);
    x += 15;
});

// Vẽ nút play
ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
ctx.beginPath();
ctx.arc(150, 100, 30, 0, 2 * Math.PI);
ctx.fill();

// Vẽ mũi tên play
ctx.fillStyle = '#4CAF50';
ctx.beginPath();
ctx.moveTo(140, 85);
ctx.lineTo(140, 115);
ctx.lineTo(170, 100);
ctx.closePath();
ctx.fill();

// Vẽ text overlay
ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
ctx.fillRect(0, 140, 300, 60);

// Vẽ text
ctx.fillStyle = '#ffffff';
ctx.font = 'bold 16px Arial';
ctx.textAlign = 'center';
ctx.fillText('Healing Music', 150, 165);

ctx.font = '12px Arial';
ctx.fillText('Relax & Meditate', 150, 185);

// Chuyển đổi thành data URL
const dataURL = canvas.toDataURL('image/png');
console.log('Data URL:', dataURL);

// Tạo link download
const link = document.createElement('a');
link.download = 'video-thumbnail.png';
link.href = dataURL;
link.click();
