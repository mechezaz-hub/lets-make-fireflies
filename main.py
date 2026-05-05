Clock = 0

def on_received_number(receivedNumber):
    global Clock
    if Clock < 8:
        Clock += 1
radio.on_received_number(on_received_number)

def on_forever():
    global Clock
    if Clock >= 8:
        radio.send_number(8)
        game.add_score(2)
        basic.pause(200)
        Clock = 0
    else:
        basic.pause(100)
        Clock += 1
basic.forever(on_forever)
