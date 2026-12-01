import { Component, inject } from '@angular/core';
import { FooterComponent } from '../../../core/layout/footer/footer.component';
import { SharedTagsComponent } from '../../../shared/components/shared-tags/shared-tags.component';
import { IngredientsService } from '../../../core/services/ingredients.service';
import { IngredientCardDetailsInterface, IngredientSeasonFilterInterface, IngredientSeasonsInterface } from '../../../shared/interfaces/ingredients.interface';
import { SharedIngredientCardComponent } from '../../../shared/components/shared-ingredient-card/shared-ingredient-card.component';
import { SharedButtonComponent } from '../../../shared/components/shared-button/shared-button.component';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-seasonal-ingredients',
  imports: [SharedButtonComponent, SharedIngredientCardComponent, SharedTagsComponent, FooterComponent, RouterLink, FormsModule],
  templateUrl: './seasonal-ingredients.component.html',
  styleUrl: './seasonal-ingredients.component.css',
})
export class SeasonalIngredientsComponent {
  ingredientService: IngredientsService = inject(IngredientsService);

  seasonalIngredients: IngredientCardDetailsInterface[] = [];
  seasonsDetails: IngredientSeasonsInterface[] = [];

  seasonFilter: IngredientSeasonFilterInterface = {
    season_id: [],
    availability: false
  }

  ngOnInit() {
    this.fetchIngredientSeasons();
    this.fetchSeasonalIngredients();
  }

  fetchIngredientSeasons() {
    this.ingredientService.fetchIngredientSeasons().subscribe({
      next: (response: IngredientSeasonsInterface[] | string) => {
        if (typeof response !== 'string') {
          this.seasonsDetails = response;
        }
      }
    });
  }

  fetchSeasonalIngredients() {
    this.ingredientService.fetchSeasonalIngredients(this.seasonFilter).subscribe({
      next: (response: IngredientCardDetailsInterface[] | string) => {
        if (typeof response !== 'string') {
          this.seasonalIngredients = response;
        }
      }
    });
  }

  applySeasonFilter(season_id: string) {
    if (this.seasonFilter.season_id.includes(season_id)) {
      this.seasonFilter.season_id = this.seasonFilter.season_id.filter(season => season !== season_id);
    } else {
      this.seasonFilter.season_id.push(season_id);
    }
    this.fetchSeasonalIngredients();
  }

  checkFiltersApplied(): boolean {
    return this.seasonFilter.season_id.length > 0 || this.seasonFilter.availability;
  }
}
