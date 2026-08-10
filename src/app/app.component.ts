import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { PublicacionesService } from './Services/publicaciones-service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppComponent {
  constructor(private publicacionesServices: PublicacionesService) {
    this.inicializarApp();
  }

  async inicializarApp() {
    await this.publicacionesServices.iniciarPlugin();
  }
}
