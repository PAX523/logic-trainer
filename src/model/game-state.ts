import {CodeColors, CodeUtils} from './colors';

export class GameState {
    static readonly CODE_LENGTH = 4;

    private _code: CodeColors[] = [];

    get code(): CodeColors[] {
        return this._code || [];
    }

    constructor(private readonly codeLength = GameState.CODE_LENGTH,
                private readonly allowDuplicates = false) {
        this.restart();
    }

    restart() {
        this._code = CodeUtils.randomCode(this.codeLength, this.allowDuplicates);
    }
}
