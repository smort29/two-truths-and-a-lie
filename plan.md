# Two Truths and a Lie: Plan

## Goal
A simple browser game where one person enters two truths and a lie, passes the device, and a friend guesses which statement is the lie.

## Who it is for
Me and a friend, taking turns on one shared device.

## Must-have features
1. **Enter and shuffle.** One screen with three labeled text boxes (Truth 1, Truth 2, Lie). On Submit, the app shuffles the three statements.
2. **Cover screen.** A "Pass the device to your friend" screen with a Ready button, so the guesser never sees what was typed.
3. **Guess and reveal.** The guesser sees the three shuffled statements and picks the one they think is the lie. The app says whether the guess was right, points out which statement was the lie, and offers a Play again button that returns to the first screen.

## Nice-to-haves
- Player names (for example, "Sam, it's your turn to guess!")
- A running score across rounds
- Swapping roles automatically after each round
- A fun look: colors, animations, confetti on a correct guess
- A layout that works well on a phone screen

## Out of scope
- Playing on two separate devices or online
- User accounts or logins
- Saving statements or game history after the page is closed
- More than two players
- Built-in lists of example statements
- Anything other than plain HTML, CSS and JavaScript (no frameworks, no server)
