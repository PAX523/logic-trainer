import {describe, expect, it} from 'vitest';
import {CodeColors, CodeUtils, HintColors} from './colors';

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
        expect(CodeUtils.randomCode(totalColors + 2, true)?.length).toEqual(totalColors);
    });

    it('generate random without repetitions', () => {
        const totalColors = Object.values(CodeColors).length;
        const expectNoRepetitions = (colors: CodeColors[], length: number) => {
            expect(colors?.length).toEqual(length);

            const found = new Set<CodeColors>();
            colors.forEach(color => {
                expect(found.has(color)).toBeFalsy();
                found.add(color);
            });
        }

        expectNoRepetitions(CodeUtils.randomCode(1), 1);
        expectNoRepetitions(CodeUtils.randomCode(2), 2);
        expectNoRepetitions(CodeUtils.randomCode(totalColors), totalColors);
        expectNoRepetitions(CodeUtils.randomCode(totalColors + 1), totalColors);
        expectNoRepetitions(CodeUtils.randomCode(totalColors + 2), totalColors);
    });

    it('compute guess feedback', () => {
        const code = [CodeColors.PURPLE, CodeColors.CYAN, CodeColors.GREEN];

        expect(CodeUtils.getHintColors([], [])?.length).toEqual(0);
        expect(CodeUtils.getHintColors([], code)?.length).toEqual(0);

        expect(CodeUtils.getHintColors([CodeColors.RED, CodeColors.YELLOW, CodeColors.YELLOW], code)?.length).toEqual(0);
        expect(CodeUtils.getHintColors([CodeColors.GREEN, CodeColors.YELLOW, CodeColors.PURPLE], code)).toEqual([HintColors.COLOR, HintColors.COLOR]);
        expect(CodeUtils.getHintColors([CodeColors.RED, CodeColors.CYAN, CodeColors.YELLOW], code)).toEqual([HintColors.COLOR_AND_POSITION]);
        expect(CodeUtils.getHintColors([CodeColors.GREEN, CodeColors.CYAN, CodeColors.PURPLE], code)).toEqual([HintColors.COLOR_AND_POSITION, HintColors.COLOR, HintColors.COLOR]);

        expect(CodeUtils.getHintColors([CodeColors.CYAN], code)).toEqual([HintColors.COLOR]);
        expect(CodeUtils.getHintColors([CodeColors.YELLOW, CodeColors.RED, CodeColors.YELLOW, CodeColors.PURPLE, CodeColors.CYAN], code)).toEqual([HintColors.COLOR, HintColors.COLOR]);
    });
});
