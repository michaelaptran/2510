class Level01 extends Scene{

constructor() {
    super()

    this.instantiate(new HeartUIGameObject())
    // Road Level
    this.instantiate(new RoadGameObject(), new Vector2(0, 0))
    const startGrass = this.instantiate(
    new GrassGameObject(), new Vector2(0, 2100)
    )
    startGrass.transform.scale = new Vector2(4000, 100)

    //The roadlines 
    // Road lines
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 1850))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 1750))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 1650))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 1550))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 1450))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 1350))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 1250))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 1150))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 1050))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 950))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 850))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 750))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 650))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 550))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 450))
    this.instantiate(new RoadLineGameObject(), new Vector2(0, 350))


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
    this.instantiate(new HealthCoinGameObject(),new Vector2(600, 500))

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
    // Checkpoint grass
    const checkpointGrass = this.instantiate(
    new GrassGameObject(), new Vector2(0, -100)
    )
    checkpointGrass.transform.scale = new Vector2(4000, 400)


    // Water Level
    this.instantiate(new WaterGameObject(), new Vector2(0, -1000))


        // First row - introductory logs
    let log1 = this.instantiate(new LogsGameObject(), new Vector2(-500, -600))
    log1.getComponent(LogsController).direction = 1
    log1.getComponent(LogsController).speed = 250
    log1.transform.scale = new Vector2(3, 2)

    let log2 = this.instantiate(new LogsGameObject(), new Vector2(200, -600))
    log2.getComponent(LogsController).direction = 1
    log2.getComponent(LogsController).speed = 250
    log2.transform.scale = new Vector2(4, 2)

    let log3 = this.instantiate(new LogsGameObject(), new Vector2(900, -600))
    log3.getComponent(LogsController).direction = 1
    log3.getComponent(LogsController).speed = 250
    log3.transform.scale = new Vector2(3, 2)


    // Second row - longer logs
    let log4 = this.instantiate(new LogsGameObject(), new Vector2(-300, -700))
    log4.getComponent(LogsController).direction = -1
    log4.getComponent(LogsController).speed = 300
    log4.transform.scale = new Vector2(5, 2)

    let log5 = this.instantiate(new LogsGameObject(), new Vector2(400, -700))
    log5.getComponent(LogsController).direction = -1
    log5.getComponent(LogsController).speed = 300
    log5.transform.scale = new Vector2(4, 2)

    let log6 = this.instantiate(new LogsGameObject(), new Vector2(1100, -700))
    log6.getComponent(LogsController).direction = -1
    log6.getComponent(LogsController).speed = 300
    log6.transform.scale = new Vector2(5, 2)


    // Third row - Submerging turtles

    let turtle1 = this.instantiate(
        new TurtleGameObject(), new Vector2(-1600, -800)
    )
    turtle1.getComponent(TurtleController).direction = 1
    turtle1.getComponent(TurtleController).speed = 250
    turtle1.transform.scale = new Vector2(3, 1)


    let turtle2 = this.instantiate(
        new TurtleGameObject(), new Vector2(-800, -800)
    )
    turtle2.getComponent(TurtleController).direction = 1
    turtle2.getComponent(TurtleController).speed = 250
    turtle2.getComponent(TurtleController).stateTimer = 1
    turtle2.transform.scale = new Vector2(3, 1)


    let turtle3 = this.instantiate(
        new TurtleGameObject(), new Vector2(0, -800)
    )
    turtle3.getComponent(TurtleController).direction = 1
    turtle3.getComponent(TurtleController).speed = 250
    turtle3.getComponent(TurtleController).stateTimer = 2
    turtle3.transform.scale = new Vector2(3, 1)


    let turtle4 = this.instantiate(
        new TurtleGameObject(), new Vector2(800, -800)
    )
    turtle4.getComponent(TurtleController).direction = 1
    turtle4.getComponent(TurtleController).speed = 250
    turtle4.getComponent(TurtleController).stateTimer = 3
    turtle4.transform.scale = new Vector2(3, 1)


    let turtle5 = this.instantiate(
        new TurtleGameObject(), new Vector2(1600, -800)
    )
    turtle5.getComponent(TurtleController).direction = 1
    turtle5.getComponent(TurtleController).speed = 250
    turtle5.getComponent(TurtleController).stateTimer = 0.5
    turtle5.transform.scale = new Vector2(3, 1)


    // Fourth row - mixed log lengths
    let log10 = this.instantiate(new LogsGameObject(), new Vector2(-400, -900))
    log10.getComponent(LogsController).direction = -1
    log10.getComponent(LogsController).speed = 350
    log10.transform.scale = new Vector2(3, 2)

    let log11 = this.instantiate(new LogsGameObject(), new Vector2(300, -900))
    log11.getComponent(LogsController).direction = -1
    log11.getComponent(LogsController).speed = 350
    log11.transform.scale = new Vector2(5, 2)

    let log12 = this.instantiate(new LogsGameObject(), new Vector2(1100, -900))
    log12.getComponent(LogsController).direction = -1
    log12.getComponent(LogsController).speed = 350
    log12.transform.scale = new Vector2(2, 2)


    // Fifth row - extra-long logs
    let log13 = this.instantiate(new LogsGameObject(), new Vector2(-500, -1000))
    log13.getComponent(LogsController).direction = 1
    log13.getComponent(LogsController).speed = 300
    log13.transform.scale = new Vector2(5, 2)

    let log14 = this.instantiate(new LogsGameObject(), new Vector2(300, -1000))
    log14.getComponent(LogsController).direction = 1
    log14.getComponent(LogsController).speed = 300
    log14.transform.scale = new Vector2(4, 2)

    let log15 = this.instantiate(new LogsGameObject(), new Vector2(1100, -1000))
    log15.getComponent(LogsController).direction = 1
    log15.getComponent(LogsController).speed = 300
    log15.transform.scale = new Vector2(5, 2)


    // Sixth row - final challenge
    let log16 = this.instantiate(new LogsGameObject(), new Vector2(-300, -1100))
    log16.getComponent(LogsController).direction = -1
    log16.getComponent(LogsController).speed = 500
    log16.transform.scale = new Vector2(2, 2)

    let log17 = this.instantiate(new LogsGameObject(), new Vector2(400, -1100))
    log17.getComponent(LogsController).direction = -1
    log17.getComponent(LogsController).speed = 500
    log17.transform.scale = new Vector2(3, 2)

    let log18 = this.instantiate(new LogsGameObject(), new Vector2(1100, -1100))
    log18.getComponent(LogsController).direction = -1
    log18.getComponent(LogsController).speed = 500
    log18.transform.scale = new Vector2(2, 2)
    
    // Row 7 - Turtles
    let turtle6 = this.instantiate(new TurtleGameObject(), new Vector2(-1600, -1200))
    turtle6.getComponent(TurtleController).direction = 1
    turtle6.getComponent(TurtleController).speed = 300
    turtle6.transform.scale = new Vector2(4, 1)

    let turtle7 = this.instantiate(new TurtleGameObject(), new Vector2(-800, -1200))
    turtle7.getComponent(TurtleController).direction = 1
    turtle7.getComponent(TurtleController).speed = 300
    turtle7.getComponent(TurtleController).stateTimer = 1
    turtle7.transform.scale = new Vector2(3, 1)

    let turtle8 = this.instantiate(new TurtleGameObject(), new Vector2(0, -1200))
    turtle8.getComponent(TurtleController).direction = 1
    turtle8.getComponent(TurtleController).speed = 300
    turtle8.getComponent(TurtleController).stateTimer = 2
    turtle8.transform.scale = new Vector2(4, 1)

    let turtle9 = this.instantiate(new TurtleGameObject(), new Vector2(800, -1200))
    turtle9.getComponent(TurtleController).direction = 1
    turtle9.getComponent(TurtleController).speed = 300
    turtle9.getComponent(TurtleController).stateTimer = 3
    turtle9.transform.scale = new Vector2(3, 1)

    let turtle10 = this.instantiate(new TurtleGameObject(), new Vector2(1600, -1200))
    turtle10.getComponent(TurtleController).direction = 1
    turtle10.getComponent(TurtleController).speed = 300
    turtle10.getComponent(TurtleController).stateTimer = 0.5
    turtle10.transform.scale = new Vector2(4, 1)


    // Row 8 - Long logs
    let log19 = this.instantiate(new LogsGameObject(), new Vector2(-1500, -1300))
    log19.getComponent(LogsController).direction = -1
    log19.getComponent(LogsController).speed = 350
    log19.transform.scale = new Vector2(5, 2)

    let log20 = this.instantiate(new LogsGameObject(), new Vector2(-500, -1300))
    log20.getComponent(LogsController).direction = -1
    log20.getComponent(LogsController).speed = 350
    log20.transform.scale = new Vector2(6, 2)

    let log21 = this.instantiate(new LogsGameObject(), new Vector2(500, -1300))
    log21.getComponent(LogsController).direction = -1
    log21.getComponent(LogsController).speed = 350
    log21.transform.scale = new Vector2(5, 2)

    let log22 = this.instantiate(new LogsGameObject(), new Vector2(1500, -1300))
    log22.getComponent(LogsController).direction = -1
    log22.getComponent(LogsController).speed = 350
    log22.transform.scale = new Vector2(6, 2)


    // Row 9 - Short and fast logs
    let log23 = this.instantiate(new LogsGameObject(), new Vector2(-1600, -1400))
    log23.getComponent(LogsController).direction = 1
    log23.getComponent(LogsController).speed = 450
    log23.transform.scale = new Vector2(2, 2)

    let log24 = this.instantiate(new LogsGameObject(), new Vector2(-800, -1400))
    log24.getComponent(LogsController).direction = 1
    log24.getComponent(LogsController).speed = 450
    log24.transform.scale = new Vector2(3, 2)

    let log25 = this.instantiate(new LogsGameObject(), new Vector2(0, -1400))
    log25.getComponent(LogsController).direction = 1
    log25.getComponent(LogsController).speed = 450
    log25.transform.scale = new Vector2(2, 2)

    let log26 = this.instantiate(new LogsGameObject(), new Vector2(800, -1400))
    log26.getComponent(LogsController).direction = 1
    log26.getComponent(LogsController).speed = 450
    log26.transform.scale = new Vector2(3, 2)

    let log27 = this.instantiate(new LogsGameObject(), new Vector2(1600, -1400))
    log27.getComponent(LogsController).direction = 1
    log27.getComponent(LogsController).speed = 450
    log27.transform.scale = new Vector2(2, 2)


    // Row 10 - Faster submerging turtles
    let turtle11 = this.instantiate(new TurtleGameObject(), new Vector2(-1600, -1500))
    turtle11.getComponent(TurtleController).direction = -1
    turtle11.getComponent(TurtleController).speed = 350
    turtle11.getComponent(TurtleController).swimmingDuration = 3
    turtle11.transform.scale = new Vector2(3, 1)

    let turtle12 = this.instantiate(new TurtleGameObject(), new Vector2(-800, -1500))
    turtle12.getComponent(TurtleController).direction = -1
    turtle12.getComponent(TurtleController).speed = 350
    turtle12.getComponent(TurtleController).swimmingDuration = 3
    turtle12.getComponent(TurtleController).stateTimer = 1
    turtle12.transform.scale = new Vector2(3, 1)

    let turtle13 = this.instantiate(new TurtleGameObject(), new Vector2(0, -1500))
    turtle13.getComponent(TurtleController).direction = -1
    turtle13.getComponent(TurtleController).speed = 350
    turtle13.getComponent(TurtleController).swimmingDuration = 3
    turtle13.getComponent(TurtleController).stateTimer = 2
    turtle13.transform.scale = new Vector2(4, 1)

    let turtle14 = this.instantiate(new TurtleGameObject(), new Vector2(800, -1500))
    turtle14.getComponent(TurtleController).direction = -1
    turtle14.getComponent(TurtleController).speed = 350
    turtle14.getComponent(TurtleController).swimmingDuration = 3
    turtle14.getComponent(TurtleController).stateTimer = 0.5
    turtle14.transform.scale = new Vector2(3, 1)

    let turtle15 = this.instantiate(new TurtleGameObject(), new Vector2(1600, -1500))
    turtle15.getComponent(TurtleController).direction = -1
    turtle15.getComponent(TurtleController).speed = 350
    turtle15.getComponent(TurtleController).swimmingDuration = 3
    turtle15.getComponent(TurtleController).stateTimer = 1.5
    turtle15.transform.scale = new Vector2(4, 1)


    // Row 11 - Mixed-size logs
    let log28 = this.instantiate(new LogsGameObject(), new Vector2(-1500, -1600))
    log28.getComponent(LogsController).direction = 1
    log28.getComponent(LogsController).speed = 400
    log28.transform.scale = new Vector2(4, 2)

    let log29 = this.instantiate(new LogsGameObject(), new Vector2(-500, -1600))
    log29.getComponent(LogsController).direction = 1
    log29.getComponent(LogsController).speed = 400
    log29.transform.scale = new Vector2(2, 2)

    let log30 = this.instantiate(new LogsGameObject(), new Vector2(500, -1600))
    log30.getComponent(LogsController).direction = 1
    log30.getComponent(LogsController).speed = 400
    log30.transform.scale = new Vector2(5, 2)

    let log31 = this.instantiate(new LogsGameObject(), new Vector2(1500, -1600))
    log31.getComponent(LogsController).direction = 1
    log31.getComponent(LogsController).speed = 400
    log31.transform.scale = new Vector2(3, 2)


    // Goal
    // Final grassy riverbank
    let goalGrass = this.instantiate(new GrassGameObject(), new Vector2(0, -2200))
    goalGrass.transform.scale = new Vector2(4000, 500)

    // Left lily pad
    let goal1 = this.instantiate(new GoalGameObject(), new Vector2(-400, -1800))
    goal1.transform.scale = new Vector2(1.5, 1)

    // Middle lily pad
    let goal2 = this.instantiate(new GoalGameObject(), new Vector2(0, -1800))
    goal2.transform.scale = new Vector2(1.5, 1)

    // Right lily pad
    let goal3 = this.instantiate(new GoalGameObject(), new Vector2(400, -1800))
    goal3.transform.scale = new Vector2(1.5, 1)


    // Level Controller
    this.instantiate(new LevelControllerGameObject())

}
}