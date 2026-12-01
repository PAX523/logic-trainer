import {CodeColors} from '../model/colors';

export interface WorkflowController {
    restart(): void;

    doGuess(guess: CodeColors[]): void;

    code(): CodeColors[];
}

export interface GameEventListener {
    started(): void;

    guessMade(guess: CodeColors[]): void;

    won(code: CodeColors[]): void;

    lost(code: CodeColors[]): void;
}
