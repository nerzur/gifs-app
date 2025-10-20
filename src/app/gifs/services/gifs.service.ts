import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { GiphyResponse } from '../interfaces/giphy.interfaces';
import { GifMapper } from '../mapper/gif.mapper';
import { Gif } from '../interfaces/gif.interface';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GifService {

  private http = inject(HttpClient);

  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoading = signal<boolean>(true);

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

  searchGifs(query: string) {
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
      map(response=> GifMapper.mapGiphyItemsToGifyArray(response.data))
      //TODO Manejar historial
    );
    //   .subscribe((response) => {
    //     const gifs = GifMapper.mapGiphyItemsToGifyArray(response.data);
    //     console.log(gifs);
    //   }
    // )
  }
}
