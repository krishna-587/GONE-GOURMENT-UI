import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // Remove title tests since AppComponent does not have a 'title' property

  it('should initialize restaurants as empty array', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.restaurants).toEqual([]);
  });

  it('should initialize cities as empty array', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.cities).toEqual([]);
  });

  it('should initialize selectedBrandCode as empty string', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.selectedBrandCode).toBe('');
  });

  it('should initialize selectedCity as empty string', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.selectedCity).toBe('');
  });

  it('should initialize selectedLocationIds as empty array', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.selectedLocationIds).toEqual([]);
  });

  it('should initialize unavailableItems as empty array', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.unavailableItems).toEqual([]);
  });

  it('should initialize filteredUnavailableItems as empty array', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.filteredUnavailableItems).toEqual([]);
  });

  it('should initialize searchQuery as empty string', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.searchQuery).toBe('');
  });

  it('should initialize isLoadingBrands as false', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.isLoadingBrands).toBeFalse();
  });

  it('should initialize isLoadingLocations as false', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.isLoadingLocations).toBeFalse();
  });

  it('should initialize isLoadingItems as false', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.isLoadingItems).toBeFalse();
  });

  it('should initialize hasSubmitted as false', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.hasSubmitted).toBeFalse();
  });

  it('should initialize formError as empty string', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.formError).toBe('');
  });

  it('should initialize itemsError as empty string', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.itemsError).toBe('');
  });

  it('canSubmit should be false initially', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.canSubmit).toBeFalse();
  });
});
