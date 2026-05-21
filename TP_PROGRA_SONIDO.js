// ----------------------------------------------------
// CONFIG
// ----------------------------------------------------

let N = 55;

let vertical;
let horizontal;

let ambosActivos = false;




// ----------------------------------------------------
// GENERADOR DE PALETA
// ----------------------------------------------------

function crearPaleta(){

  let nueva = [];

  let startHue = random(360);

  for(let i = 0; i <= N; i++){

    let h = (startHue + (i / N) * 720) % 360;

    let s = random(75,100);

    let b = random(80,100);

    nueva.push(
      color(h,s,b)
    );

  }

  return nueva;

}




// ----------------------------------------------------
// SETUP
// ----------------------------------------------------

function setup(){

  let s = min(windowWidth,windowHeight);

  createCanvas(s,s);

  colorMode(HSB,360,100,100);

  noFill();

  strokeCap(SQUARE);

  vertical = new Vertical();

  horizontal = new Horizontal();

}




// ----------------------------------------------------
// DRAW
// ----------------------------------------------------

function draw(){

  background(0,0,100);

  let cx = width / 2;
  let cy = height / 2;

  let maxR = width * 0.49;

  let centR = max(
    3,
    width * 0.008
  );

  let rW = (maxR - centR) / N;



  // --------------------------------
  // ACTUALIZACIÓN
  // --------------------------------

  vertical.actualizar();

  horizontal.actualizar();




  // --------------------------------
  // DIBUJO
  // --------------------------------

  vertical.dibujar(
    cx,
    cy,
    centR,
    rW
  );



  horizontal.dibujar(
    cx,
    cy,
    centR,
    rW
  );




  // --------------------------------
  // CENTRO
  // --------------------------------

  noStroke();

  fill(0);

  circle(
    cx,
    cy,
    centR * 2
  );

}




// ----------------------------------------------------
// CLICK
// ----------------------------------------------------

function mousePressed(){



  // --------------------------------
  // CLICK ARRIBA
  // activa SOLO vertical
  // --------------------------------

  if(mouseY < height / 2){

    ambosActivos = false;

    vertical.animando = true;

    horizontal.animando = false;

  }



  // --------------------------------
  // CLICK ABAJO
  // activa SOLO horizontal
  // --------------------------------

  else{

    ambosActivos = false;

    horizontal.animando = true;

    vertical.animando = false;

  }

}




// ----------------------------------------------------
// BARRA ESPACIADORA
// activa ambos sistemas
// ----------------------------------------------------

function keyPressed(){

  if(key === ' '){

    ambosActivos = !ambosActivos;



    if(ambosActivos){

      vertical.animando = true;

      horizontal.animando = true;

    }



    else{

      vertical.animando = false;

      horizontal.animando = false;

    }

  }

}




// ----------------------------------------------------
// RESIZE
// ----------------------------------------------------

function windowResized(){

  let s = min(windowWidth,windowHeight);

  resizeCanvas(s,s);

}
