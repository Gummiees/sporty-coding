import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { firstValueFrom, map } from 'rxjs';
import {
  League,
  LeagueResponse,
  SeasonBadge,
  SeasonBadgeResponse,
} from '@shared/models';

@Injectable({
  providedIn: 'root',
})
export class ApiBackendService {
  // TODO: move to env
  private readonly apiUrl = 'https://www.thesportsdb.com/api/v1/json/3';
  constructor(private http: HttpClient) {}

  getLeagues(): Promise<League[]> {
    return firstValueFrom(
      this.http
        .get<LeagueResponse>(`${this.apiUrl}/all_leagues.php`)
        .pipe(map((response) => response.leagues))
    );
  }

  getSeasonBadge(leagueId: string): Promise<SeasonBadge | null> {
    const httpParams = new HttpParams().set('id', leagueId).set('badge', '1');
    return firstValueFrom(
      this.http
        .get<SeasonBadgeResponse>(`${this.apiUrl}/search_all_seasons.php`, {
          params: httpParams,
        })
        .pipe(
          map((response) =>
            response.seasons.length > 0 ? response.seasons[0] : null
          )
        )
    );
  }
}
