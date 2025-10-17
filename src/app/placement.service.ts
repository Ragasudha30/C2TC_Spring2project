import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlacementService {
  API = "http://localhost:8082/placement";

  constructor(private http: HttpClient) {}

  public registerPlacement(placementData: any) {
    return this.http.post(`${this.API}`, placementData);
  }

  public getPlacements() {
    return this.http.get(`${this.API}`);
  }

  public deletePlacement(placementId: any) {
    return this.http.delete(`${this.API}/${placementId}`);
  }

  public updatePlacement(placement: any) {
    return this.http.put(`${this.API}/${placement.id}`, placement);
  }
}
