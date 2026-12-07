class RoadLineGameObject extends GameObject{
    constructor(){
        super("RoadLineGameObject", [], "default")

        this.addComponent(new RoadLine())
        //this.addComponent(new Polygon(), {fillStyle: 'magenta', points: Assets.triangle})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new RoadLineGameObjectController)
        //this.transform.scale = new Vector2(1,1)
    }
}
