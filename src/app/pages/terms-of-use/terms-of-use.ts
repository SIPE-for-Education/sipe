import { Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-terms-of-use',
  styleUrl: './terms-of-use.scss',
  templateUrl: './terms-of-use.html',
  standalone: true,
})
export class TermsOfUse implements OnInit {
  private titleService = inject(Title);

  ngOnInit(): void {
    this.titleService.setTitle('SIPE - Termos de Uso');
  }
}
