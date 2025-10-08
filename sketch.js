let angle1, angle2, angle3, angle4;
let columnSize, rowsize;
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  columnSize = width/8;
  rowsize = height/8;
  angle1 = 45;
  angle2 = 0;
  angle3 = 0;
  angle4 = 0;
}

function draw() {
background(30, 70, 100);
 stroke(255);
 //grid
 for (let i = 1; i < 8; i++){
   line(i*columnSize, 0, i*columnSize, height);
 }
 for (let i = 1; i < 8; i++){
   line(0, i*columnSize, width, i*columnSize);
 }
 noStroke();
 //triangle
 fill(94, 13, 11);
 triangle(0, 0, 0, height, width, height);
 fill(114, 168, 224);
 triangle(columnSize * 3, rowsize * 3, width, rowsize * 3, width, height);

 //rectangles
 fill(158, 30, 12);
 rect(0, rowsize * 6, columnSize * 5, rowsize * 2);
 fill(18, 88, 158);
 rect(0, rowsize * 3, columnSize * 3, rowsize * 3);

  //red rect rotate
 push();
 translate(columnSize*4, rowsize*3.5)
 fill(224, 95, 39);
 rectMode(CENTER);
 rotate(angle1);
 rect(0, 0, columnSize*3, rowsize * 4);
 pop();

 //white rect rotate

 push();
 translate(columnSize*4, rowsize*5)
 fill(232, 223, 179);
 rectMode(CENTER);
 rotate(angle2);
 rect(0, 0, columnSize*2, rowsize * 3);
 pop();
 angle1 += 1;
 angle2 -= 0.5;
}
