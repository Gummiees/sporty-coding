import { Component, computed, OnInit, Signal, signal } from '@angular/core';

import { CommonModule } from '@angular/common';
import { ApiService } from '@shared/services/api.service';
import { League, SeasonBadge } from '@shared/models';
import { LeagueCardComponent } from '@shared/components/league-card/league-card.component';
import { SpinnerComponent } from '@shared/components/spinner/spinner.component';
import { SearchbarComponent } from '@shared/components/searchbar/searchbar.component';
import {
  SearchableDropdownComponent,
  SearchableDropdownOption,
} from '@shared/components/searchable-dropdown/searchable-dropdown.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  standalone: true,
  imports: [
    CommonModule,
    LeagueCardComponent,
    SpinnerComponent,
    SearchbarComponent,
    SearchableDropdownComponent,
  ],
})
export class HomeComponent implements OnInit {
  search = signal<string | null>(null);
  leagues = signal<League[]>([]);
  filteredLeagues = signal<League[]>([]);
  selectedSport = signal<string | null>(null);
  seasonBadge = signal<SeasonBadge | null>(null);
  loadingBadge = signal<boolean>(false);
  loadingLeagues = signal<boolean>(false);

  get sportsDropdownOptions(): Signal<SearchableDropdownOption[]> {
    return computed(() => {
      return [...new Set(this.leagues().map((league) => league.strSport))].map(
        (sport, index) => ({
          id: `sport-${index}`,
          label: sport,
          value: sport,
        })
      );
    });
  }

  constructor(private apiService: ApiService) {}

  async ngOnInit() {
    try {
      this.loadingLeagues.set(true);
      this.leagues.set(await this.apiService.getLeagues());
      this.filteredLeagues.set(this.leagues());
    } catch (error) {
      console.error(error);
    } finally {
      this.loadingLeagues.set(false);
    }
  }

  async onLeagueClick(league: League) {
    this.loadingBadge.set(true);
    try {
      const seasonBadge = await this.apiService.getSeasonBadge(league.idLeague);
      if (seasonBadge) {
        this.seasonBadge.set(seasonBadge);
      }
    } catch (error) {
      console.error(error);
    } finally {
      this.loadingBadge.set(false);
    }
  }

  onSearchChange(search: string | null) {
    this.search.set(search);
    if (!search) return;

    /** if the leagues would change frequently, then we would call the backend to retreive the filtered leagues.
     * We'd also use RxJS to debounce the search input.
     */
    this.filteredLeagues.set(
      this.leagues().filter((league) =>
        league.strLeague.toLowerCase().includes(search.toLowerCase())
      )
    );
  }

  onSportSelected(sport: string | null) {
    this.selectedSport.set(sport);

    if (!sport) {
      this.filteredLeagues.set(this.leagues());
      return;
    }

    this.filteredLeagues.set(
      this.leagues().filter((league) => league.strSport === sport)
    );
  }
}
