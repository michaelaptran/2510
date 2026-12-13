class UpdateComponent extends Component{

    health = 3
    isInvulnerable = false
    invulnerabilityTimer = 0
    invulnerabilityDuration = 2
    flashTimer = 0
    flashInterval = 0.15
    gameState = "playing"
    checkpointPosition = new Vector2(0,2100)
    checkpointReached = false
    checkpointY = 200
    currentLog = null



    jump = 100
    start(){


    }
    fixedUpdate(){

        this.currentLog = null
        //console.log(Input.keysDown)



        if (Input.keysDownThisFrame.includes("ArrowUp")){
            this.transform.position.y = this.transform.position.y - this.jump
            //this.transform.rotation = 0
        }
        else if (Input.keysDownThisFrame.includes("ArrowDown")){
            this.transform.position.y = this.transform.position.y + this.jump
            //this.transform.rotation = Math.PI
        }
        else if (Input.keysDownThisFrame.includes("ArrowLeft")){
            this.transform.position.x = this.transform.position.x - this.jump
            //this.transform.rotation = -Math.PI / 2
        }
        else if (Input.keysDownThisFrame.includes("ArrowRight")){
            this.transform.position.x = this.transform.position.x + this.jump
            //this.transform.rotation = Math.PI / 2
        }
    }

    update(){
        if(this.gameState != "playing"){
            if(Input.keysDownThisFrame.includes("KeyR")){
                this.restartGame()
            }
            return
        }


        //Invulnerability timer
        if (this.isInvulnerable) {
            this.invulnerabilityTimer -= Time.deltaTime
            this.flashTimer -= Time.deltaTime

            if (this.flashTimer <= 0) {
                this.setFrogVisibility(!this.gameObject.visible)
                this.flashTimer = this.flashInterval
                
            }

            if (this.invulnerabilityTimer < 0) {
                this.isInvulnerable = false
                this.invulnerabilityTimer = 0
                
                this.setFrogVisibility(true)
            }
        }

        //Collision check for logs and turtles
        if(this.currentLog !== null){
            let platformController

            if(this.currentLog.tags.includes("Log")){
                platformController = this.currentLog.getComponent(LogsController)
            }

            else if(this.currentLog.tags.includes("Turtle")){
                platformController = this.currentLog.getComponent(TurtleController)

                // Recheck safety in case the turtle just submerged
                if(!platformController.isSafe()){
                    this.currentLog = null
                    platformController = null
                }
            }

            // Move frog with the platform
            if(platformController){
                this.transform.position.x +=
                    Time.deltaTime *
                    platformController.speed *
                    platformController.direction
            }
        }

        // Check whether the frog is in the river
        let inWater = this.transform.position.y < -500 &&
                    this.transform.position.y > -1700

        // Drowning
        if(inWater && this.currentLog === null){

            if(this.isInvulnerable){
                this.transform.position =
                    this.checkpointPosition.clone()
            }
            else{
                this.takeDamage()
            }
        }

        // Collision check for cars
        const carGameObjects = GameObject.findGameObjectsWithTag("Car")
        for(const carGameObject of carGameObjects){
           const isCollision = Collisions.isCollisionPolygonPolygon(this.gameObject, carGameObject)

           if(isCollision && !this.isInvulnerable){
                this.takeDamage()
                break
           }
        
        

        }

        //Checkpoint 
        if(!this.checkpointReached && this.transform.position.y <= this.checkpointY){
            this.checkpointReached = true
            this.checkpointPosition = new Vector2(0, 200)

        }
        


        Camera.main.transform.position = this.transform.position.clone()
    }

    restartGame(){
        //Reset health
        this.health = 3

        //Reset invulnerability
        this.isInvulnerable = false
        this.invulnerabilityTimer = 0
        this.flashTimer = 0


        this.setFrogVisibility(true)

        //Reset frog position
        this.checkpointReached = false
        this.checkpointPosition = new Vector2(0,2100)
        this.trasnform.position = this.checkpointPosition.clone()

        //Reset game state
        this.gameState = "playing"
        console.log("Game restarted!")
    }

    setFrogVisibility(visible) {
            this.gameObject.visible = visible
            for(const gameObject of SceneManager.currentScene.gameObjects){
                if(gameObject.transform.parent === this.gameObject.transform){
                    gameObject.visible = visible
                }
            }
        }
        
    takeDamage(){
        //Don't take damage if invulnerable or the game is over
        if (this.isInvulnerable || this.gameState != "playing") {
            return
        }
        this.health--

        //Respawn Frog
        this.transform.position = this.checkpointPosition.clone()

        if(this.health <= 0){
            this.health = 0
            this.gameState = "gameover"
            this.setFrogVisibility(true)
            console.log("Game Over!")
            return
        }

        //Start invulnerability
        this.isInvulnerable = true
        this.invulnerabilityTimer = this.invulnerabilityDuration

        //Start flashing
        this.flashTimer = this.flashInterval
        this.setFrogVisibility(false)
    }
    onTriggerStay(other, minimumTransformVector){

    // Check for logs
    if(other.tags.includes("Log")){
        if(this.currentLog === null){
            this.currentLog = other
        }
    }

    // Check for turtles
    if(other.tags.includes("Turtle")){

        let turtleController =
            other.getComponent(TurtleController)

        if(turtleController.isSafe()){
            if(this.currentLog === null){
                this.currentLog = other
            }
        }
    }


    // Check for health coin
    if(other.name == "HealthCoinGameObject"){
        this.health = Math.min(this.health + 1, 3)

        console.log("health increased")

        other.destroy()
    }
    // Check for goal collision
    if(other.tags.includes("Goal")){
        this.gameState = "gamewon"
        console.log("You won!")
    }
}
}