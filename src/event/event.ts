import {CodeColors} from '../model/colors';

export interface WorkflowController {
    restart(): void;

    doGuess(guess: CodeColors[]): void;

    code(): CodeColors[];
}

export interface GameEventListener {
    started(): void;

    guessMade(guess: CodeColors[]): void;

    finishedAsWon(code: CodeColors[]): void;

    finishedAsLost(code: CodeColors[]): void;
}
