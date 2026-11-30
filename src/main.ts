import { createCustomElement } from '@angular/elements';
import { createApplication } from '@angular/platform-browser';

import { LogicTrainerComponent } from './logic-trainer.component';

const tagName = 'logic-trainer';

if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
  const app = await createApplication();

  if (customElements.get(tagName)) {
    app.destroy();
  } else {
    customElements.define(
      tagName,
      createCustomElement(LogicTrainerComponent, { injector: app.injector }),
    );
  }
}
