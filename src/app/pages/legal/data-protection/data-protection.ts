import { Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-data-protection',
  styleUrl: '../legal.scss',
  templateUrl: './data-protection.html',
  standalone: true,
})
export class DataProtection implements OnInit {
  private titleService = inject(Title);

  ngOnInit(): void {
    this.titleService.setTitle('SIPE - Proteção de Dados e LGPD');
  }
}
