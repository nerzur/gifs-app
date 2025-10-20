import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifService } from '../../services/gifs.service';
import { GifListComponent } from "../../components/gif-list/gif-list.component";

@Component({
  selector: 'app-gif-history',
  imports: [GifListComponent],
  templateUrl: './gif-history.component.html',
})
export class GifHistoryComponent {

  gifService = inject(GifService);

  // query = inject(ActivatedRoute).params.subscribe(params => {
  //   console.log(params['query']);
  // });

  //obtener el valor de query ingresado por la url, estos valores se definen en routes.ts
  query = toSignal(
    inject(ActivatedRoute).params.pipe(
      map(params => params['query'])
    )
  );

  //obtener los gifs del historial de busquedas segun la query obtenida de la url
  gifsByKey = computed(() => {
    return this.gifService.getHistoryGifs(this.query());
  });

 }
