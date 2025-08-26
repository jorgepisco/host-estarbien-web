// src/app/services/theme.service.ts
import { Injectable } from '@angular/core';

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  brandName: string;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private estarBienTheme: ThemeConfig = {
    primaryColor: '#4CAF50', // Verde Estar Bien
    secondaryColor: '#2E7D32',
    brandName: 'Estar Bien'
  };

  getTheme(): ThemeConfig {
    return this.estarBienTheme;
  }

  applyTheme(): void {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', this.estarBienTheme.primaryColor);
    root.style.setProperty('--secondary-color', this.estarBienTheme.secondaryColor);
  }
}