import { Injectable } from '@angular/core';
import { League, SeasonBadge } from '@shared/models';
import { ApiBackendService } from './api-backend.service';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private leagues: League[] = [];
  private seasonBadges: Record<string, SeasonBadge> = {};

  constructor(private apiBackendService: ApiBackendService) {}

  async getLeagues(): Promise<League[]> {
    if (this.leagues.length > 0) {
      return Promise.resolve(this.leagues);
    }

    this.leagues = await this.apiBackendService.getLeagues();
    return this.leagues;
  }

  async getSeasonBadge(leagueId: string): Promise<SeasonBadge | null> {
    if (this.seasonBadges[leagueId]) {
      return Promise.resolve(this.seasonBadges[leagueId]);
    }

    const seasonBadge = await this.apiBackendService.getSeasonBadge(leagueId);
    if (seasonBadge) {
      this.seasonBadges[leagueId] = seasonBadge;
    }

    return seasonBadge;
  }
}
