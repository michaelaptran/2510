class HeartUIGameObject extends RectGameObject{
    constructor(){
    super("HeartUI", [], "UI")
    
    this.transform.anchorMin = new Vector2(1,0)
    this.transform.anchorMax = new Vector2(1,0)

    this.transform.offsetUpperLeft = new Vector2(-150,20)
    this.transform.offsetLowerRight= new Vector2(-20,70)
    }
}