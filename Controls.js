class Controls{
  constructor(){
    this.left=false;
    this.right=false;
    this.front=false;
    this.back=false;

    this.#addKeyBoardListeners();
  }

  #addKeyBoardListeners(){
    document.onkeydown = (e)=>{
      switch(e.key){
        case "ArrowLeft":
          this.left = true;
          break;
        case "ArrowRight":
          this.right=true;
          break;
        case "ArrowUp":
          this.front=true;
          break;
        case "ArrowDown":
          this.back=true;
          break;
      }
    }

    document.onkeyup = (e)=>{
      switch(e.key){
        case "ArrowLeft":
          this.left = false;
          break;
        case "ArrowRight":
          this.right=false;
          break;
        case "ArrowUp":
          this.front=false;
          break;
        case "ArrowDown":
          this.back=false;
          break;
      }
    }
    document.onkeydown = (e)=>{
      switch(e.key){
        case "a":
          this.left = true;
          break;
        case "d":
          this.right=true;
          break;
        case "w":
          this.front=true;
          break;
        case "s":
          this.back=true;
          break;
      }
    }

    document.onkeyup = (e)=>{
      switch(e.key){
        case "a":
          this.left = false;
          break;
        case "d":
          this.right=false;
          break;
        case "w":
          this.front=false;
          break;
        case "s":
          this.back=false;
          break;
      }
    }
  }
}