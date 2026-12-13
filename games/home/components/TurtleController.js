class TurtleController extends Component{
    
    direction = 1
    speed = 300
    state = "swimming"
    stateTimer = 0
    swimmingDuration = 4
    warningDuration = 1
    submergedDuration = 2

    start(){
        
    }

    update(){

        // Move the turtle horizontally
        this.transform.position.x +=
            Time.deltaTime * this.speed * this.direction

        // Reset position when leaving the movement area
        if(this.direction === 1 &&
           this.transform.position.x > 2000){

            this.transform.position.x = -2000
        }

        if(this.direction === -1 &&
           this.transform.position.x < -2000){

            this.transform.position.x = 2000
        }

        // Track how long the turtle has been in its state
        this.stateTimer += Time.deltaTime

        let polygon = this.gameObject.getComponent(Polygon)

        // Finite State Machine
        if(this.state === "swimming"){

            polygon.fillStyle = "green"

            if(this.stateTimer >= this.swimmingDuration){
                this.state = "warning"
                this.stateTimer = 0
            }
        }

        else if(this.state === "warning"){

            polygon.fillStyle = "yellow"

            if(this.stateTimer >= this.warningDuration){
                this.state = "submerged"
                this.stateTimer = 0
            }
        }

        else if(this.state === "submerged"){

            polygon.fillStyle = "darkblue"

            if(this.stateTimer >= this.submergedDuration){
                this.state = "swimming"
                this.stateTimer = 0
            }
        }
    }

    isSafe(){
        return this.state !== "submerged"
    }
}
