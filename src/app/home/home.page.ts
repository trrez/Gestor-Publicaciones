import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonFabButton,
  IonFab,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonThumbnail,
  IonImg,
  IonButton,
  IonCardContent,
  IonModal,
  IonButtons,
} from '@ionic/angular/standalone';
import { RouterModule } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';

import { addIcons } from 'ionicons';
import { settingsOutline, addCircleOutline } from 'ionicons/icons';
import { Publicacion } from '../Interface/Publicacion';
import { PublicacionesService } from '../Services/publicaciones-service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonButtons,
    IonModal,
    IonButton,
    IonImg,
    IonLabel,
    IonItem,
    IonList,
    IonIcon,
    IonFab,
    IonFabButton,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    RouterModule,
    IonThumbnail,
    CommonModule,
    DatePipe,
    IonCardContent,
  ],
})
export class HomePage {
  publicaciones: Publicacion[] = [];
  isModalOpen: boolean = false;
  publicacionSeleccionada: number = 0;

  constructor(private publicacionService: PublicacionesService) {
    addIcons({ settingsOutline, addCircleOutline });
  }

  abrirModal(id: number) {
    this.isModalOpen = true;
    this.publicacionSeleccionada = id;
  }
  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }

  async borrarPublicacion() {
    try {
      await this.publicacionService.deletePublicacion(
        this.publicacionSeleccionada,
      );
      this.isModalOpen = false;
      await this._actualizar();
    } catch (error) {
      console.log(error);
    }
  }

  async ionViewWillEnter(): Promise<void> {
    try {
      await this._actualizar();
    } catch (error) {
      console.log(error);
    }
  }

  private async _actualizar() {
    this.publicaciones = await this.publicacionService.getPublicaciones();
  }
}
