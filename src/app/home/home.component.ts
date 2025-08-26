// src/app/home/home.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  services = [
    {
      title: 'Nutrición Saludable',
      description: 'Planes alimenticios personalizados para tu bienestar.',
      icon: '🥗',
      color: '#81C784'
    },
    {
      title: 'Ejercicio y Fitness',
      description: 'Rutinas de ejercicio adaptadas a tus necesidades.',
      icon: '💪',
      color: '#64B5F6'
    },
    {
      title: 'Salud Mental',
      description: 'Apoyo psicológico y técnicas de relajación.',
      icon: '🧘',
      color: '#BA68C8'
    },
    {
      title: 'Medicina Preventiva',
      description: 'Chequeos médicos y prevención de enfermedades.',
      icon: '🏥',
      color: '#FFB74D'
    }
  ];

  testimonials = [
    {
      name: 'María García',
      comment: 'Estar Bien ha transformado mi vida. Me siento más saludable y feliz.',
      rating: 5
    },
    {
      name: 'Carlos López',
      comment: 'Excelente plataforma para cuidar de mi salud integral.',
      rating: 5
    }
  ];
}