class StartScreenController extends Component{
    start(){
        
    }
    update(){
        if(Input.keysDownThisFrame.includes("Enter")){
            SceneManager.loadScene(Level01)
        }
    }
}
