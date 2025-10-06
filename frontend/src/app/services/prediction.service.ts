import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

interface Prediction {
  id: number;
  seed: string;
  landSurface: number;
  waterDepth: number;
  waterTravelingDistance: number;
  kilowatts: number;
  panels: number;
  surfaceArea: number;
  cost: number;
  explanation: string;
  isPublic: boolean;
  advancedPrediction?: {
    soilType: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PredictionService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  createPrediction(data: any, soilType: string): Observable<any> {
    const params = soilType ? `?soilType=${encodeURIComponent(soilType)}` : '';
    return this.http.post(`${this.apiUrl}/predict${params}`, data, {
      withCredentials: true
    });
  }

  updatePredictionWithSoil(data: { predictionId: number; soilType: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/advanced-predict`, data, {
      withCredentials: true
    });
  }

  getUserPredictions(): Observable<Prediction[]> {
    return this.http.get<Prediction[]>(`${this.apiUrl}/predictions`, {
      withCredentials: true
    }).pipe(
      map(predictions => predictions.map(p => ({
        ...p,
        isPublic: !!p.isPublic // Ensure boolean type
      })))
    );
  }

  getPublicPredictions(): Observable<Prediction[]> {
    return this.http.get<Prediction[]>(`${this.apiUrl}/predictions/public`).pipe(
      map(predictions => predictions.map(p => ({
        ...p,
        isPublic: true // All predictions from this endpoint are public
      })))
    );
  }

  togglePredictionVisibility(predictionId: number): Observable<Prediction> {
    return this.http.post<Prediction>(`${this.apiUrl}/predictions/${predictionId}/toggle-visibility`, {}, {
      withCredentials: true
    }).pipe(
      map(prediction => ({
        ...prediction,
        isPublic: !!prediction.isPublic // Ensure boolean type
      }))
    );
  }
}
