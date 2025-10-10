/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Sultan
 * Created on: Oct 2025
 * This program is like traffic lights
*/


let strip: neopixel.Strip = null
strip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)

// turn all lights off
strip.clear()
strip.show()

// show a happy face to start
basic.showIcon(IconNames.Happy)

// when button A is pressed, show traffic light colors
input.onButtonPressed(Button.A, function () {
    // green light
    strip.setPixelColor(3, neopixel.colors(NeoPixelColors.Green))
    strip.show()
    basic.pause(1000)

    // turn off green, turn on yellow
    strip.setPixelColor(3, neopixel.colors(NeoPixelColors.Black))
    strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Yellow))
    strip.show()
    basic.pause(1000)

    // turn off yellow, turn on red
    strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Black))
    strip.setPixelColor(1, neopixel.colors(NeoPixelColors.Red))
    strip.show()
    basic.pause(1000)

    // turn all lights off
    strip.clear()
    strip.show()

    // show a checkmark when done
    basic.showIcon(IconNames.Yes)
})
