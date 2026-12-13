class StartScreen extends Scene {
    constructor() {
        super("black")

        // Game title
        let title = new GameObject("StartTitle")

        title.addComponent(new MultiLineTextLabel(), {
            text: "TURTLE COME HOME",
            fillStyle: "limegreen",
            font: "bold 120px Arial",
            maxWidth: 1600
        })

        this.instantiate(title, new Vector2(-600, -350))

        // Game objective
        let objective = new GameObject("Objective")

        objective.addComponent(new MultiLineTextLabel(), {
            text: "Cross the road, survive the river, and get to the lilypad!",
            fillStyle: "white",
            font: "50px Arial",
            maxWidth: 1400
        })

        this.instantiate(objective, new Vector2(-550, -140))

        // Controls
        let controls = new GameObject("Controls")

        controls.addComponent(new MultiLineTextLabel(), {
            text: "Use the arrow keys to move",
            fillStyle: "white",
            font: "50px Arial",
            maxWidth: 1200
        })

        this.instantiate(controls, new Vector2(-320, 100))

        // Start instructions
        let startText = new GameObject("StartText")

        startText.addComponent(new MultiLineTextLabel(), {
            text: "Press ENTER to Start",
            fillStyle: "limegreen",
            font: "bold 60px Arial",
            maxWidth: 1200
        })

        this.instantiate(startText, new Vector2(-310, 200))

        // Start controller
        let startController = new GameObject("StartController")
        startController.addComponent(new StartScreenController())

        this.instantiate(startController)
    }
}