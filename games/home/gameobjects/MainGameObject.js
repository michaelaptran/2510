class MainGameObject extends GameObject{
    constructor(){
        super("Main", ["Main"], "default")
        this.addComponent(new UpdateComponent())
        this.addComponent(new Polygon(), {fillStyle:"purple", points:[
            //Frog body 
            new Vector2(-30,-20),
            new Vector2(-20,-35),
            new Vector2(-5,-40),
            new Vector2(5,-40),
            new Vector2(20,-35),
            new Vector2(30,-20),
            new Vector2(25,10),
            new Vector2(15,25),
            new Vector2(0,15),
            new Vector2(-15,25),
            new Vector2(-25,10),
        ]})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
    
}
}