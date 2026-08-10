import { Component, OnInit } from '@angular/core';
import { FormularioPublicacionComponent } from '../formulario-publicacion/formulario-publicacion.component';
import { Publicacion } from 'src/app/Interface/Publicacion';
import { PublicacionesService } from 'src/app/Services/publicaciones-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-app-gestionar-publicaciones',
  templateUrl: './app-gestionar-publicaciones.component.html',
  styleUrls: ['./app-gestionar-publicaciones.component.scss'],
  standalone: true,
  imports: [FormularioPublicacionComponent],
})
export class AppGestionarPublicacionesComponent implements OnInit {
  constructor(
    private publicacionesService: PublicacionesService,
    private router: Router,
  ) {}

  ngOnInit() {}
  async onCreatePublicacion($event: Publicacion) {
    const publicacion: Publicacion = {
      titulo: $event.titulo,
      descripcion: $event.descripcion,
      foto: $event.foto,
    };
    try {
      await this.publicacionesService.addPublicacion(publicacion);
      this.router.navigateByUrl('/home');
    } catch (error) {
      throw error;
    }
  }
}
