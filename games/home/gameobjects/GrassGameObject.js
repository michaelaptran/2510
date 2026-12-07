class GrassGameObject extends GameObject{
    constructor(){
        super("GrassGameObject", [], "default")
        this.addComponent(new Polygon(), {fillStyle:"Green", points:[
            new Vector2(-1,-1),
            new Vector2(1,-1),
            new Vector2(1,1),
            new Vector2(-1,1)
        ]})

        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new GrassGameObjectController)
        //this.transform.scale = new Vector2(1,1)
    }
}
