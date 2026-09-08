import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  IonInput,
  IonItem,
  IonTextarea,
  IonLabel,
  IonButton,
  IonText,
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Publicacion } from 'src/app/Interface/Publicacion';
import { Camera, CameraResultType } from '@capacitor/camera';
import { addIcons } from 'ionicons';
import { addOutline } from 'ionicons/icons';

@Component({
  selector: 'app-formulario-publicacion',
  templateUrl: './formulario-publicacion.component.html',
  styleUrls: ['./formulario-publicacion.component.scss'],
  standalone: true,
  imports: [
    IonButton,
    IonLabel,
    IonTextarea,
    IonInput,
    IonItem,
    CommonModule,
    FormsModule,
    IonText,
  ],
})
export class FormularioPublicacionComponent implements OnInit {
  @Output() onCreate = new EventEmitter<Publicacion>();
  @Input() tituloFormulario: string = 'Titulo';
  tituloStr: string = '';
  descripcionStr: string = '';
  fotoStr: string = '';

  constructor() {
    addIcons({ addOutline });
  }
  ngOnInit() {}

  onClick() {
    try {
      this.onCreate.emit({
        titulo: this.tituloStr,
        descripcion: this.descripcionStr,
        foto: this.fotoStr,
      });
      this.tituloStr = '';
      this.descripcionStr = '';
      this.fotoStr = '';
    } catch (error) {
      throw error;
    }
  }

  async tomarFoto() {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64,
    });

    if (image.base64String != null || image.base64String != undefined) {
      this.fotoStr = image.base64String;
    }
  }
}
