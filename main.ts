function moveSide (Distance: number, X: number, Y: number, L1: number, L2: number, L3: number) {
    kitronik_VIEW128x64.clearLine(L1)
    kitronik_VIEW128x64.clearLine(L2)
    kitronik_VIEW128x64.clearLine(L3)
    kitronik_VIEW128x64.drawRect(10, 10, X + Distance, Y)
}
input.onButtonPressed(Button.A, function () {
    if (moving == false) {
        moving = true
        moveVert(4, 59, 10, 1, 2, 3)
        moveVert(14, 59, 14, 2, 3, 4)
        moveVert(-6, 59, 28, 3, 4, 5)
        moveVert(-6, 59, 22, 3, 4, 5)
        kitronik_VIEW128x64.clearLine(4)
        moveVert(-6, 59, 16, 1, 2, 3)
        moving = false
        basic.pause(300)
    }
})
function moveVert (Distance2: number, X2: number, Y2: number, L12: number, L22: number, L32: number) {
    kitronik_VIEW128x64.clearLine(L12)
    kitronik_VIEW128x64.clearLine(L22)
    kitronik_VIEW128x64.clearLine(L32)
    kitronik_VIEW128x64.drawRect(10, 10, X2, Y2 + Distance2)
}
input.onButtonPressed(Button.B, function () {
    if (moving == false) {
        moving = true
        moveSide(-10, 59, 10, 1, 2, 3)
        moveSide(-10, 49, 10, 1, 2, 3)
        moveSide(10, 39, 10, 1, 2, 3)
        moveSide(10, 49, 10, 1, 2, 3)
        moving = false
        basic.pause(200)
    }
})
input.onPinReleased(TouchPin.P1, function () {
    if (moving == false) {
        moving = true
        moveSide(10, 59, 10, 1, 2, 3)
        moveSide(10, 69, 10, 1, 2, 3)
        moveSide(-10, 79, 10, 1, 2, 3)
        moveSide(-10, 69, 10, 1, 2, 3)
        moving = false
        basic.pause(200)
    }
})
let moving = false
let playmusic = pins.analogReadPin(AnalogReadWritePin.P2) / 5
music.setVolume(playmusic)
let Health2 = 5
let Health = 5
basic.showLeds(`
    # # . # #
    # # . # #
    # # . # #
    # # . # #
    # # . # #
    `)
kitronik_VIEW128x64.clear()
kitronik_VIEW128x64.refresh()
kitronik_VIEW128x64.drawRect(10, 10, 59, 54)
kitronik_VIEW128x64.drawRect(10, 10, 59, 10)
basic.forever(function () {
    if (Health2 == 4) {
        basic.showLeds(`
            # # . # #
            # # . # #
            # # . # #
            # # . # #
            . . . # #
            `)
    }
    if (Health2 == 3) {
        basic.showLeds(`
            # # . # #
            # # . # #
            # # . # #
            . . . # #
            . . . # #
            `)
    }
    if (Health2 == 2) {
        basic.showLeds(`
            # # . # #
            # # . # #
            . . . # #
            . . . # #
            . . . # #
            `)
    }
    if (Health2 == 1) {
        basic.showLeds(`
            # # . # #
            . . . # #
            . . . # #
            . . . # #
            . . . # #
            `)
    }
    if (Health2 == 0) {
        moving = true
        kitronik_VIEW128x64.clearLine(6)
        kitronik_VIEW128x64.clearLine(7)
        kitronik_VIEW128x64.clearLine(8)
        while (true) {
            basic.showLeds(`
                . # # # .
                # . . . #
                . . . . .
                # # . # #
                . . . . .
                `)
            basic.pause(200)
            basic.showLeds(`
                . . . . .
                . . . . .
                . . . . .
                . . . . .
                . . . . .
                `)
        }
    }
})
basic.forever(function () {
    if (Health == 4) {
        basic.showLeds(`
            # # . # #
            # # . # #
            # # . # #
            # # . # #
            # # . . .
            `)
    }
    if (Health == 3) {
        basic.showLeds(`
            # # . # #
            # # . # #
            # # . # #
            # # . . .
            # # . . .
            `)
    }
    if (Health == 2) {
        basic.showLeds(`
            # # . # #
            # # . # #
            # # . . .
            # # . . .
            # # . . .
            `)
    }
    if (Health == 1) {
        basic.showLeds(`
            # # . # #
            # # . . .
            # # . . .
            # # . . .
            # # . . .
            `)
    }
    if (Health == 0) {
        moving = true
        kitronik_VIEW128x64.clearLine(1)
        kitronik_VIEW128x64.clearLine(2)
        kitronik_VIEW128x64.clearLine(3)
        while (true) {
            basic.showLeds(`
                # . . . #
                . # # # .
                . . . . .
                # # . # #
                . . . . .
                `)
            basic.pause(200)
            basic.showLeds(`
                . . . . .
                . . . . .
                . . . . .
                . . . . .
                . . . . .
                `)
        }
    }
})
basic.forever(function () {
    music.setBuiltInSpeakerEnabled(false)
    music.play(music.stringPlayable("B F E D C - C - ", 240), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("B F E B F E B F ", 240), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("B F E B F E B F ", 240), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("B B - A A - C5 C5 ", 240), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("B F E B F E B F ", 240), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("B F E B F E B F ", 240), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("F F - E E E C - ", 240), music.PlaybackMode.UntilDone)
})
basic.forever(function () {
    music.setVolume(playmusic)
    playmusic = pins.analogReadPin(AnalogReadWritePin.P2) / 5
    kitronik_VIEW128x64.show(playmusic)
})
