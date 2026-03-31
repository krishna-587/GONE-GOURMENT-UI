import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private readonly apiBase = 'http://localhost:8080/api';

  restaurants: RestaurantDTO[] = [];
  locations: LocationDTO[] = [];
  cities: string[] = [];

  selectedBrandCode = '';
  selectedCity = '';
  selectedLocationIds: number[] = [];

  unavailableItems: UnavailableItemDTO[] = [];
  filteredUnavailableItems: UnavailableItemDTO[] = [];
  searchQuery = '';

  isLoadingBrands = false;
  isLoadingLocations = false;
  isLoadingItems = false;
  hasSubmitted = false;

  formError = '';
  itemsError = '';

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.loadRestaurants();
  }

  get canSubmit(): boolean {
    return !!this.selectedBrandCode && !!this.selectedCity && !this.isLoadingItems;
  }

  loadRestaurants(): void {
    this.isLoadingBrands = true;
    this.http.get<RestaurantDTO[]>(`${this.apiBase}/restaurants`).subscribe({
      next: (restaurants) => {
        this.restaurants = (restaurants ?? []).filter((restaurant) => restaurant.isActive !== false);
        this.isLoadingBrands = false;
      },
      error: () => {
        this.formError = 'Unable to load restaurant brands. Please try again.';
        this.isLoadingBrands = false;
      }
    });
  }

  onBrandChange(): void {
    this.selectedCity = '';
    this.selectedLocationIds = [];
    this.cities = [];
    this.locations = [];
    this.unavailableItems = [];
    this.filteredUnavailableItems = [];
    this.searchQuery = '';
    this.hasSubmitted = false;
    this.itemsError = '';
    this.formError = '';

    if (!this.selectedBrandCode) {
      return;
    }

    this.loadLocations(this.selectedBrandCode);
  }

  loadLocations(brandCode: string): void {
    this.isLoadingLocations = true;
    this.http.get<LocationDTO[]>(`${this.apiBase}/restaurants/${brandCode}/locations`).subscribe({
      next: (locations) => {
        this.locations = (locations ?? []).filter((location) => location.isActive !== false);
        const citySet = new Set(this.locations.map((location) => location.city).filter(Boolean) as string[]);
        this.cities = Array.from(citySet).sort((a, b) => a.localeCompare(b));
        this.isLoadingLocations = false;
      },
      error: () => {
        this.formError = 'Unable to load cities for the selected brand.';
        this.isLoadingLocations = false;
      }
    });
  }

  onCityChange(): void {
    this.itemsError = '';
    this.unavailableItems = [];
    this.filteredUnavailableItems = [];
    this.searchQuery = '';
    this.hasSubmitted = false;

    if (!this.selectedCity) {
      this.selectedLocationIds = [];
      return;
    }

    this.selectedLocationIds = this.locations
      .filter((location) => location.city === this.selectedCity)
      .map((location) => location.id)
      .filter((id): id is number => typeof id === 'number');
  }

  submit(): void {
    this.formError = '';
    this.itemsError = '';

    if (!this.selectedBrandCode || !this.selectedCity) {
      this.formError = 'Please select both a brand and a city.';
      return;
    }

    if (!this.selectedLocationIds.length) {
      this.formError = 'No active locations were found for the selected city.';
      return;
    }

    this.isLoadingItems = true;
    this.hasSubmitted = true;
    this.unavailableItems = [];
    this.filteredUnavailableItems = [];
    this.searchQuery = '';

    this.http.post<BulkUnavailableItemsResponse>(`${this.apiBase}/unavailable-items/get-by-multiple-locations`, {
      restaurantBrandCode: this.selectedBrandCode,
      locationIds: this.selectedLocationIds
    }).subscribe({
      next: (response) => {
        const locationData = response?.locationData ?? {};
        const allItems = Object.values(locationData)
          .flatMap((entry) => entry?.unavailableItems ?? []);
        this.unavailableItems = allItems;
        this.applySearchFilter();
        this.isLoadingItems = false;
      },
      error: () => {
        this.itemsError = 'Unable to fetch unavailable items. Please try again.';
        this.isLoadingItems = false;
      }
    });
  }

  onSearchChange(): void {
    this.applySearchFilter();
  }

  private applySearchFilter(): void {
    const query = this.searchQuery.trim().toLowerCase();

    if (!query) {
      this.filteredUnavailableItems = [...this.unavailableItems];
      return;
    }

    this.filteredUnavailableItems = this.unavailableItems.filter((item) => {
      const name = item.item?.itemName?.toLowerCase() ?? '';
      const reason = item.reason?.toLowerCase() ?? '';
      return name.includes(query) || reason.includes(query);
    });
  }
}

interface RestaurantDTO {
  id: number | null;
  brandName: string;
  brandCode: string;
  description?: string;
  isActive?: boolean;
}

interface LocationDTO {
  id: number | null;
  locationCode: string;
  locationName: string;
  address?: string;
  city: string;
  state?: string;
  postalCode?: string;
  isActive?: boolean;
}

interface ItemDTO {
  id?: number | null;
  itemCode?: string;
  itemName?: string;
  description?: string;
  category?: string;
  price?: number;
  isActive?: boolean;
}

interface UnavailableItemDTO {
  id?: number | null;
  item?: ItemDTO;
  reason?: string;
  unavailableFrom?: string;
  unavailableUntil?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface UnavailableItemsResponse {
  success: boolean;
  message?: string;
  unavailableItems?: UnavailableItemDTO[];
  totalCount?: number;
  restaurantBrandCode?: string;
  locationId?: number;
}

interface BulkUnavailableItemsResponse {
  success: boolean;
  message?: string;
  locationData?: Record<string, UnavailableItemsResponse>;
  totalLocationsQueried?: number;
  successfulLocations?: number;
  errorLocations?: string[];
}
