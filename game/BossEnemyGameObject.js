class BossEnemyGameObject extends GameObject{
    constructor(){
        super()
        this.addComponent(new BossEnemyComponent())
    }
}
