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
}
