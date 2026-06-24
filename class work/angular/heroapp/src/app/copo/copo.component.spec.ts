import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CopoComponent } from './copo.component';

describe('CopoComponent', () => {
  let component: CopoComponent;
  let fixture: ComponentFixture<CopoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CopoComponent]
    });
    fixture = TestBed.createComponent(CopoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
