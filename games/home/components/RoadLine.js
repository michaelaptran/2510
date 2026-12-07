class RoadLine extends Component{
    width = 2200
    lineWidth = 8
    dashLength = 80
    gapLength = 60
    strokeStyle = "white"

    draw(ctx) {
        ctx.save()

        ctx.strokeStyle = this.strokeStyle
        ctx.lineWidth = this.lineWidth
        
        // Set the line dash pattern
        ctx.setLineDash([this.dashLength, this.gapLength])

        ctx.beginPath()
        ctx.moveTo(-this.width / 2, 0)
        ctx.lineTo(this.width / 2, 0)
        ctx.stroke()

        ctx.restore()
    }
}
