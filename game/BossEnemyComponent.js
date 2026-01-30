class BossEnemyComponent extends Component{
    start(){
    }

    update(){

    }

    draw(ctx){

        ctx.save()

        ctx.beginPath()
        ctx.moveTo(500, 500)
        ctx.lineTo(500, 600)
        ctx.lineTo(600, 600)
        ctx.lineTo(600, 500)
        ctx.lineTo(500, 500)

        ctx.lineWidth = 5
        ctx.strokeStyle = "black"
        ctx.stroke()

        ctx.fillStyle = "red"
        ctx.fill()


        ctx.restore()

    }

}

