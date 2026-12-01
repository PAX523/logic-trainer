import {GameState} from '../model/game-state';
import {GameEventListener, WorkflowController} from '../event/event';
import {CodeColors} from '../model/colors';

export class GameController implements WorkflowController {
    private readonly state: GameState;

    get allowDuplicates() {
        return this.state.allowDuplicates;
    }

    set allowDuplicates(value: boolean) {
        this.state.allowDuplicates = value;
    }

    get lastGuess() {
        return this.state.guesses?.length > 0 ? this.state.guesses[this.state.guesses.length - 1].guess : undefined;
    }

    constructor(codeLength = GameState.DEFAULT_CODE_LENGTH,
                allowDuplicates = false,
                maximumGuesses = GameState.DEFAULT_MAX_GUESSES,
                private readonly eventListener: GameEventListener) {
        this.state = new GameState(codeLength, allowDuplicates, maximumGuesses);
    }

    restart() {
        this.state.restart();
        this.eventListener.started();
    }

    doGuess(guess: CodeColors[]) {
        this.state.addGuess(guess);
        this.eventListener.guessMade(guess);

        if (this.state.codeDetected) {
            this.eventListener.finishedAsWon(this.state.code);
        } else if (this.state.maximumGuessesReached) {
            this.eventListener.finishedAsLost(this.state.code);
        }
    }

    code() {
        return this.state.code;
    }
}
