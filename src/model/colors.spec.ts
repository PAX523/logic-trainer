import {describe, expect, it} from 'vitest';
import {CodeColors, CodeUtils} from './colors';

describe('CodeUtils', () => {
    it('generate empty', () => {
        expect(CodeUtils.randomCode(0)).toEqual([]);
        expect(CodeUtils.randomCode(-1)).toEqual([]);
    });

    it('generate random with repetitions', () => {
        const totalColors = Object.values(CodeColors).length;

        expect(CodeUtils.randomCode(1, true)?.length).toEqual(1);
        expect(CodeUtils.randomCode(2, true)?.length).toEqual(2);
        expect(CodeUtils.randomCode(totalColors, true)?.length).toEqual(totalColors);
        expect(CodeUtils.randomCode(totalColors + 1, true)?.length).toEqual(totalColors);
    });

    it('generate random without repetitions', () => {
        const totalColors = Object.values(CodeColors).length;

        expect(CodeUtils.randomCode(1)?.length).toEqual(1);
        expect(CodeUtils.randomCode(2)?.length).toEqual(2);
        expect(CodeUtils.randomCode(totalColors)?.length).toEqual(totalColors);
        expect(CodeUtils.randomCode(totalColors + 1)?.length).toEqual(totalColors);
    });
});