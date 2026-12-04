import {ChangeDetectionStrategy, Component, DOCUMENT, ElementRef, EventEmitter, inject, Input, Output, ViewEncapsulation} from '@angular/core';
import {CodeColors, CodeUtils} from './model/colors';
import {GameEventListener} from './event/event';
import {GameController} from './controller/game-controller';
import packageJson from '../package.json';

@Component({
    selector: 'app-logic-trainer',
    encapsulation: ViewEncapsulation.ShadowDom,
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './logic-trainer.component.html',
    styleUrl: './logic-trainer.component.scss',
    host: {
        '[attr.data-app-version]': 'version'
    },
})
export class LogicTrainerComponent implements GameEventListener {
    static readonly WEBSITE = packageJson.homepage;

    readonly version = packageJson.version;

    @Input('zoom-factor') set zoomFactor(value: number) {
        this.setZoom(value);
    }

    @Output('game-started') readonly onStarted = new EventEmitter<void>();
    @Output('game-code-guess-made') readonly onGuessMade = new EventEmitter<CodeColors[]>();
    @Output('game-won') readonly onWon = new EventEmitter<CodeColors[]>();
    @Output('game-lost') readonly onLost = new EventEmitter<CodeColors[]>();

    private readonly codeLength = 4;

    protected readonly maximumGuesses = 7;

    protected readonly characterForInfo = 'ℹ';

    protected readonly characterForReload = '↻';

    protected readonly characterForZoomOut = '−';

    protected readonly characterForZoomIn = '+';

    protected readonly characterForCopy = '⇄';

    protected readonly characterForSubmit = '↩';

    private readonly document = inject(DOCUMENT);

    constructor(private readonly host: ElementRef<HTMLElement>) {
    }

    protected get allowDuplicates() {
        return this.controller.allowDuplicates;
    }

    protected set allowDuplicates(value: boolean) {
        this.controller.allowDuplicates = value;
    }

    private readonly initialFirstGuess = CodeUtils.randomCode(this.codeLength, false);

    protected gameWon = false;

    protected gameLost = false;

    protected get gameEnded() {
        return this.gameWon || this.gameLost;
    }

    private controller = new GameController(this.codeLength, false, this.maximumGuesses, this);

    protected get previousGuesses() {
        return this.controller.previousGuesses;
    }

    private _currentGuess: CodeColors[] = this.initialFirstGuess;

    protected get currentGuess() {
        return this._currentGuess;
    }

    protected get correctCode() {
        return this.controller.code();
    }

    protected get remainingGuessesCount() {
        const extra = this.gameEnded ? 0 : 1;
        const remaining = Math.max(0, this.maximumGuesses - this.controller.previousGuesses.length - extra);
        return Array.from({length: remaining}, (_, index) => index);
    }

    protected openProjectWebsite() {
        const url = LogicTrainerComponent.WEBSITE;
        const link = this.document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.click();
    }

    protected restartGame() {
        this.controller.restart();
    }

    protected zoom(inElseOut: boolean) {
        if (inElseOut) {
            this.setZoom(1.1);
        } else {
            this.setZoom(.9);
        }
    }

    private setZoom(factor: number) {
        const fontSize = this.fontSize;
        if (fontSize !== undefined) {
            this.fontSize = fontSize * factor;
        }
    }

    get fontSize() {
        const valueWithUnit = getComputedStyle(this.host.nativeElement).fontSize;
        if (valueWithUnit !== undefined) {
            return parseFloat(valueWithUnit);
        }

        return undefined;
    }

    private set fontSize(value: number | undefined) {
        if (value === undefined) {
            return;
        }

        this.host.nativeElement.style.fontSize = `${value}px`;
    }

    protected changeInputCodeColor(index: number) {
        this.nextColor(index, this._currentGuess);
    }

    protected changeSecretCodeColor(index: number) {
        this.nextColor(index, this.controller.code());
    }

    protected nextColor(index: number, code: CodeColors[]) {
        const colors = Object.values(CodeColors) as CodeColors[]
        const currentColor = code[index];
        const currentColorIndex = colors.indexOf(currentColor);
        const newColorIndex = (currentColorIndex + 1 + colors.length) % colors.length;

        code[index] = colors[newColorIndex];
    }

    protected setOldGuess(guess: CodeColors[]) {
        this._currentGuess = [...guess];
    }

    protected addGuess() {
        this.controller.doGuess(this._currentGuess);
    }

    started() {
        this.gameWon = false;
        this.gameLost = false;
        this.onStarted.emit();
    }

    guessMade(guess: CodeColors[]) {
        this.onGuessMade.emit(guess);
    }

    finishedAsWon(code: CodeColors[]) {
        this.gameWon = true;
        this.onWon.emit(code);
    }

    finishedAsLost(code: CodeColors[]) {
        this.gameLost = true;
        this.onLost.emit(code);
    }
}
