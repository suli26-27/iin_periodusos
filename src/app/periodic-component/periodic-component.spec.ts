import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PeriodicComponent } from './periodic-component';

describe('PeriodicComponent', () => {
  let component: PeriodicComponent;
  let fixture: ComponentFixture<PeriodicComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeriodicComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PeriodicComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
