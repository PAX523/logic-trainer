import {describe, expect, it} from 'vitest';
import {GameState, PlayerGuess} from './game-state';
import {CodeColors, HintColors} from './colors';

describe('GameState', () => {
    it('create empty', () => {
        const sut = new GameState();
        expect(sut).not.toBeUndefined();
        expect(sut.code?.length).toEqual(GameState.DEFAULT_CODE_LENGTH);
        expect(sut.guesses?.length).toEqual(0);
    });

    it('add guesses', () => {
        const sut = new GameState(4, false, 7);

        expect(sut.guesses?.length).toEqual(0);
        expect(sut.maximumGuessesReached).toBeFalsy();

        sut.addGuess([CodeColors.CYAN, CodeColors.RED, CodeColors.PURPLE]);
        expect(sut.guesses?.length).toEqual(1);
        expect(sut.maximumGuessesReached).toBeFalsy();

        sut.addGuess([CodeColors.YELLOW, CodeColors.GREEN]);
        expect(sut.guesses?.length).toEqual(2);
        expect(sut.maximumGuessesReached).toBeFalsy();

        sut.addGuess([CodeColors.YELLOW]);
        sut.addGuess([CodeColors.GREEN]);
        sut.addGuess([CodeColors.PURPLE]);
        sut.addGuess([CodeColors.CYAN]);
        expect(sut.guesses?.length).toEqual(6);
        expect(sut.maximumGuessesReached).toBeFalsy();

        sut.addGuess([CodeColors.PURPLE]);
        expect(sut.guesses?.length).toEqual(7);
        expect(sut.maximumGuessesReached).toBeTruthy();

        sut.addGuess([CodeColors.RED]);
        expect(sut.guesses?.length).toEqual(8);
        expect(sut.maximumGuessesReached).toBeTruthy();
    });

    it('check guess correct', () => {
        const sut = new GameState(4, false, 7);

        expect(sut.guesses?.length).toEqual(0);
        expect(sut.codeDetected).toBeFalsy();

        sut.addGuess([CodeColors.BROWN]);
        expect(sut.guesses?.length).toEqual(1);
        expect(sut.codeDetected).toBeFalsy();

        sut.addGuess([CodeColors.RED]);
        expect(sut.guesses?.length).toEqual(2);
        expect(sut.codeDetected).toBeFalsy();

        sut.addGuess(sut.code);
        expect(sut.guesses?.length).toEqual(3);
        expect(sut.codeDetected).toBeTruthy();

        sut.addGuess([CodeColors.RED]);
        expect(sut.guesses?.length).toEqual(4);
        expect(sut.codeDetected).toBeTruthy();
    });
});

describe('PlayerGuess', () => {
    it('create a guess', () => {
        // no duplicates
        let code = [CodeColors.PURPLE, CodeColors.RED, CodeColors.CYAN];

        let sut = new PlayerGuess([CodeColors.CYAN, CodeColors.RED, CodeColors.PURPLE], code);
        expect(sut.feedback).toEqual([HintColors.COLOR_AND_POSITION, HintColors.COLOR, HintColors.COLOR]);

        sut = new PlayerGuess([CodeColors.YELLOW, CodeColors.GREEN], code);
        expect(sut.feedback).toEqual([]);

        // with duplicates
        code = [CodeColors.PURPLE, CodeColors.RED, CodeColors.PURPLE, CodeColors.RED];

        sut = new PlayerGuess([CodeColors.RED, CodeColors.PURPLE, CodeColors.RED, CodeColors.PURPLE], code);
        expect(sut.feedback).toEqual([HintColors.COLOR, HintColors.COLOR, HintColors.COLOR, HintColors.COLOR]);

        sut = new PlayerGuess([CodeColors.PURPLE, CodeColors.YELLOW, CodeColors.PURPLE, CodeColors.CYAN], code);
        expect(sut.feedback).toEqual([HintColors.COLOR_AND_POSITION, HintColors.COLOR_AND_POSITION]);

        sut = new PlayerGuess([CodeColors.RED, CodeColors.YELLOW, CodeColors.GREEN, CodeColors.CYAN], code);
        expect(sut.feedback).toEqual([HintColors.COLOR]);

        sut = new PlayerGuess([CodeColors.RED, CodeColors.RED, CodeColors.PURPLE, CodeColors.PURPLE], code);
        expect(sut.feedback).toEqual([HintColors.COLOR_AND_POSITION, HintColors.COLOR_AND_POSITION, HintColors.COLOR, HintColors.COLOR]);

        sut = new PlayerGuess([CodeColors.RED, CodeColors.RED, CodeColors.RED, CodeColors.RED], code);
        expect(sut.feedback).toEqual([HintColors.COLOR_AND_POSITION, HintColors.COLOR_AND_POSITION]);
    });

    it('guess correct', () => {
        const code = [CodeColors.PURPLE, CodeColors.RED, CodeColors.CYAN];

        let sut = new PlayerGuess([], code);
        expect(sut.isCorrect).toBeFalsy();

        sut = new PlayerGuess([CodeColors.GREEN, CodeColors.RED, CodeColors.CYAN], code);
        expect(sut.isCorrect).toBeFalsy();

        sut = new PlayerGuess([CodeColors.PURPLE, CodeColors.RED], code);
        expect(sut.isCorrect).toBeFalsy();

        sut = new PlayerGuess([CodeColors.PURPLE, CodeColors.RED, CodeColors.CYAN], code);
        expect(sut.isCorrect).toBeTruthy();

        sut = new PlayerGuess([CodeColors.PURPLE, CodeColors.RED, CodeColors.CYAN, CodeColors.GREEN], code);
        expect(sut.isCorrect).toBeTruthy();
    });
});
