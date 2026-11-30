/*
* File: about-component.ts
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft II-N
* Date: 2026-11-30
* Github: https://github.com/erosistvan/
* Licenc: MIT
*/

import { Component, computed, inject, signal } from '@angular/core';
import { PeriodicService } from '../shared/periodic-service';

@Component({
  imports: [],
  selector: 'app-periodic-component',
  styleUrl: './periodic-component.css',
  templateUrl: './periodic-component.html',
})
export class PeriodicComponent {
  periodicService = inject(PeriodicService)

  periodicList = signal<any[]>([])

  ngOnInit() {
    this.periodicService.findAll().subscribe({
      next: (res) => {
        console.log(res)
        this.periodicList.set(res)
      },
      error: (err) => {
        console.error(err)
      }
    })
    
  }

  szurGazallapotuElemek = computed(() => {
    return this.periodicList().filter(element => element.allapot === 'Gáz')
  })

}
