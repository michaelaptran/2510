class FrogLeftArm extends GameObject {
    constructor() {
        super("FrogLeftArm");

        this.addComponent(new Polygon(), {
            fillStyle: "purple",
            points: [
                new Vector2(-5, -4),
                new Vector2(-15, -12),
                new Vector2(-20, -10),
                new Vector2(-18, -5),
                new Vector2(-5, 4)
            ]
        })
    }
}