import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumCom } from './alum-com';

describe('AlumCom', () => {
  let component: AlumCom;
  let fixture: ComponentFixture<AlumCom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlumCom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlumCom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
