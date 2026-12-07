class EnemyLaserGameObject extends GameObject{
    constructor(){
        super("Laser", [], "lasers")
        this.addComponent(new LaserController())
        this.addComponent(new Polygon(), {fillStyle:"orange", points:Assets.triangle})
        this.transform.scale = new Vector2(.5,1)
        this.addComponent(new Collider())

    }
}