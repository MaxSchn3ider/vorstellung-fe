import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WerdegangComponent } from './werdegang.component';

describe('WerdegangComponent', () => {
  let component: WerdegangComponent;
  let fixture: ComponentFixture<WerdegangComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WerdegangComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WerdegangComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
