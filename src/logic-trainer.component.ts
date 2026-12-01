import {ChangeDetectionStrategy, Component, EventEmitter, Output, ViewEncapsulation} from '@angular/core';
import {CodeColors} from './model/colors';
import {GameEventListener} from './event/event';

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
