# Logic Trainer
Represents an old game which was published under different names: Logic Trainer, Mastermind, CodeBreaker

## Develop locally

Run `npm ci` and `npm start`, then open the URL printed by the Angular CLI.
The preview renders the same `<logic-trainer>` custom element that consumers
will use. The starter component lives in `src/logic-trainer.component.ts`.

## Use the web component

After the package is published, install it in your project:

```sh
npm install @pax523/logic-trainer
```

Import the package once in your browser entry point:

```js
import '@pax523/logic-trainer';
```

Then add the element to your page:

```html
<logic-trainer></logic-trainer>
```

For a plain HTML site, copy the built `main.js` to your site and serve it
as a module:

```html
<script type="module" src="./main.js"></script>
<logic-trainer></logic-trainer>
```

## Pack and publish

Run `npm pack` to build the component and create a tarball you can install
in a consumer project. The browser entry point is
`dist/logic-trainer/browser/main.js` and includes the Angular runtime.

Before publishing, make sure `package.json` names the package
`@pax523/logic-trainer`. Sign in with `npm login` if needed, then run
`npm publish --access public`.
