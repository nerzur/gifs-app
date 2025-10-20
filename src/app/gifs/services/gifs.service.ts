import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { GiphyResponse } from '../interfaces/giphy.interfaces';
import { GifMapper } from '../mapper/gif.mapper';
import { Gif } from '../interfaces/gif.interface';
import { map, Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GifService {

  private http = inject(HttpClient);

  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoading = signal<boolean>(true);

  searchHistory = signal<Record<string, Gif[]>>({});
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  constructor() {
    // this.searchGifs('cats');
  }

  loadTrendingGifs() {
    this.http.get<GiphyResponse>(environment.giphyApiUrl + '/gifs/trending', {
      params: {
        api_key: environment.giphyApiKey,
        limit: 25,
        offset: 0,
        rating: 'pg',
        bundle: 'messaging_non_clips',
      },
    }).subscribe((response) => {
      const gifs = GifMapper.mapGiphyItemsToGifyArray(response.data);
      this.trendingGifs.set(gifs);
      this.trendingGifsLoading.set(false);
      console.log(gifs);
    });
  }

  searchGifs(query: string) : Observable<Gif[]> {
    return this.http.get<GiphyResponse>(environment.giphyApiUrl + '/gifs/search', {
      params: {
        api_key: environment.giphyApiKey,
        q: query,
        limit: 25,
        offset: 0,
        rating: 'pg',
        bundle: 'messaging_non_clips',
      },
    }).pipe(
      map(response => GifMapper.mapGiphyItemsToGifyArray(response.data)), //hacer map a los objetos para convertirlos en objetos Gif
      tap(items => {
        this.searchHistory.update((history) => ({ //actualizar los objetos del historial con las nuevas busquedas
          ...history, [query.toLowerCase()]: items
        }));
      })
      //TODO Manejar historial
    );
    //   .subscribe((response) => {
    //     const gifs = GifMapper.mapGiphyItemsToGifyArray(response.data);
    //     console.log(gifs);
    //   }
    // )
  }

  getHistoryGifs(query:string): Gif[] {
    return this.searchHistory()[query.toLowerCase()] ?? [];
  }

}
