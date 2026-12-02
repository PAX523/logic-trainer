# LOGICTRAINER
Represents an old game which was published under different names: LOGICTRAINER, Mastermind, CodeBreaker. One variant used to be published at the 
time of the German Democratic Republic (GDR). See: https://www.ddr-museum.de/de/objects/1018340

![Photograph of a privately owned LOGICTRAINER game](picture.png "LOGICTRAINER game")  
*Photograph of a privately owned LOGICTRAINER game. This project is independent and is not affiliated with the original manufacturer or the DDR 
Museum.*

The Apache-2.0 license applies to this project's source code. It does not grant rights to third-party names, trademarks, logos, packaging artwork, or 
other material that may appear in the photograph.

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

## Test the deployment

 - Build the package: `npx run build`
 - Start a local web server: `npx http-server ./dist/logic-trainer/browser -p 8080`
