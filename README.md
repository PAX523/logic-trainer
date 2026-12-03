# LOGIC TRAINER

Represents an old game which was published under different names: LOGIC TRAINER, Mastermind, CodeBreaker. One variant used to be published at the
time of the German Democratic Republic (GDR). See: https://www.ddr-museum.de/de/objects/1018340

**Demo application:** https://pax523.github.io/logic-trainer/

Goal of the game is to guess a secret code with a limitted number of trials and limitted number of feedbacks for each trial. Feedback is expressed by
black and white pins:

- Black pin: correct color in correct position
- White pin: correct color in wrong position
- Blank: wrong color

![Photograph of a privately owned LOGICT RAINER game](picture.png "LOGIC TRAINER game")  
*(Photograph of a privately owned LOGIC TRAINER board game. This project is independent and is not affiliated with the original manufacturer or the
DDR Museum.)*

The Apache-2.0 license applies to this project's source code. It does not grant rights to third-party names, trademarks, logos, packaging artwork, or
other material that may appear in the photograph.

## Develop locally

- Run `npm run start`, then open the URL printed by the Angular CLI
- The preview renders the same `<logic-trainer>` custom element that consumers will use. The starter component lives in
  `src/logic-trainer.component.ts`

## Use the web component

After the package is published, install it in your project:

```sh
npm install @pax523/logic-trainer
```

Import the package once in your browser entry point:

```js
import '@pax523/logic-trainer';
```

Then add the element to your page (including event listeners if necessary):

```html
<logic-trainer
        zoom-factor="1"

        (game-started)="onStarted()"
        (game-code-guess-made)="onGuessMade($event)"
        (game-won)="onWon($event)"
        (game-lost)="onLost($event)"></logic-trainer>
```

For a plain HTML site, copy the built `main.js` to your site and serve it as a module:

```html
<script type="module" src="./main.js"></script>
<logic-trainer></logic-trainer>

<script>
    const game = document.querySelector('logic-trainer');

    game.addEventListener('game-started', () => {
        console.log('The game started');
    });

    game.addEventListener('game-code-guess-made', (event) => {
        console.log('Guess: ', event.detail);
    });

    game.addEventListener('game-won', (event) => {
        console.log('Winning code:', event.detail);
    });

    game.addEventListener('game-lost', (event) => {
        console.log('Winning code: ', event.detail);
    });

    game.setAttribute('zoom-factor', '0.75'); // to change the default zoom
</script>
```

Or load the script from this demo page:

```html
<script type="module" src="https://pax523.github.io/logic-trainer/main.js"></script>
```

## Test the deployment

- Build the package: `npx run build`
- Start a local web server: `npx http-server ./dist/logic-trainer/browser -p 8080`

## Pack and publish

- Run `npm pack` to build the component and create a tarball you can install in a consumer project. The browser entry point is  
  `dist/logic-trainer/browser/main.js` and includes the Angular runtime.
- For publishing, sign in with `npm login` if needed, then run `npm publish --access public`
