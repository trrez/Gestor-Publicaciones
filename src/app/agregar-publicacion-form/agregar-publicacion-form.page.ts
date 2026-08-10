import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
} from '@ionic/angular/standalone';
import { AppGestionarPublicacionesComponent } from '../component/app-gestionar-publicaciones/app-gestionar-publicaciones.component';

@Component({
  selector: 'agregar-publicacion-form',
  templateUrl: './agregar-publicacion-form.page.html',
  styleUrls: ['./agregar-publicacion-form.page.scss'],
  standalone: true,
  imports: [
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonBackButton,
    IonBackButton,
    IonButtons,
    AppGestionarPublicacionesComponent,
  ],
})
export class AgregarPublicacionFormPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
