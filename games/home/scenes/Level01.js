class Level01 extends Scene{
    
constructor() {
    super()

    this.instantiate(new HeartUIGameObject())
    // Road Level
    this.instantiate(new RoadGameObject(), new Vector2(0, 0))
    const startGrass = this.instantiate(new GrassGameObject())
    startGrass.transform.scale = new Vector2(4000,100)
    this.instantiate(startGrass, new Vector2(0,2100))

    //The roadlines (for loop)
    for (let y = 1850; y >= 300; y -= 100) {
    this.instantiate(
        new RoadLineGameObject(),
        new Vector2(0, y)
    )
}


    let car1 = this.instantiate(new CarGameObject(), new Vector2(-1100, 1800))
    car1.getComponent(CarController).direction = 1
    car1.getComponent(CarController).speed = 250

    let car2 = this.instantiate(new CarGameObject(), new Vector2(1100, 1700))
    car2.getComponent(CarController).direction = -1
    car2.getComponent(CarController).speed = 250

    let car3 = this.instantiate(new CarGameObject(), new Vector2(-1100, 1600))
    car3.getComponent(CarController).direction = 1
    car3.getComponent(CarController).speed = 200

    let car4 = this.instantiate(new CarGameObject(), new Vector2(-1100, 1500))
    car4.getComponent(CarController).direction = 1
    car4.getComponent(CarController).speed = 350

    let car5 = this.instantiate(new CarGameObject(), new Vector2(-800, 1500))
    car5.getComponent(CarController).direction = 1
    car5.getComponent(CarController).speed = 350

    let car6 = this.instantiate(new CarGameObject(), new Vector2(1100, 1400))
    car6.getComponent(CarController).direction = -1
    car6.getComponent(CarController).speed = 250

    let car7 = this.instantiate(new CarGameObject(), new Vector2(800, 1400))
    car7.getComponent(CarController).direction = -1
    car7.getComponent(CarController).speed = 250

    let car8 = this.instantiate(new CarGameObject(), new Vector2(1400, 1400))
    car8.getComponent(CarController).direction = -1
    car8.getComponent(CarController).speed = 250

    let car9 = this.instantiate(new CarGameObject(), new Vector2(1800, 1400))
    car9.getComponent(CarController).direction = -1
    car9.getComponent(CarController).speed = 250

    // 3 cars in a row
    let car10 = this.instantiate(new CarGameObject(), new Vector2(-1100, 1300))
    car10.getComponent(CarController).direction = 1
    car10.getComponent(CarController).speed = 500

    let car11 = this.instantiate(new CarGameObject(), new Vector2(-600, 1300))
    car11.getComponent(CarController).direction = 1
    car11.getComponent(CarController).speed = 500

    let car12 = this.instantiate(new CarGameObject(), new Vector2(-900, 1300))
    car12.getComponent(CarController).direction = 1
    car12.getComponent(CarController).speed = 500

    // 3 cars in a row
    let car13 = this.instantiate(new CarGameObject(), new Vector2(1100, 1200))
    car13.getComponent(CarController).direction = -1
    car13.getComponent(CarController).speed = 600

    let car14 = this.instantiate(new CarGameObject(), new Vector2(600, 1200))
    car14.getComponent(CarController).direction = -1
    car14.getComponent(CarController).speed = 600

    let car15 = this.instantiate(new CarGameObject(), new Vector2(900, 1200))
    car15.getComponent(CarController).direction = -1
    car15.getComponent(CarController).speed = 600

    let car16 = this.instantiate(new CarGameObject(), new Vector2(-1100, 1100))
    car16.getComponent(CarController).direction = 1
    car16.getComponent(CarController).speed = 450

    let car17 = this.instantiate(new CarGameObject(), new Vector2(-600, 1100))
    car17.getComponent(CarController).direction = 1
    car17.getComponent(CarController).speed = 450

    let car18 = this.instantiate(new CarGameObject(), new Vector2(1100, 1000))
    car18.getComponent(CarController).direction = -1
    car18.getComponent(CarController).speed = 450

    let car19 = this.instantiate(new CarGameObject(), new Vector2(1400, 1000))
    car19.getComponent(CarController).direction = -1
    car19.getComponent(CarController).speed = 450

    let car20 = this.instantiate(new CarGameObject(), new Vector2(-1100, 900))
    car20.getComponent(CarController).direction = 1
    car20.getComponent(CarController).speed = 350

    let car21 = this.instantiate(new CarGameObject(), new Vector2(-800, 900))
    car21.getComponent(CarController).direction = 1
    car21.getComponent(CarController).speed = 350

    let car22 = this.instantiate(new CarGameObject(), new Vector2(1100, 800))
    car22.getComponent(CarController).direction = -1
    car22.getComponent(CarController).speed = 350

    let car23 = this.instantiate(new CarGameObject(), new Vector2(1700, 800))
    car23.getComponent(CarController).direction = -1
    car23.getComponent(CarController).speed = 350

    let car24 = this.instantiate(new CarGameObject(), new Vector2(800, 800))
    car24.getComponent(CarController).direction = -1
    car24.getComponent(CarController).speed = 350

    let car25 = this.instantiate(new CarGameObject(), new Vector2(-1100, 700))
    car25.getComponent(CarController).direction = 1
    car25.getComponent(CarController).speed = 350

    let car26 = this.instantiate(new CarGameObject(), new Vector2(-800, 700))
    car26.getComponent(CarController).direction = 1
    car26.getComponent(CarController).speed = 350

    let car27 = this.instantiate(new CarGameObject(), new Vector2(-500, 700))
    car27.getComponent(CarController).direction = 1
    car27.getComponent(CarController).speed = 350

    let car28 = this.instantiate(new CarGameObject(), new Vector2(-1500, 700))
    car28.getComponent(CarController).direction = 1
    car28.getComponent(CarController).speed = 350

    let car29 = this.instantiate(new CarGameObject(), new Vector2(1100, 600))
    car29.getComponent(CarController).direction = -1
    car29.getComponent(CarController).speed = 550

    // Troll car that is hard to avoid, it hits the heart
    let car30 = this.instantiate(new CarGameObject(), new Vector2(800, 600), 60 * 360)
    car30.getComponent(CarController).direction = -1
    car30.getComponent(CarController).speed = 550

    let car31 = this.instantiate(new CarGameObject(), new Vector2(500, 600))
    car31.getComponent(CarController).direction = -1
    car31.getComponent(CarController).speed = 550

    let car32 = this.instantiate(new CarGameObject(), new Vector2(1500, 600))
    car32.getComponent(CarController).direction = -1
    car32.getComponent(CarController).speed = 550

    // Spawn health coin object
    this.instantiate(new HealthCoinGameObject(), new Vector2(600, 500), Math.random() * 360)

    let car33 = this.instantiate(new CarGameObject(), new Vector2(-1100, 500))
    car33.getComponent(CarController).direction = 1
    car33.getComponent(CarController).speed = 250

    let car34 = this.instantiate(new CarGameObject(), new Vector2(-600, 500))
    car34.getComponent(CarController).direction = 1
    car34.getComponent(CarController).speed = 250

    let car35 = this.instantiate(new CarGameObject(), new Vector2(1100, 400))
    car35.getComponent(CarController).direction = -1
    car35.getComponent(CarController).speed = 250

    let car36 = this.instantiate(new CarGameObject(), new Vector2(500, 400))
    car36.getComponent(CarController).direction = -1
    car36.getComponent(CarController).speed = 250

    // Checkpoint grass
    const checkpointGrass = this.instantiate(new GrassGameObject())
    checkpointGrass.transform.scale = new Vector2(4000,100)
    this.instantiate(checkpointGrass, new Vector2(0,100))


    // Water Level
    this.instantiate(new WaterGameObject(), new Vector2(0, -1000))

    // First row of logs
    let log1 = this.instantiate(new LogsGameObject(), new Vector2(-500, -600))
    log1.getComponent(LogsController).direction = 1
    log1.getComponent(LogsController).speed = 120

    let log2 = this.instantiate(new LogsGameObject(), new Vector2(200, -600))
    log2.getComponent(LogsController).direction = 1
    log2.getComponent(LogsController).speed = 120

    let log3 = this.instantiate(new LogsGameObject(), new Vector2(900, -600))
    log3.getComponent(LogsController).direction = 1
    log3.getComponent(LogsController).speed = 120

    // Second row of logs (reverse)
    let log4 = this.instantiate(new LogsGameObject(), new Vector2(-300, -700))
    log4.getComponent(LogsController).direction = -1
    log4.getComponent(LogsController).speed = 150

    let log5 = this.instantiate(new LogsGameObject(), new Vector2(400, -700))
    log5.getComponent(LogsController).direction = -1
    log5.getComponent(LogsController).speed = 150

    let log6 = this.instantiate(new LogsGameObject(), new Vector2(1100, -700))
    log6.getComponent(LogsController).direction = -1
    log6.getComponent(LogsController).speed = 150

    // Third row of logs
    let log7 = this.instantiate(new LogsGameObject(), new Vector2(-600, -800))
    log7.getComponent(LogsController).direction = 1
    log7.getComponent(LogsController).speed = 180

    let log8 = this.instantiate(new LogsGameObject(), new Vector2(100, -800))
    log8.getComponent(LogsController).direction = 1
    log8.getComponent(LogsController).speed = 180

    let log9 = this.instantiate(new LogsGameObject(), new Vector2(700, -800))
    log9.getComponent(LogsController).direction = 1
    log9.getComponent(LogsController).speed = 180

    // Fourth row of logs (reverse)
    let log10 = this.instantiate(new LogsGameObject(), new Vector2(-400, -900))
    log10.getComponent(LogsController).direction = -1
    log10.getComponent(LogsController).speed = 100

    let log11 = this.instantiate(new LogsGameObject(), new Vector2(300, -900))
    log11.getComponent(LogsController).direction = -1
    log11.getComponent(LogsController).speed = 100

    let log12 = this.instantiate(new LogsGameObject(), new Vector2(1100, -900))
    log12.getComponent(LogsController).direction = -1
    log12.getComponent(LogsController).speed = 100

    // Fifth row of logs
    let log13 = this.instantiate(new LogsGameObject(), new Vector2(-500, -1000))
    log13.getComponent(LogsController).direction = 1
    log13.getComponent(LogsController).speed = 200

    let log14 = this.instantiate(new LogsGameObject(), new Vector2(300, -1000))
    log14.getComponent(LogsController).direction = 1
    log14.getComponent(LogsController).speed = 200

    let log15 = this.instantiate(new LogsGameObject(), new Vector2(1100, -1000))
    log15.getComponent(LogsController).direction = 1
    log15.getComponent(LogsController).speed = 200

    // Sixth row of logs (reverse)
    let log16 = this.instantiate(new LogsGameObject(), new Vector2(-300, -1100))
    log16.getComponent(LogsController).direction = -1
    log16.getComponent(LogsController).speed = 150

    let log17 = this.instantiate(new LogsGameObject(), new Vector2(400, -1100))
    log17.getComponent(LogsController).direction = -1
    log17.getComponent(LogsController).speed = 150

    let log18 = this.instantiate(new LogsGameObject(), new Vector2(1100, -1100))
    log18.getComponent(LogsController).direction = -1
    log18.getComponent(LogsController).speed = 150


    // Goal
    this.instantiate(new GoalGameObject(), new Vector2(0, -1200))

    this.instantiate(new LevelControllerGameObject())
}
}