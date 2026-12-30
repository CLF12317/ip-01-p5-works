// 包豪斯 · 可玩交互构成海报
let baseUnit = 30;          // 基础模数，所有图形尺寸基准
let time = 0;               // 全局时间轴，驱动律动动画
let colorSetIndex = 0;      // 配色索引
let particleList = [];      // 粒子数组，存放散开的小粒子
let particleOn = false;     // 粒子特效开关
let chaosRotate = false;    // 乱舞旋转模式开关

// 三套配色：经典包豪斯 / 柔和莫兰迪 / 暗黑霓虹
let colorPalettes = [
  {
    bg: [242, 237, 224],
    red: [212, 32, 42],
    blue: [38, 74, 162],
    yellow: [248, 208, 42],
    orange: [230, 90, 50],
    indigo: [28, 38, 98],
    dark: [25, 25, 25],
    teal: [45, 120, 140]
  },
  {
    bg: [235, 232, 226],
    red: [185, 80, 80],
    blue: [70, 95, 145],
    yellow: [220, 195, 110],
    orange: [200, 120, 90],
    indigo: [60, 65, 100],
    dark: [50, 50, 50],
    teal: [70, 130, 140]
  },
  {
    bg: [30, 30, 35],
    red: [220, 60, 70],
    blue: [60, 110, 190],
    yellow: [255, 220, 70],
    orange: [240, 130, 80],
    indigo: [50, 55, 110],
    dark: [10, 10, 10],
    teal: [60, 150, 160]
  }
];

let scaleGlobal = 1;        // 全局缩放，鼠标滚轮控制
let dragTarget = null;      // 当前正在拖拽的图形
// 存储所有可拖动色块：原始位置 + 当前位置 + 宽高 + 颜色标记
let blocks = [];

function setup() {
  createCanvas(380, 570);   // 固定画布尺寸，和原图一致
  rectMode(CORNER);         // 矩形左上角定位
  ellipseMode(CENTER);      // 圆形圆心定位

  // 把原版所有色块录入数组，做成可拖拽对象
  blocks.push({ox:18, oy:18, w:baseUnit*4, h:baseUnit*6.6, type:"red", x:18, y:18});
  blocks.push({ox:18+baseUnit*4.4, oy:18, w:baseUnit*2.4, h:baseUnit*4.4, type:"blue", x:18+baseUnit*4.4, y:18});
  blocks.push({ox:18+baseUnit*4.4, oy:18+baseUnit*4.4, w:baseUnit*2.4, h:baseUnit*2.2, type:"yellow", x:18+baseUnit*4.4, y:18+baseUnit*4.4});
  blocks.push({ox:18+baseUnit*7.2, oy:18, w:baseUnit*1.6, h:baseUnit*2.8, type:"orange", x:18+baseUnit*7.2, y:18});
  blocks.push({ox:18+baseUnit*7.2, oy:18+baseUnit*2.8, w:baseUnit*1.6, h:baseUnit*3.6, type:"indigo", x:18+baseUnit*7.2, y:18+baseUnit*2.8});
  blocks.push({ox:18+baseUnit*4.4, oy:18+baseUnit*6.8, w:baseUnit*4.4, h:baseUnit*3.2, type:"dark", x:18+baseUnit*4.4, y:18+baseUnit*6.8});
  blocks.push({ox:18, oy:18+baseUnit*13, w:baseUnit*4.4, h:baseUnit*1.4, type:"teal", x:18, y:18+baseUnit*13});
  blocks.push({ox:18+baseUnit*4.4, oy:18+baseUnit*13, w:baseUnit*3, h:baseUnit*1.4, type:"yellow", x:18+baseUnit*4.4, y:18+baseUnit*13});
  blocks.push({ox:18+baseUnit*7.4, oy:18+baseUnit*13, w:baseUnit*1.4, h:baseUnit*1.4, type:"red", x:18+baseUnit*7.4, y:18+baseUnit*13});
}

function draw() {
  let pal = colorPalettes[colorSetIndex]; // 获取当前配色
  background(pal.bg);        // 绘制背景
  time += 0.025;             // 时间持续增加

  // 粒子更新绘制
  if (particleOn) {
    for(let i = particleList.length - 1; i >= 0; i--){
      let p = particleList[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 1;
      fill(p.c[0], p.c[1], p.c[2], p.life);
      noStroke();
      circle(p.x, p.y, p.size);
      if(p.life <= 0) particleList.splice(i, 1);
    }
  }

  push();
  translate(width/2, height/2);
  scale(scaleGlobal);       // 应用滚轮全局缩放
  translate(-width/2, -height/2);

  // 外层边框
  noFill();
  stroke(pal.dark[0], pal.dark[1], pal.dark[2]);
  strokeWeight(1.2);
  rect(6, 6, width - 12, height - 12);

  // 遍历色块：弹性回弹 + 悬浮高亮 + 绘制
  for(let b of blocks){
    // 弹簧回弹，向原始位置靠拢
    b.x += (b.ox - b.x) * 0.08;
    b.y += (b.oy - b.y) * 0.08;

    // 乱舞模式叠加旋转扰动
    if(chaosRotate){
      b.x += sin(time * 2 + b.ox) * 1.2;
      b.y += cos(time * 2 + b.oy) * 1.2;
    }

    // 判断鼠标是否悬浮在这个块内
    let hover = (mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h);
    noStroke();
    if(hover){
      // 悬浮时提亮，同时生成粒子
      fill(255);
      if(particleOn) spawnParticle(b.x + b.w/2, b.y + b.h/2, pal[b.type]);
    }else{
      fill(pal[b.type]);
    }
    rect(b.x, b.y, b.w, b.h);
  }

  // -------- 圆形组，自主巡游 --------
  noFill();
  stroke(pal.dark);
  strokeWeight(2.4);
  let cx = width / 2 + baseUnit * 0.4 + sin(time * 1.3) * 4;
  let cy = height / 2 - baseUnit * 0.3 + cos(time * 0.9) * 4;
  circle(cx, cy, baseUnit * 3.4);

  noStroke();
  fill(pal.blue);
  circle(cx, cy, baseUnit * 1.2);

  fill(pal.red);
  circle(18 + baseUnit * 1.1 + sin(time * 2.1) * 3, 18 + baseUnit * 9.2, baseUnit * 0.8);
  fill(pal.yellow);
  circle(18 + baseUnit * 8.4, 18 + baseUnit * 11.6 + cos(time * 1.8) * 3, baseUnit * 0.7);
  fill(pal.orange);
  circle(18 + baseUnit * 7.8, 18 + baseUnit * 1.4, baseUnit * 0.6);
  fill(pal.teal);
  circle(18 + baseUnit * 3.2, 18 + baseUnit * 11.4, baseUnit * 0.45);

  // -------- 竖线律动组 --------
  strokeWeight(1.6);
  for (let i = 0; i < 7; i++) {
    let wobble = sin(time + i * 0.6) * 2;
    let x = 18 + baseUnit * 5.4 + i * baseUnit * 0.45 + wobble;
    let y1 = 18 + baseUnit * 7.4;
    let y2 = y1 + baseUnit * 1.8;
    if (i % 3 === 0) stroke(pal.red);
    else if (i % 3 === 1) stroke(pal.blue);
    else stroke(pal.dark);
    line(x, y1, x, y2);
  }

  // -------- 水平短线律动组 --------
  strokeWeight(1.2);
  for (let i = 0; i < 9; i++) {
    let wobble = cos(time + i * 0.4) * 1.2;
    let y = 18 + baseUnit * 11.2 + i * baseUnit * 0.55 + wobble;
    let x1 = 18 + baseUnit * 0.4;
    let x2 = x1 + baseUnit * 1.3;
    if (i % 2 === 0) stroke(pal.dark);
    else stroke(pal.yellow);
    line(x1, y, x2, y);
  }

  // -------- 斜线结构 --------
  stroke(pal.red);
  strokeWeight(2);
  line(18 + baseUnit * 3.2, 18 + baseUnit * 7.2, 18 + baseUnit * 9.2, 18 + baseUnit * 12.2);
  stroke(pal.blue);
  strokeWeight(1);
  line(18 + baseUnit * 3.4, 18 + baseUnit * 7.4, 18 + baseUnit * 9.4, 18 + baseUnit * 12.4);
  stroke(pal.dark);
  strokeWeight(1);
  line(18, 18 + baseUnit * 9.6, 18 + baseUnit * 4, 18 + baseUnit * 9.6);

  pop();

  // 底部提示文字
  fill(pal.dark[0], pal.dark[1], pal.dark[2], 180);
  noStroke();
  textSize(9.5);
  text("拖拽色块 | 滚轮缩放 | 空格:粒子 | C:换色 | T:乱舞 | R:重置", 8, height - 8);
}

// 生成粒子函数
function spawnParticle(x, y, color){
  particleList.push({
    x: x,
    y: y,
    vx: random(-2, 2),
    vy: random(-2, 2),
    size: random(2, 5),
    c: color,
    life: 255
  });
}

// 鼠标按下，拾取色块开始拖拽
function mousePressed(){
  for(let b of blocks){
    if(mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h){
      dragTarget = b;
      break;
    }
  }
}

// 拖拽更新位置
function mouseDragged(){
  if(dragTarget){
    dragTarget.x = mouseX - dragTarget.w / 2;
    dragTarget.y = mouseY - dragTarget.h / 2;
  }
}

// 松开鼠标结束拖拽
function mouseReleased(){
  dragTarget = null;
}

// 鼠标滚轮控制缩放
function mouseWheel(event){
  scaleGlobal += event.delta * -0.001;
  scaleGlobal = constrain(scaleGlobal, 0.4, 1.8);
}

// 键盘交互
function keyPressed(){
  if(key === ' '){
    particleOn = !particleOn;
  }
  if(key === 'c' || key === 'C'){
    colorSetIndex = (colorSetIndex + 1) % colorPalettes.length;
  }
  if(key === 't' || key === 'T'){
    chaosRotate = !chaosRotate;
  }
  if(key === 'r' || key === 'R'){
    scaleGlobal = 1;
    particleList = [];
    particleOn = false;
    chaosRotate = false;
    for(let b of blocks){
      b.x = b.ox;
      b.y = b.oy;
    }
  }
}


