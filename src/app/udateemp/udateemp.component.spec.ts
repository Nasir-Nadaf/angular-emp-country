import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UdateempComponent } from './udateemp.component';

describe('UdateempComponent', () => {
  let component: UdateempComponent;
  let fixture: ComponentFixture<UdateempComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UdateempComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UdateempComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
