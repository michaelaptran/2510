class HeartUIController extends Component {
    maxHealth = 3

    update() {
        // Find the frog in the current scene
        let main = GameObject.find("Main")

        if (!main) return

        // Retrieve the frog's controller
        let frog = main.getComponent(UpdateComponent)

        if (!frog) return

        // Retrieve the UI's TextLabel component
        let label = this.gameObject.getComponent(TextLabel)

        // Get the frog's current health or returns 0 if undefined
        let health = Math.max(0, frog.health)

        // Create filled and empty hearts
        let fullHearts = "♥ ".repeat(health)
        let emptyHearts = "♡ ".repeat(
            Math.max(0, this.maxHealth - health)
        )

        // Update the displayed hearts
        label.text = fullHearts + emptyHearts
    }
}