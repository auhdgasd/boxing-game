def on_pin_released_p0():
    global moving
    if moving == False:
        moving = True
        moveSide(10, 59, 10, 1, 2, 3)
        moveSide(10, 69, 10, 1, 2, 3)
        moveSide(-10, 79, 10, 1, 2, 3)
        moveSide(-10, 69, 10, 1, 2, 3)
        moving = False
        basic.pause(200)
    else:
        pass
input.on_pin_released(TouchPin.P0, on_pin_released_p0)

def moveSide(Distance: number, X: number, Y: number, L1: number, L2: number, L3: number):
    kitronik_VIEW128x64.clear_line(L1)
    kitronik_VIEW128x64.clear_line(L2)
    kitronik_VIEW128x64.clear_line(L3)
    kitronik_VIEW128x64.draw_rect(10, 10, X + Distance, Y)

def on_button_pressed_a():
    global moving
    if moving == False:
        moving = True
        moveVert(4, 59, 10, 1, 2, 3)
        moveVert(14, 59, 14, 2, 3, 4)
        moveVert(-6, 59, 28, 3, 4, 5)
        moveVert(-6, 59, 22, 3, 4, 5)
        kitronik_VIEW128x64.clear_line(4)
        moveVert(-6, 59, 16, 1, 2, 3)
        moving = False
        basic.pause(300)
input.on_button_pressed(Button.A, on_button_pressed_a)

def moveVert(Distance2: number, X2: number, Y2: number, L12: number, L22: number, L32: number):
    kitronik_VIEW128x64.clear_line(L12)
    kitronik_VIEW128x64.clear_line(L22)
    kitronik_VIEW128x64.clear_line(L32)
    kitronik_VIEW128x64.draw_rect(10, 10, X2, Y2 + Distance2)

def on_button_pressed_b():
    global moving
    if moving == False:
        moving = True
        moveSide(-10, 59, 10, 1, 2, 3)
        moveSide(-10, 49, 10, 1, 2, 3)
        moveSide(10, 39, 10, 1, 2, 3)
        moveSide(10, 49, 10, 1, 2, 3)
        moving = False
        basic.pause(200)
    else:
        pass
input.on_button_pressed(Button.B, on_button_pressed_b)

moving = False
Health2 = 5
Health = 5
basic.show_leds("""
    # # . # #
    # # . # #
    # # . # #
    # # . # #
    # # . # #
    """)
kitronik_VIEW128x64.clear()
kitronik_VIEW128x64.refresh()
kitronik_VIEW128x64.draw_rect(10, 10, 59, 54)
kitronik_VIEW128x64.draw_rect(10, 10, 59, 10)

def on_forever():
    if Health == 4:
        basic.show_leds("""
            # # . # #
            # # . # #
            # # . # #
            # # . # #
            # # . . .
            """)
    if Health == 3:
        basic.show_leds("""
            # # . # #
            # # . # #
            # # . # #
            # # . . .
            # # . . .
            """)
    if Health == 2:
        basic.show_leds("""
            # # . # #
            # # . # #
            # # . . .
            # # . . .
            # # . . .
            """)
    if Health == 1:
        basic.show_leds("""
            # # . # #
            # # . . .
            # # . . .
            # # . . .
            # # . . .
            """)
    if Health == 0:
        kitronik_VIEW128x64.clear()
        kitronik_VIEW128x64.show("Game Over!", 5)
        while True:
            basic.show_leds("""
                # . . . #
                . # # # .
                . . . . .
                # # . # #
                . . . . .
                """)
            basic.pause(200)
            basic.show_leds("""
                . . . . .
                . . . . .
                . . . . .
                . . . . .
                . . . . .
                """)
basic.forever(on_forever)

def on_forever2():
    global Health
    basic.pause(1000)
    Health += -1
basic.forever(on_forever2)
