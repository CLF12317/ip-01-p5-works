// 包豪斯风格静态构成 —— 丰富配色版
// 定义一个有名字的核心变量：基础模数，画面所有元素尺寸、位置都以它为基准，方便整体缩放调整
let baseUnit = 30;

// setup 函数：p5.js 初始化函数，页面加载时只执行一次
function setup() {
  // 创建画布，宽度380像素，高度570像素，固定画幅
  createCanvas(380, 570);
  // noLoop()：关闭循环，只绘制一次画面，做成静态图，不持续刷新
  noLoop();
  // rectMode(CORNER)：矩形绘制模式，rect(x,y,w,h)里x,y代表矩形左上角坐标（默认就是这个，写出来方便理解）
  rectMode(CORNER);
  // ellipseMode(CENTER)：圆形绘制模式，circle(x,y,d)里x,y代表圆心坐标
  ellipseMode(CENTER);
  // 调用我们自己写的绘制构图的函数
  drawBauhausColorComposition();
}

// 自定义函数：绘制整张包豪斯构成画面，把所有绘图代码收纳在这里
function drawBauhausColorComposition() {
  // 设置背景颜色，RGB：242,237,224，暖米白色，模拟包豪斯纸张质感
  background(242, 237, 224);

  // 外层细黑框
  noFill();          // 关闭填充，这个矩形只画边框，内部不填色
  stroke(20);        // 设置线条颜色，20是深黑色（数值0=纯黑，255=纯白）
  strokeWeight(1.2); // 设置线条粗细，单位像素
  rect(6, 6, width - 12, height - 12); // 画外框，上下左右留出6px边距，width/height自动读取画布尺寸

  // ---------------- 主色块区域：矩形块面，包豪斯核心元素 ----------------

  noStroke();        // 关闭描边，色块不要黑轮廓
  fill(212, 32, 42); // 填充色：正红色 RGB
  rect(18, 18, baseUnit * 4, baseUnit * 6.6); // 左上红色大矩形，位置、宽高都用baseUnit计算

  fill(38, 74, 162); // 填充色：钴蓝色 RGB
  rect(18 + baseUnit * 4.4, 18, baseUnit * 2.4, baseUnit * 4.4); // 右上钴蓝矩形

  fill(248, 208, 42); // 填充色：亮黄色 RGB
  rect(18 + baseUnit * 4.4, 18 + baseUnit * 4.4, baseUnit * 2.4, baseUnit * 2.2); // 钴蓝下方黄色矩形

  fill(230, 90, 50); // 填充色：橙红色 RGB
  rect(18 + baseUnit * 7.2, 18, baseUnit * 1.6, baseUnit * 2.8); // 最右侧上方橙红小矩形

  fill(28, 38, 98); // 填充色：深靛蓝色 RGB
  rect(18 + baseUnit * 7.2, 18 + baseUnit * 2.8, baseUnit * 1.6, baseUnit * 3.6); // 橙红下方深靛蓝矩形

  fill(25); // 填充色：深灰近黑色
  rect(18 + baseUnit * 4.4, 18 + baseUnit * 6.8, baseUnit * 4.4, baseUnit * 3.2); // 右下黑色矩形，压住画面重心

  fill(45, 120, 140); // 填充色：蓝绿色 RGB
  rect(18, 18 + baseUnit * 13, baseUnit * 4.4, baseUnit * 1.4); // 底部左侧蓝绿色横条

  fill(250, 210, 35); // 填充色：亮黄色 RGB
  rect(18 + baseUnit * 4.4, 18 + baseUnit * 13, baseUnit * 3, baseUnit * 1.4); // 底部中间黄色横条

  fill(212, 32, 42); // 填充色：正红色 RGB
  rect(18 + baseUnit * 7.4, 18 + baseUnit * 13, baseUnit * 1.4, baseUnit * 1.4); // 底部右侧红色小方块

  // ---------------- 圆形系统：圆形是第二种基础图形 ----------------

  noFill();          // 关闭填充，空心圆环
  stroke(20);        // 线条颜色：深黑
  strokeWeight(2.4); // 线条粗一点
  circle(width / 2 + baseUnit * 0.4, height / 2 - baseUnit * 0.3, baseUnit * 3.4); // 画面中心大圆

  noStroke();        // 关闭描边，实心圆
  fill(38, 74, 162); // 钴蓝色填充
  circle(width / 2 + baseUnit * 0.4, height / 2 - baseUnit * 0.3, baseUnit * 1.2); // 中心大圆里面的蓝色小圆

  fill(212, 32, 42); // 红色填充
  circle(18 + baseUnit * 1.1, 18 + baseUnit * 9.2, baseUnit * 0.8); // 左下小红圆

  fill(248, 208, 42); // 黄色填充
  circle(18 + baseUnit * 8.4, 18 + baseUnit * 11.6, baseUnit * 0.7); // 右下小黄圆

  fill(230, 90, 50); // 橙红色填充
  circle(18 + baseUnit * 7.8, 18 + baseUnit * 1.4, baseUnit * 0.6); // 右上小橙圆

  fill(45, 120, 140); // 蓝绿色填充
  circle(18 + baseUnit * 3.2, 18 + baseUnit * 11.4, baseUnit * 0.45); // 小蓝绿点缀圆

  // ---------------- 循环生成重复元素（for循环）：批量画线，第三种基础图形：直线 ----------------

  strokeWeight(1.6); // 设置线条粗细
  // for循环：i从0开始，i<7时持续执行，i每次+1，一共生成7根竖线
  for (let i = 0; i < 7; i++) {
    // 每一根竖线的x坐标，随着i变大向右偏移，等距排布
    let x = 18 + baseUnit * 5.4 + i * baseUnit * 0.45;
    // 竖线起点y
    let y1 = 18 + baseUnit * 7.4;
    // 竖线终点y
    let y2 = y1 + baseUnit * 1.8;

    // 判断：i除以3余数为0 → 红色线条
    if (i % 3 === 0) {
      stroke(212, 32, 42);
    } 
    // i除以3余数为1 → 蓝色线条
    else if (i % 3 === 1) {
      stroke(38, 74, 162);
    } 
    // 剩下的情况 → 黑色线条
    else {
      stroke(20);
    }
    // 画一根直线 line(起点x,起点y,终点x,终点y)
    line(x, y1, x, y2);
  }

  strokeWeight(1.2); // 换细一点的线条
  // 第二个for循环：一共生成9根水平短线
  for (let i = 0; i < 9; i++) {
    // 每一根水平线的y坐标，随着i变大向下偏移
    let y = 18 + baseUnit * 11.2 + i * baseUnit * 0.55;
    // 水平线起点x
    let x1 = 18 + baseUnit * 0.4;
    // 水平线终点x
    let x2 = x1 + baseUnit * 1.3;

    // 判断奇偶：偶数i黑色线，奇数i黄色线，交替节奏
    if (i % 2 === 0) {
      stroke(20);
    } else {
      stroke(248, 208, 42);
    }
    // 绘制水平短线
    line(x1, y, x2, y);
  }

  // ---------------- 斜线与结构线，动态分割画面 ----------------

  stroke(212, 32, 42); // 红色线条
  strokeWeight(2);     // 粗线
  line(18 + baseUnit * 3.2, 18 + baseUnit * 7.2, 18 + baseUnit * 9.2, 18 + baseUnit * 12.2); // 下层红色斜线

  stroke(38, 74, 162); // 蓝色线条
  strokeWeight(1);     // 细线叠在红线上方，错位叠加
  line(18 + baseUnit * 3.4, 18 + baseUnit * 7.4, 18 + baseUnit * 9.4, 18 + baseUnit * 12.4); // 上层蓝色斜线

  stroke(20);          // 黑色线条
  strokeWeight(1);     // 细线条
  line(18, 18 + baseUnit * 9.6, 18 + baseUnit * 4, 18 + baseUnit * 9.6); // 水平平衡细线
}

