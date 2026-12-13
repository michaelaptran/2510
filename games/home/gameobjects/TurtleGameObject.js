class TurtleGameObject extends GameObject{
    constructor(){
        super("Turtle", ["Turtle"], "default")

        this.addComponent(new TurtleController())

        // Turtle body
        this.addComponent(new Polygon(), {
            fillStyle: "green",
            points: [
                new Vector2(-35, -15),
                new Vector2(-20, -30),
                new Vector2(20, -30),
                new Vector2(35, -15),
                new Vector2(35, 15),
                new Vector2(20, 30),
                new Vector2(-20, 30),
                new Vector2(-35, 15)
            ]
        })

        this.addComponent(new Collider(), {
            isTrigger: true
        })
    }
}