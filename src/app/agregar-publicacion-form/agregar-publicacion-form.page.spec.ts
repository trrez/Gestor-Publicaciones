import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgregarPublicacionFormPage } from './agregar-publicacion-form.page';

describe('AgregarPublicacionFormPage', () => {
  let component: AgregarPublicacionFormPage;
  let fixture: ComponentFixture<AgregarPublicacionFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AgregarPublicacionFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
