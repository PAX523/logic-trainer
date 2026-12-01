import {CodeColors, CodeUtils, HintColors} from './colors';

export class GameState {
    static readonly DEFAULT_CODE_LENGTH = 4;

    static readonly DEFAULT_MAX_GUESSES = 7;

    private _code: CodeColors[] = [];

    get code(): CodeColors[] {
        return this._code || [];
    }

    private _guesses: PlayerGuess[] = [];

    get guesses() {
        return this._guesses || [];
    }

    get maximumGuessesReached() {
        return this.guesses.length >= this.maximumGuesses;
    }

    get codeDetected() {
        return this.guesses.some(guess => guess.isCorrect);
    }

    constructor(private readonly codeLength = GameState.DEFAULT_CODE_LENGTH,
                private readonly allowDuplicates = false,
                private readonly maximumGuesses = GameState.DEFAULT_MAX_GUESSES) {
        this.restart();
    }

    restart() {
        this._code = CodeUtils.randomCode(this.codeLength, this.allowDuplicates);
        this._guesses = [];
    }

    addGuess(guess: CodeColors[]) {
        this._guesses.push(new PlayerGuess(guess, this.code));
    }
}

export class PlayerGuess {
    private readonly codeLength: number;

    public readonly feedback: HintColors[];

    constructor(public readonly guess: CodeColors[], code: CodeColors[]) {
        this.codeLength = code.length;
        this.feedback = CodeUtils.getHintColors(this.guess, code);
    }

    get isCorrect() {
        return this.feedback.length === this.codeLength && this.feedback.every(hint => hint === HintColors.COLOR_AND_POSITION);
    }
}
