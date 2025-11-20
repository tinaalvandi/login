import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbutePage } from './abute-page';

describe('AbutePage', () => {
  let component: AbutePage;
  let fixture: ComponentFixture<AbutePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbutePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbutePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
