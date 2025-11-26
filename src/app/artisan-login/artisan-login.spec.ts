import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtisanLogin } from './artisan-login';

describe('ArtisanLogin', () => {
  let component: ArtisanLogin;
  let fixture: ComponentFixture<ArtisanLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtisanLogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtisanLogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
