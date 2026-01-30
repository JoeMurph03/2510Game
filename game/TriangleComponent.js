class TriangleComponent extends Component{
  start(){

  }

  update(){
      //both wasd and arrow keys move player
    if(Input.keysDown.includes("ArrowLeft") || Input.keysDown.includes("KeyA")){
      this.transform.position.x--
    }

    if(Input.keysDown.includes("ArrowRight") || Input.keysDown.includes("KeyD")){
      this.transform.position.x++
    }

    if(Input.keysDown.includes("ArrowUp") || Input.keysDown.includes("KeyW")) {
      this.transform.position.y--
    }
    if(Input.keysDown.includes("ArrowDown") || Input.keysDown.includes("KeyS")){
      this.transform.position.y++
    }
  }

  draw(ctx){

    ctx.save()
    ctx.translate(this.transform.position.x, this.transform.position.y)

    ctx.beginPath()
    ctx.moveTo(100, 150)
    ctx.lineTo(150, 250)
    ctx.lineTo(50, 250)
    ctx.lineTo(100, 150)

    ctx.lineWidth = 5
    ctx.strokeStyle = "teal"
    ctx.stroke()

    ctx.fillStyle = "orange"
    ctx.fill()

    ctx.restore()


  }
}
