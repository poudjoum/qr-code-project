import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface QrRequest {
  payload: string;
  sizes: number[];
  prefix?: string;
  ecl?: 'L' | 'M' | 'Q' | 'H';
}

export interface QrResponse {
  qrCodes: string[];
  payload: string;
  files: string[];
}

@Injectable({
  providedIn: 'root'
})
export class QrService {
  private baseUrl = 'http://localhost:8080/api/qrcode'; // URL backend

  constructor(private http: HttpClient) {}

  generate(req: QrRequest): Observable<QrResponse> {
    return this.http.post<QrResponse>(this.baseUrl, req);
  }
}
