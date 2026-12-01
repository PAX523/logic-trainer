import {describe, expect, it} from 'vitest';
import {GameState} from './game-state';

describe('GameState', () => {
    it('create empty', () => {
        const sut = new GameState();
        expect(sut).not.toBeUndefined();
        expect(sut.code?.length).toEqual(GameState.CODE_LENGTH);
    });
});