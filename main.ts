let Clock = 0
radio.onReceivedNumber(function on_received_number(receivedNumber: number) {
    
    if (Clock < 8) {
        Clock += 1
    }
    
})
basic.forever(function on_forever() {
    
    if (Clock >= 8) {
        radio.sendNumber(8)
        game.addScore(2)
        basic.pause(200)
        Clock = 0
    } else {
        basic.pause(100)
        Clock += 1
    }
    
})
