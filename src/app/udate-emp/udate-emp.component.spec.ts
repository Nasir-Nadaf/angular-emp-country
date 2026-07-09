import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UdateEmpComponent } from './udate-emp.component';

describe('UdateEmpComponent', () => {
  let component: UdateEmpComponent;
  let fixture: ComponentFixture<UdateEmpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UdateEmpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UdateEmpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
