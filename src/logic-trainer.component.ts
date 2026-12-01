import {ChangeDetectionStrategy, Component, EventEmitter, Output, ViewEncapsulation} from '@angular/core';
import {CodeColors} from './model/colors';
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

    protected get allowDuplicates() {
        return this.controller.allowDuplicates;
    }

    protected set allowDuplicates(value: boolean) {
        this.controller.allowDuplicates = value;
    }

    private controller = new GameController(4, this.allowDuplicates, 7, this);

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
