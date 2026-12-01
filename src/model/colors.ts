export enum CodeColors {
    RED = '#F00',
    GREEN = '#08b900',
    BLUE = '#3F75FF',
    YELLOW = '#FF0',
    CYAN = '#0FF',
}

const colors = Object.values(CodeColors) as CodeColors[];

export enum HintColors {
    COLOR = '#FFF',
    COLOR_AND_POSITION = '#000'
}

export class CodeUtils {
    static randomCode(length: number, allowDuplicates = false) {
        const usedLength = Math.min(length, Object.values(CodeColors).length);
        return allowDuplicates ? this.randomCodeWithRepetitions(usedLength) : this.randomCodeWithoutRepetitions(usedLength);
    }

    private static randomCodeWithRepetitions(length: number) {
        const result = [] as CodeColors[];
        for (let i = 0; i < length; i++) {
            const randomIndex = this.randomNumber(0, colors.length);
            result.push(colors[randomIndex]);
        }

        return result;
    }

    private static randomCodeWithoutRepetitions(length: number) {
        return this.randomCodeWithRepetitions(length);
    }

    private static randomNumber(minInclusive: number, maxExclusive: number) {
        return Math.floor(Math.random() * (maxExclusive - minInclusive)) + minInclusive;
    }

    static getHintColors(guess: (CodeColors)[], code: (CodeColors)[]) {
        const result = [] as HintColors[];

        const endIndex = Math.max(guess.length, code.length);
        for (let i = 0; i < endIndex; i++) {
            const guessed = i < guess.length ? guess[i] : undefined;
            const real = i < code.length ? code[i] : undefined;

            if (guessed === real) {
                result.splice(0, 0, HintColors.COLOR_AND_POSITION);
            } else if (guessed && code.includes(guessed)) {
                result.push(HintColors.COLOR);
            }
        }

        return result;
    }
}
