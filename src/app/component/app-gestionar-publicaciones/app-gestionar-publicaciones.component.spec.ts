import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AppGestionarPublicacionesComponent } from './app-gestionar-publicaciones.component';

describe('AppGestionarPublicacionesComponent', () => {
  let component: AppGestionarPublicacionesComponent;
  let fixture: ComponentFixture<AppGestionarPublicacionesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [AppGestionarPublicacionesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppGestionarPublicacionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
