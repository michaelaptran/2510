class LogsGameObject extends GameObject{
    constructor(){
        super("Logs", ["Log"], "default")
        this.addComponent(new LogsController())
        this.addComponent(new Polygon(), {fillStyle:"brown", points:[
            new Vector2(-55,-15),
            new Vector2(-55,15),
            new Vector2(55,15),
            new Vector2(55,-15),
        ]})
        this.addComponent(new Collider(), {isTrigger: true})
    }
}