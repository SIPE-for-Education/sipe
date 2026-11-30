import { Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-privacy-policies',
  styleUrl: './privacy-policies.scss',
  templateUrl: './privacy-policies.html',
  standalone: true,
})
export class PrivacyPolicies implements OnInit {
  private titleService = inject(Title);

  ngOnInit(): void {
    this.titleService.setTitle('SIPE - Política de Privacidade');
  }
}
