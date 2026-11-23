class WaterGameObject extends GameObject{
    constructor(){
        super("Water",[],"default")

        this.addComponent(new WaterController())

        this.addComponent(new Polygon(), {fillStyle:"Blue", points:[
            new Vector2(-4000,-700),
            new Vector2(4000,-700),
            new Vector2(4000,500),
            new Vector2(-4000,500)
        ]})
        
    }
    }
