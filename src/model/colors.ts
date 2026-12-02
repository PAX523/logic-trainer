import {noop} from 'rxjs';

export enum CodeColors {
    RED = '#F00',
    GREEN = '#75FA61',
    YELLOW = '#FF0',
    BROWN = '#A87C66',
    CYAN = '#0FF',
    PURPLE = '#EE8AF8',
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
        const result = [] as CodeColors[];
        const pool = [...colors];

        for (let i = 0; i < length && pool.length > 0; i++) {
            const randomIndex = this.randomNumber(0, pool.length);
            result.push(pool[randomIndex]);
            pool.splice(randomIndex, 1);
        }

        return result;
    }

    private static randomNumber(minInclusive: number, maxExclusive: number) {
        return Math.floor(Math.random() * (maxExclusive - minInclusive)) + minInclusive;
    }

    static getHintColors(guess: CodeColors[], code: CodeColors[]) {
        const result = [] as HintColors[];

        // find: code and position matches
        const remainingCodes = [] as CodeColors[];
        const remainingGuessCodes = [] as CodeColors[];
        const endIndex = Math.max(guess.length, code.length);
        for (let i = 0; i < endIndex; i++) {
            const guessed = i < guess.length ? guess[i] : undefined;
            const real = i < code.length ? code[i] : undefined;

            if (guessed === real) {
                result.splice(0, 0, HintColors.COLOR_AND_POSITION);
            } else {
                real ? remainingCodes.push(real) : noop();
                guessed ? remainingGuessCodes.push(guessed) : noop();
            }
        }

        // find: only code matches (position doesn't)
        for (let i = 0; i < remainingGuessCodes.length; i++) {
            const guessed = remainingGuessCodes[i];
            if (remainingCodes.includes(guessed)) {
                let found = remainingCodes.indexOf(guessed);
                found !== -1 ? remainingCodes.splice(found, 1) : noop()
                result.push(HintColors.COLOR);
            }
        }

        return result;
    }
}
