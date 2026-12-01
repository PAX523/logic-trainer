import {GameState} from '../model/game-state';
import {WorkflowController, GameEventListener} from '../event/event';
import {CodeColors} from '../model/colors';

export class GameController implements WorkflowController {
    private _allowDuplicates = false

    set allowDuplicates(value: boolean) {
        this._allowDuplicates = value;
    }

    private readonly state: GameState;

    constructor(private readonly codeLength = GameState.DEFAULT_CODE_LENGTH,
                allowDuplicates = false,
                private readonly maximumGuesses = GameState.DEFAULT_MAX_GUESSES,
                private readonly eventListener: GameEventListener) {
        this.state = new GameState(codeLength, this._allowDuplicates = allowDuplicates, maximumGuesses);
    }

    restart() {
        this.state.restart();
        this.eventListener.started();
    }

    doGuess(guess: CodeColors[]) {
        this.state.addGuess(guess);
        this.eventListener.guessMade(guess);

        if (this.state.codeDetected) {
            this.eventListener.won(this.state.code);
        } else if (this.state.maximumGuessesReached) {
            this.eventListener.lost(this.state.code);
        }
    }

    code() {
        return this.state.code;
    }
}
