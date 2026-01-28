let s = function(p) {}
new p5(s);

let flowers = [];

function preload(){
    emoji = loadImage ("dove.png");
}

function setup() {
    createCanvas(windowWidth, windowHeight);
    imageMode(CENTER);
    emoji.resize(emoji.width/3, emoji.height/3);
}

// function setup () {
//   createCanvas(400, 400);
//   flowerPower();
// }

function draw () {
  background ("lightblue");
  updateAndDrawFlowers();
  image(emoji, mouseX, mouseY);
  
}
// function draw() {
//     background(240);
// }

function mousePressed () {
  let flower1 = createFlower();
  flower1.x = mouseX;
  flower1.y = mouseY;
  flowers.push(flower1);
}

function updateAndDrawFlowers() {
  for (let i = 0; i <= flowers.length - 1; i++) {
    let flower = flowers[i];
    drawFlower(flower);
    flower.lifespan -= 1;
  
    if (flower.lifespan <=0) {
      flowers.splice(i,1);
    }
  }
}

function flowerPower(){
  for(let i = 0; i < 30; i++){
    let flower1 = createFlower(random(400),random(400));
    append(flowers, flower1);
  }
}
function createFlower() {
  let flower = {
    x: random(20,380),
    y: random(20,380),
    size: random(20,85),
    lifespan: random(255,300),
    color: color(random(255),random(255),random(255))
  };
  return flower;
}

function drawFlower(flower) {
  noStroke();
  fill(flower.color);
  
  ellipse(flower.x, flower.y, flower.size / 2, flower.size);
  ellipse(flower.x, flower.y, flower.size, flower.size / 2);

  fill(255,204,0);
  circle(flower.x,flower.y,flower.size / 2);
  
  flower.size = flower.size * 0.99;
}







// let shapeColor

// function setup() {
//   createCanvas(600, 400);
//     // background
//   background(230,200,210);
//   frameRate(600);
  
//   shapeColor = color(245, 10, 90)
// }

// function draw() {
  
//   // ellipse
//   noStroke();
//   fill(250,200,90,50); 
//   triangle(mouseX,mouseY, 58, 20, 86, 75);
  
//   // ellipse
//   // noStroke();
//   // fill(250,200,90,50);
//   // ellipse (mouseX,mouseY,25,25);
           
//   // rectangle
//   fill (shapeColor);
//   rect(400,100,50,50);
// }
// function mousePressed () {
//   shapeColor = color(random(255),random(255),random(255))
// }
