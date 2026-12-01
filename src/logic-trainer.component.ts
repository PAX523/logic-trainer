import {ChangeDetectionStrategy, Component, EventEmitter, Output, ViewEncapsulation} from '@angular/core';
import {CodeColors, CodeUtils} from './model/colors';
import {GameEventListener} from './event/event';
import {GameController} from './controller/game-controller';

@Component({
    selector: 'app-logic-trainer',
    encapsulation: ViewEncapsulation.ShadowDom,
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './logic-trainer.component.html',
    styleUrl: './logic-trainer.component.scss',
})
export class LogicTrainerComponent implements GameEventListener {
    @Output('game-started') readonly onStarted = new EventEmitter<void>();
    @Output('game-code-guess-made') readonly onGuessMade = new EventEmitter<CodeColors[]>();
    @Output('game-won') readonly onWon = new EventEmitter<CodeColors[]>();
    @Output('game-lost') readonly onLost = new EventEmitter<CodeColors[]>();

    private readonly codeLength = 4;

    protected get allowDuplicates() {
        return this.controller.allowDuplicates;
    }

    protected set allowDuplicates(value: boolean) {
        this.controller.allowDuplicates = value;
    }

    private readonly initialFirstGuess = CodeUtils.randomCode(this.codeLength, false);

    private controller = new GameController(this.codeLength, false, 7, this);

    protected get lastGuess() {
        return this.controller.lastGuess || this.initialFirstGuess;
    }

    started() {
        this.onStarted.emit();
    }

    guessMade(guess: CodeColors[]) {
        this.onGuessMade.emit(guess);
    }

    finishedAsWon(code: CodeColors[]) {
        this.onWon.emit(code);
    }

    finishedAsLost(code: CodeColors[]) {
        this.onLost.emit(code);
    }
}
