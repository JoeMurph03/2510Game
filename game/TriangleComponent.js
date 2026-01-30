class TriangleComponent extends Component{
  start(){

  }

  update(){
    //console.log(Input.keyDown)
    if(Input.keysDown.includes("ArrowLeft")){
      this.transform.position.x--
    }

    if(Input.keysDown.includes("ArrowRight")){
      this.transform.position.x++
    }

    if(Input.keysDown.includes("ArrowUp")){
      this.transform.position.y--
    }
    if(Input.keysDown.includes("ArrowDown")){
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
