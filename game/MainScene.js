class MainScene extends Scene{
  constructor(){
    super()
      //The order of the placements of instantiations determine the Z values
    this.instantiate(new BatSymbolGameObject(), new Vector2(0, 0))
    this.instantiate(new TriangleGameObject(), new Vector2(200, 200))
    this.instantiate(new BossEnemyGameObject(), new Vector2(500, 500))
  }
}

