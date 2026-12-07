class HeartUIGameObject extends RectGameObject{
    constructor(){
    super("HeartUI", [], "UI")
    
    this.addComponent(new HeartUIController())
    this.addComponent(new TextLabel(), {text: "♡ ♡ ♡", font:"50px Arial", fillStyle:"red"})
    this.transform.anchorMin = new Vector2(1,0)
    this.transform.anchorMax = new Vector2(1,0)

    this.transform.offsetUpperLeft = new Vector2(-180,48)
    this.transform.offsetLowerRight= new Vector2(-178,50)
    this.transform.useLetterBoxing = true
    }
}