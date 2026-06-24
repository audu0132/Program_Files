import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TmpformComponent } from './tmpform.component';

describe('TmpformComponent', () => {
  let component: TmpformComponent;
  let fixture: ComponentFixture<TmpformComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TmpformComponent]
    });
    fixture = TestBed.createComponent(TmpformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
