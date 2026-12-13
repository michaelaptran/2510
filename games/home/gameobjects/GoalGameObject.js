class GoalGameObject extends GameObject{
    constructor(){
        super("Goal", ["Goal"], "default")

        //Lily Pad acts as a goal for the frog to reach

        this.addComponent(new Polygon(), {
            fillStyle: "YellowGreen",
            points: [
                new Vector2(50, -25),
                new Vector2(30, -50),
                new Vector2(-30, -50),
                new Vector2(-60, -25),
                new Vector2(-60, 25),
                new Vector2(-30, 50),
                new Vector2(30, 50),
                new Vector2(50, 25),
                new Vector2(0, 0)
            ]
        })

        //differs from the what is shown in game, but the collider is smaller than the lily pad to make it easier for the player to reach the goal
        this.addComponent(new Collider(), {
            isTrigger: true,
            points: [
                new Vector2(-60, -25),
                new Vector2(-30, -50),
                new Vector2(30, -50),
                new Vector2(50, -25),
                new Vector2(50, 25),
                new Vector2(30, 50),
                new Vector2(-30, 50),
                new Vector2(-60, 25)
            ]
        })
    }
}