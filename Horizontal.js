class Horizontal{

  constructor(){

    this.estado = 0;

    this.animando = false;

    this.palette = crearPaleta();

  }



  cambiarEstado(){

    this.estado++;

    if(this.estado > 2){

      this.estado = 0;

    }

  }



  nuevaPaleta(){

    this.palette = crearPaleta();

  }



  actualizar(){

    if(this.animando){

      if(frameCount % 4 == 0){

        this.nuevaPaleta();

        this.cambiarEstado();

      }

    }

  }



  dibujar(cx,cy,centR,rW){

    for(let i = N-1; i >= 0; i--){

      let r = centR + (i + 0.5) * rW;

      let c1 = this.palette[i];
      let c2 = this.palette[i+1];

      strokeWeight(rW + 0.5);



      // ESTADO 0

      if(this.estado == 0){

        stroke(c2);

      }



      // ESTADO 1

      else if(this.estado == 1){

        let h = hue(c1);

        let b = brightness(c1);

        stroke(h,100,b);

      }



      // ESTADO 2

      else if(this.estado == 2){

        let h = hue(c2);

        let s = saturation(c2);

        let b = min(
          brightness(c2) + 20,
          100
        );

        stroke(h,s,b);

      }



      // IZQUIERDA

      arc(
        cx,
        cy,
        r*2,
        r*2,
        QUARTER_PI,
        3*QUARTER_PI
      );



      // DERECHA

      arc(
        cx,
        cy,
        r*2,
        r*2,
        PI + QUARTER_PI,
        TWO_PI - QUARTER_PI
      );

    }

  }

}
