let angle, aSpeed, r,g,b,d;
let orb1, orb2;
let posX, posY;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  angleMode (DEGREES);
  angle = 0;
  aSpeed = 5;
  posX = random (0,width);
  posY = random (0,height);

  //create objects
  orb1 = new circ(posX,posY);
  orb2 = new circ(posX,posY);

}

function draw() {
background(90, 105, 157, 50);

d = sinMap(30,40);
r = sinMap(20,255);
g = sinMap(100,150);
b = sinMap(50,50);

orb1.display(r,g,b,d);
orb1.update(20);
orb1.bounce();

d = sinMap(10,80);
r = sinMap(200,255);
g = sinMap(20,150);
b = sinMap(100,150);

orb2.display(r,g,b,d);
orb2.update(10);
orb2.bounce();

angle += aSpeed;

}


function sinMap(start2,stop2){

  let mymap;

  mymap = map(sin(angle),-1,1,start2,stop2);

  return mymap;

}