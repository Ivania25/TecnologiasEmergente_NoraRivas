import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnologiaEmergenteNombrealumno } from './tecnologia-emergente-nombrealumno';

describe('TecnologiaEmergenteNombrealumno', () => {
  let component: TecnologiaEmergenteNombrealumno;
  let fixture: ComponentFixture<TecnologiaEmergenteNombrealumno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecnologiaEmergenteNombrealumno]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecnologiaEmergenteNombrealumno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
