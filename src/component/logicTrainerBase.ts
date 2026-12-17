import packageJson from '../../package.json';
import {VERSION} from '@angular/core';
import {CodeColors} from '../model/colors';
import {GameEventListener} from '../event/event';

export abstract class LogicTrainerBase implements GameEventListener {
    static readonly WEBSITE = packageJson.homepage;

    readonly version = packageJson.version;

    protected readonly exposedDebug = () => this.enableDebug();

    protected enableDebug() {
        const names = Object.keys(CodeColors) as (keyof typeof CodeColors)[];
        const secretCode = this.correctCode.map(color =>
            names.find(name => CodeColors[name] === color)
        );

        this.showDebugStatusBar();

        return {
            angular: VERSION.full,
            game: this.version,
            website: LogicTrainerBase.WEBSITE,
            savior: 'Jesus Christ',
            secretCode: secretCode,
        };
    }

    protected abstract get correctCode(): CodeColors[];

    protected abstract showDebugStatusBar(): void;

    protected readonly codeLength = 4;

    protected readonly maximumGuesses = 7;

    protected readonly characterForInfo = 'ℹ';

    protected readonly characterForReload = '↻';

    protected readonly characterForZoomOut = '−';

    protected readonly characterForZoomIn = '+';

    protected readonly characterForCopy = '⇄';

    protected readonly characterForSubmit = '↩';

    abstract started(): void;

    abstract guessMade(guess: CodeColors[]): void;

    abstract finishedAsWon(code: CodeColors[]): void;

    abstract finishedAsLost(code: CodeColors[]): void;
}