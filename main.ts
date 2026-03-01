info.onCountdownEnd(function () {
    game.splash("Hai Vinto!!!")
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, function (sprite, otherSprite) {
    sprites.destroy(mySprite, effects.disintegrate, 1000)
    pause(1000)
    game.gameOver(false)
})
let mySprite4: Sprite = null
let mySprite5: Sprite = null
let mySprite: Sprite = null
info.startCountdown(90)
mySprite = sprites.create(img`
    . . . . f f f f . . . . . 
    . . f f f f f f f f . . . 
    . f f f f f f c f f f . . 
    f f f f f f c c f f f c . 
    f f f c f f f f f f f c . 
    c c c f f f e e f f c c . 
    f f f f f e e f f c c f . 
    f f f b f e e f b f f f . 
    . f 4 1 f 4 4 f 1 4 f . . 
    . f e 4 4 4 4 4 4 e f . . 
    . f f f e e e e f f f . . 
    f e f b 7 7 7 7 b f e f . 
    e 4 f 7 7 7 7 7 7 f 4 e . 
    e e f 6 6 6 6 6 6 f e e . 
    . . . f f f f f f . . . . 
    . . . f f . . f f . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.setBackgroundImage(img`
    bbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbb
    bbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbb
    bbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbb
    bbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbb
    bbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbb
    bbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbb
    bbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddbbbbbbbbbbbbbb
    bbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbdddddddbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbb
    bbbbbbbbbdddddddddddbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbdddddddddbbbbbbbbbbbbdddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbb
    bbbbbbbdddddddddddddddbbbbbbbbbbbbbbbbbbdddddddddddbbbbbbbbbbbbbbbbbbbbbddddbbddddddddddddbbbbbbbbdddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbb
    ddddddddddddddbbddddddddbbbbbbbbbbbbbbbddddddddddddddbbbbbbbbbbbbbbbbbbdddddbbbbbbbdddddddddbbbbddddddbbddddddbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbb
    dddddddddddbbbbbbbddddddddbbbbbbbbbbbbdddddbbbddddddddddbbbbbbbbbbbbbbdddddbbbbbbbbbbddddddddddddddddbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbb
    dddddddddbbbbbbbbbbbddddddddbbbbbbbbbdddddbbbbbbbdddddddddddddbbbbbbbdddddbbbbbbbbbbbbbbddddddddddddbbbbbbbddddddbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbb
    ddbbbbbbbbbbbbbbbbbbbbddddddddbbbbbbdddddbbbbbbbbbbddddddddddddddbbbdddddbbbbbbbbbbbbbbbddddddddddbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbddddddddddddddddbbbbbbbbbbbbbbddddddddddddddddddbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbddddddddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbdddddddddddddbbbbbbbbbbbbbbbbbbbbbdddddddddddbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbdddddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddddbbbbbbbbbbbbbbbbbbbbbbdddddddddddbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbbddddddddddbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbb
    dddbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddddddbbbbbbbbbbbbbbbdddddddbddddddbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbb
    ddddddbbbbbbbbbdddddddddbbbbbbbbbbbbbbbbbbbbbbbbbdddddbdddddddddbbbbbbbbbbbbbbdddddddbbbddddddbbbbbbbbbddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbb
    dddddddbbbbbbdddddddddddddddddbbbbbbbbbbbbbbbbbbdddddbbbdddddddddddbbbbbbbbbbdddddddbbbbbdddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddddbbbbbbbbbbb
    bdddddddbbbbdddddddddddddddddddddddddbbbbbbbbdddddddbbbbbddddddddddddddbbdddddddddddbbbbbbbddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddddddddddddddb
    bbbbdddddddddddddbbbbbddddddddddddddddddddddddddddddbbbbddddddddddddddddddddddddddddbbbbbbbbddddddddddddddbdddddbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbdddddddddddddddd
    bbbbbddddddddddbbbbbbbdddbbbddddddddddddddddddddddbbbbdddddddbbbbddddddddddddddbdddbbbbbbbbbbbbbbbbbbbbdddbbdddddbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbddddddddddddd
    bbbbbbddddddddbbbbbbbbdddbbbbbbbbbbddddddddddddbbbbbbbdddddbbbbbbbbbbddddddbbbbbdddbbbbbbbbbbbbbbbbbbbbdddbbbdddddbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbdddd
    bbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbdddbbbbdddddbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbdd
    bbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbddddbbbbbdddddbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbddddbbbbbbdddddbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbdddbbbbbbbbddddddddbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbddddbbbbbbbbbddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbdddddddddddddddddddbdddbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbdddddddddddbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbdddddddddddddddddddddddddddddddbbbbbbbbbbbbbbbbbbbdddddbbbdddddddddbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbdddddddddddddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbdddddbbbbddddddddddbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbddddddddbbbbbbbdddddddddddddddddbbbbbbbbbbbbbbbbbbbbbdddddbbbbbddddddddddbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbdddddddddbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddbbbbbbbbbbbdddddddddbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddddddbbbbbbdddddddbdddbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbddddddddddddbbbbbbbbbb
    bbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbdddddddddddddddddddbbddddbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbdddddddddddddddddddddd
    bbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbdddddddddddddddbbbbddddbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbdddddbbdddddddddddddddd
    bbbbbbbbbbbbbdddddddddddbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbddddddddddbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbddddbbbbbbbdddddddddddd
    bbbbbbbbbbbbddddddddddddddddbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbdddddddddddddddddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbdddddbbbbbbbddddddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbdddddbbbbbbbbbbbbddddddddddddddddbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbb
    dddddddddddddbbbbbbbbbbdddbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbb
    ddddddddddddbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbdddddddddbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbb
    dddddddddddbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbdddddddddddbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbdddddddddbbbbbbbbbbbbbbbbbbdddddddbbbbbdddddddbbbddddddbbbbdddddddbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbdddddddddddddbbbbbbbbbbbbbbbbddddddddddbbddddddddbbbbdddddddddddddddbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbdddddddddddddddbbbbbbbbbdddddddddddddddbbbbbbbbbbbbbbdddddddddddddddddddddbbbbbbdddddddddddddddbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbddddddddddddddbbbbbbddddddddddbbbbdddddbbbbbbbbbbdddddddddbbddddddddddddbbbbbbbbbddddddddddddddbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbdddbdddddddddddddddddddddddbbbbbbbbdddddddbbbbbdddddddddbbbbbbddddddbdddbbbbbbbbbbbbdddddbbddddbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbddddddddbbbbbbbbbbbbbbddddbbbbbbddddddddddddddddbbbbbbbbbbbddddddddddddddddddbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbddddbdddddbbbbbbbbbbbddddddbbbbbbdddddddddddddbbbbbbbbbbbbbbbddddddddddddddbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbddddbdddddddddddbbbdddddddbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddddbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbddddddddbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbddddbbbbddddddddddddddddddbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbddddddddbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbdddddbbbbbdddddddddddddddbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbddddddddddddbbbdddddd
    bbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbddddddddbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbdddddddddddddddbbddddddd
    bbbbbbbbbbbbbbbbbdddddbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbddddddddddddddddddddddddd
    bbbbbbbbbbbbbdddddddddbbbbbbbbbbdddbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbddddddbbbbbdddddddddddbbb
    bbbbbbbbbddddddddddddbbbbbbbbbbbdddbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddbbbbbbbbbbbbbdddddbbbbbbbbbdddddddbbbbb
    dddddddddddddddddddbbbbbbbbbbbbddddbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbb
    dddddddddddddddbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbdddddddbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbb
    dddddddddddbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbddddddbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbdddddddddbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbdddddddbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbddddbdddddbbbbbbbbbbbbbbbbbddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbddddddbbbbddddbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbddddbbbdddddbbbbbbbbbbbbbbbddddddddddddddbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbdddddddbdddddbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbdddddbbbbddddddbbbbbbbbbbbddddddbbbddddddddddbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbdddddddddddbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbdddddbbbbbbddddddbbbbbbbbbddddddbbbbbbdddddddddddbbbbbbbbbbbdddddddbbbbbbbbbbbbbbdddddddddddbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbdddddbbbbbbbbddddddbdddddbddddddbbbbbbbbbbdddddddddddbbbbbbddddddddbbbbbbbbbbbbbbbbbddddddddddbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbdddddbbbbbbbbbbbdddddddddddddddddbbbbbbbbbbbbbddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbddddddddbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbdddddbbbbbbbbbbbbbdddddddddddddddddbbbbbbbbbbbbbbbddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbdddddddddddbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbdddddbbbbbbbbbbbbbbddddddbdddddbdddddbbbbbbbbbbbbbbbbbdddddddddddddddbbbbbbbbbbbbbbbbbbbbbbdddddddddddddddddbbbbbbddddd
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbddddbbdddddbbbbbbbbbbbbbbbddddbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbdddddbbbddddddddddddddddddddd
    bbbdddddbbbbbbbbbbbbbbbbbbbbbddddbdddddbddddbbbbbbbbbbbbbbbbddddbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbddddddbbbbbbbdddddddddddddddddd
    dddddddddddddbbbbbbbbbbbbbbbdddddbbddddddddbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddbbbbbbbbbbbbbddddddbbbbbbbbbbbbbdddddddddddbb
    ddddddddddddddbbbbbbbbbbbdddddddbbbbdddddbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddddbbbbddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbb
    dddddbdddddddddbbbbbbddddddddddbbbbbdddddbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbddddddddd
    bbbbbbbbbbbddddbbbddddddddddddbbbbbbbddddbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbddddddddbbbbbbbbbbbbbbbbbbbbbbdddddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbdddddddddd
    bbbbbbbbbbbbdddddddddddddddbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbdddddddddddddbbbbddddddddbbbbbbbbbbbbbbbbbbbbbbddddddddddd
    bbbbbbbbbbbbddddddddddddbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbdddddddddddddddddddddddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbb
    bbbbbbbbbbbbddddddddbddddbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbdddddddddddddddddddddddddddbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbdddddddddddddddddddddddddddbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddddbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbdddbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbdddddbbbbbddddbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddddddbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbdddbbbddddddddbbbbdddddbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbdddddddddbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbddddddddddddddddbbdddddbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbdddddddddddbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbddddddddddddddddddddddbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbddddddddddbbddddbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbdddddddddbbbbdddddddddbbbbbbbbbbbbbbbbbdddddddddbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbdddddddddddbbbbddddbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbdddddbbbbbbbbbbbdddddddddbbbbbbbbbbbbbbddddddddddddbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbddddddddddddbbbbbbbddddbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbddddbbbbbbbbbbbbbbddddddddbbbbbbbbbbbbdddddbbddddddddbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbddddddddddbbbbbbbbbbbddddbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbddddbbbbbbbbbbbbbbbbddddddbbbbbbbbbbddddddbbbbbddddddddbbbbbbbbbbbbbbddddddddddbbbbbbbddddddddbbbbbbbbbbbbbbbdddbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbdddddbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbdddddddbbbbbbbbddddddddbbbbbbbbbbbdddddddddddddbbbbddddddbbbbbbbbbbbbbbbbbddddbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbdddddbbbbbbbbbbbbbbbbbbbbdddddbbbbbdddddddbbbbbbbbbbbdddddddbbbbbbbbbbddddbbddddddddddddddddddddbbbbbbbbbbbbbbddddbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddbbbbbbbbbbbbbbbbbbbbdddddddddddddddbbbbbbbbbbbbbbbdddddbbbbbbbbbddddbbbbbbdddddddddddddddddddbbbbbbbbbbbbddddbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbbddddddddddddbbbbbbbbbbbbbbbbbbbddddbbbbbbbdddddbbbbbbbbdddddddddbdddddddbbbbbbbbbbbddddbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddbbbbbbbbbbbbbbbbbbbbddddbbbbbbdddddbbbbbbbbbbbbddddbbbbbbddddddbbbbbbbbbddddbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbbddddbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbddddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddddbbbbbbddddbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbddddbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbdddddbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbddddbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddddddbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddddbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddddbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbb
    `)
let mySprite2 = sprites.create(img`
    ........................
    ........................
    ........................
    ........................
    ..........ffff..........
    ........ff1111ff........
    .......fb111111bf.......
    .......f11111111f.......
    ......fd11111111df......
    ......fd11111111df......
    ......fddd1111dddf......
    ......fbdbfddfbdbf......
    ......fcdcf11fcdcf......
    .......fb111111bf.......
    ......fffcdb1bdffff.....
    ....fc111cbfbfc111cf....
    ....f1b1b1ffff1b1b1f....
    ....fbfbffffffbfbfbf....
    .........ffffff.........
    ...........fff..........
    ........................
    ........................
    ........................
    ........................
    `, SpriteKind.Enemy)
let mySprite3 = sprites.create(img`
    . . f f f . . . . . . . . f f f 
    . f f c c . . . . . . f c b b c 
    f f c c . . . . . . f c b b c . 
    f c f c . . . . . . f b c c c . 
    f f f c c . c c . f c b b c c . 
    f f c 3 c c 3 c c f b c b b c . 
    f f b 3 b c 3 b c f b c c b c . 
    . c b b b b b b c b b c c c . . 
    . c 2 b b b 2 b b c c c c . . . 
    c b b b b b b b b b c c . . . . 
    c b c b b b c b b b b f . . . . 
    f b 1 f f f 1 b b b b f c . . . 
    f b b b b b b b b b b f c c . . 
    . f b b b b b b b b c f . . . . 
    . . f b b b b b b c f . . . . . 
    . . . f f f f f f f . . . . . . 
    `, SpriteKind.Enemy)
mySprite.setPosition(18, 90)
mySprite2.setPosition(112, 89)
mySprite3.setPosition(136, 90)
forever(function () {
    mySprite2.follow(mySprite, 50)
    mySprite3.follow(mySprite, 65)
    music.play(music.createSong(hex`0078000408020100001c00010a006400f4016400000400000000000000000000000000050000044f000000040002192404000800012a08000c00021924100014000319202a14001800012718001c00021920200024000319202a28002c0001192c003000012430003400011934003800012738003c000119`), music.PlaybackMode.UntilDone)
})
forever(function () {
    for (let index = 0; index < 1; index++) {
        pause(60000)
        mySprite5 = sprites.create(img`
            ........................
            ........................
            ........................
            ........................
            ..........ffff..........
            ........ff7777ff........
            .......f77777777f.......
            .......f77777777f.......
            ......f7777777777f......
            ......f7777777777f......
            ......f7777777777f......
            ......f77ff77ff77f......
            ......f77ff77ff77f......
            .......f77777777f.......
            ......fff777777ffff.....
            ....f777777f7f77777f....
            ....f77777ffff77777f....
            ....f7f7ffffff7f7f7f....
            .........ffffff.........
            ...........fff..........
            ........................
            ........................
            ........................
            ........................
            `, SpriteKind.Enemy)
        mySprite5.follow(mySprite, 85)
    }
})
forever(function () {
    pause(30000)
    mySprite4 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . f f f f f . . . . . . . . 
        . . f 1 1 1 1 f f f . . . . . . 
        . f 1 1 1 1 1 1 1 f f . . . . . 
        . f 1 1 1 1 1 1 1 1 f . . . . . 
        . f 1 f 1 1 f 1 1 1 f f . . . . 
        f 1 1 f 1 1 f 1 1 1 1 f . . . . 
        f 1 3 3 1 1 3 3 1 1 1 f . . . . 
        f 1 1 1 1 1 f 1 1 1 1 f . . . . 
        f 1 1 f f f 1 1 1 1 1 f . . . . 
        . f 1 1 1 1 1 1 1 1 1 f . . . . 
        . . f 1 1 1 1 1 1 1 1 1 f . . . 
        . . . f f f f f f f f f f f . . 
        `, SpriteKind.Enemy)
    mySprite4.follow(mySprite, 75)
})
