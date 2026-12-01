import {describe, beforeEach, expect, it} from 'vitest';
import {GameController} from './game-controller';
import {GameEventListener} from '../event/event';
import {CodeColors} from '../model/colors';

describe('GameController', () => {
    let gameListener: GameListenerMock;

    const expectMock = (started: number, guesses: number, wins: number, losses: number) => {
        expect(gameListener.starts).toBe(started);
        expect(gameListener.guesses).toBe(guesses);
        expect(gameListener.wins).toBe(wins);
        expect(gameListener.losses).toBe(losses);
    };

    beforeEach(() => {
        gameListener = new GameListenerMock();
    });

    it('generate empty', () => {
        const sut = new GameController(1, false, 3, gameListener);
        expect(sut).toBeTruthy();
    });

    it('play the win path game workflow', () => {
        const sut = new GameController(1, false, 3, gameListener);
        expectMock(0, 0, 0, 0);

        sut.restart();
        const code = sut.code();
        const wrongGuess = [Object.values(CodeColors).find(e => e !== code[0])!];
        const correctGuess = [code[0]];
        expectMock(1, 0, 0, 0);

        sut.doGuess(wrongGuess);
        expectMock(1, 1, 0, 0);

        sut.doGuess(correctGuess);
        expectMock(1, 2, 1, 0);

        sut.doGuess(wrongGuess);
        expectMock(1, 3, 2, 0);

        sut.doGuess(wrongGuess);
        expectMock(1, 4, 3, 0);
    });

    it('play the lose path game workflow', () => {
        const sut = new GameController(1, false, 3, gameListener);
        expectMock(0, 0, 0, 0);

        sut.restart();
        const code = sut.code();
        const wrongGuess = [Object.values(CodeColors).find(e => e !== code[0])!];
        expectMock(1, 0, 0, 0);

        sut.doGuess(wrongGuess);
        expectMock(1, 1, 0, 0);

        sut.doGuess(wrongGuess);
        expectMock(1, 2, 0, 0);

        sut.doGuess(wrongGuess);
        expectMock(1, 3, 0, 1);

        sut.doGuess(wrongGuess);
        expectMock(1, 4, 0, 2);

        sut.doGuess(wrongGuess);
        expectMock(1, 5, 0, 3);
    });
});

class GameListenerMock implements GameEventListener {
    starts = 0;

    guesses = 0;

    wins = 0;

    losses = 0;

    started(): void {
        this.starts++;
    }

    guessMade(guess: CodeColors[]): void {
        this.guesses++;
    }

    finishedAsWon(code: CodeColors[]): void {
        this.wins++;
    }

    finishedAsLost(code: CodeColors[]): void {
        this.losses++;
    }
}
