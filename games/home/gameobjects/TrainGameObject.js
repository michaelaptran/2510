class TrainGameObject extends GameObject{
    constructor(){
        super("Train", ["Car"], "default")
        this.addComponent(new CarController())
        this.addComponent(new Polygon(), {fillStyle:"black", points:[
            new Vector2(15,-10),
            new Vector2(15,20),
            new Vector2(120,20),
            new Vector2(120,-10),
        ]})
        this.addComponent(new Collider())
}
}