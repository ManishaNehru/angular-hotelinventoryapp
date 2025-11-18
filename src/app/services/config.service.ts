import { Inject,Injectable } from '@angular/core';
import { configRouteToken } from './configRoute.service';
import { configRoute } from './configRoute.interface';


@Injectable({
  providedIn: 'any'
})
export class ConfigService {

  constructor(@Inject(configRouteToken) private routeToken:configRoute) { 
    console.log('config service initialized...');
    console.log('serive title vale:',this.routeToken);
  }
}
