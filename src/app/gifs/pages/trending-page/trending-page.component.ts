import { DeployService } from './../../services/deploy.service';
import { Component, inject } from '@angular/core';
import { GifListComponent } from "../../components/gif-list/gif-list.component";
import { GifService } from '../../services/gifs.service';

@Component({
  selector: 'app-trending-page',
  imports: [GifListComponent],
  templateUrl: './trending-page.component.html',
})
export class TrendingPageComponent {

  gifService = inject(GifService)

  deployService = inject(DeployService)

  constructor() {
    this.deployService.loadDeploys();
    this.gifService.loadTrendingGifs();
  }

}
