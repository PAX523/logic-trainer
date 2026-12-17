import {
    ChangeDetectionStrategy,
    Component,
    DOCUMENT,
    ElementRef,
    EventEmitter,
    inject,
    Input,
    OnDestroy,
    OnInit,
    Output,
    ViewChild,
    ViewEncapsulation
} from '@angular/core';
import {CodeColors, CodeUtils} from './model/colors';
import {GameController} from './controller/game-controller';
import {LogicTrainerBase} from './component/logicTrainerBase';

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
export class LogicTrainerComponent extends LogicTrainerBase implements OnInit, OnDestroy {
    @Input('zoom-factor') set zoomFactor(value: number) {
        this.setZoom(value);
    }

    @Output('game-started') readonly onStarted = new EventEmitter<void>();
    @Output('game-code-guess-made') readonly onGuessMade = new EventEmitter<CodeColors[]>();
    @Output('game-won') readonly onWon = new EventEmitter<CodeColors[]>();
    @Output('game-lost') readonly onLost = new EventEmitter<CodeColors[]>();

    @ViewChild('debugStatusBar') debugStatusBar!: ElementRef<HTMLElement>;

    private readonly document = inject(DOCUMENT);

    constructor(private readonly host: ElementRef<HTMLElement>) {
        super();
    }

    ngOnInit(): void {
        Object.assign(this.host.nativeElement, {debug: this.exposedDebug});
    }

    ngOnDestroy(): void {
        const host = this.host.nativeElement as HTMLElement & { debug?: () => unknown };
        if (host.debug === this.exposedDebug) delete host.debug;
    }

    protected showDebugStatusBar(): void {
        this.debugStatusBar.nativeElement.style.removeProperty('display');
    }

    private set allowDuplicates(value: boolean) {
        this.controller.allowDuplicates = value;
    }

    private readonly initialFirstGuess = CodeUtils.randomCode(this.codeLength, false);

    private gameWon = false;

    private gameLost = false;

    private get gameEnded() {
        return this.gameWon || this.gameLost;
    }

    private controller = new GameController(this.codeLength, false, this.maximumGuesses, this);

    private get previousGuesses() {
        return this.controller.previousGuesses;
    }

    private currentGuess: CodeColors[] = this.initialFirstGuess;

    protected override get correctCode() {
        return this.controller.code();
    }

    private get remainingGuessesCount() {
        const extra = this.gameEnded ? 0 : 1;
        const remaining = Math.max(0, this.maximumGuesses - this.controller.previousGuesses.length - extra);
        return Array.from({length: remaining}, (_, index) => index);
    }

    private openProjectWebsite() {
        const url = LogicTrainerComponent.WEBSITE;
        const link = this.document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.click();
    }

    private restartGame() {
        this.controller.restart();
    }

    private zoom(inElseOut: boolean) {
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

    private changeInputCodeColor(index: number) {
        this.nextColor(index, this.currentGuess);
    }

    private changeSecretCodeColor(index: number) {
        this.nextColor(index, this.controller.code());
    }

    private nextColor(index: number, code: CodeColors[]) {
        const colors = Object.values(CodeColors) as CodeColors[]
        const currentColor = code[index];
        const currentColorIndex = colors.indexOf(currentColor);
        const newColorIndex = (currentColorIndex + 1 + colors.length) % colors.length;

        code[index] = colors[newColorIndex];
    }

    private setOldGuess(guess: CodeColors[]) {
        this.currentGuess = [...guess];
    }

    private addGuess() {
        this.controller.doGuess(this.currentGuess);
    }

    override started() {
        this.gameWon = false;
        this.gameLost = false;
        this.onStarted.emit();
    }

    override guessMade(guess: CodeColors[]) {
        this.onGuessMade.emit(guess);
    }

    override finishedAsWon(code: CodeColors[]) {
        this.gameWon = true;
        this.onWon.emit(code);
    }

    override finishedAsLost(code: CodeColors[]) {
        this.gameLost = true;
        this.onLost.emit(code);
    }
}
