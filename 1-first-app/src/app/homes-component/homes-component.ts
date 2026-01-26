import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-homes-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './homes-component.html',
  styleUrl: './homes-component.css',
})
export class HomesComponent {
    searchText: string = '';

  homes = [
    { type: 'Farm House', location: 'Bangalore' },
    { type: 'Villa', location: 'Mysore' },
    { type: 'Luxury Villa', location: 'Coorg' },
    { type: 'Beach House', location: 'Goa' },
    { type: 'Hill View Cottage', location: 'Ooty' },
    { type: 'Budget Stay', location: 'Chennai' },
    { type: 'Resort Home', location: 'Wayanad' },
    { type: 'Eco Stay', location: 'Kerala' },
    { type: 'Pool Villa', location: 'Hyderabad' },
    { type: 'Weekend Home', location: 'Pune' },
    { type: 'Heritage Home', location: 'Jaipur' },
    { type: 'Lake View Home', location: 'Udaipur' }
  ];

  get filteredHomes() {
    return this.homes.filter(home =>
      home.type.toLowerCase().includes(this.searchText.toLowerCase()) ||
      home.location.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

}
