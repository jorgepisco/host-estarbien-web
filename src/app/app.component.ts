// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { ThemeService } from './services/theme.service';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [RouterOutlet, RouterModule]
})
export class AppComponent implements OnInit {
  title = 'Estar Bien';

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    this.themeService.applyTheme();
  }
}