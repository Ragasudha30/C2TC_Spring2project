import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { PlacementService } from './placement.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'placement-module';

  constructor(private placementService: PlacementService) {
    this.getPlacementDetails();
  }

  // Array to store placement details
  placementDetails = null as any;

  // Object to hold the placement being updated
  placementToUpdate = {
    id: null as any,
    studentName: '',
    companyName: '',
    role: '',
    packageOffered: '',
    placementDate: '',
    location: '',
    contactEmail: ''
  };

  // Register new placement
  register(registerForm: NgForm) {
    if (registerForm.invalid) return;

    this.placementService.registerPlacement(registerForm.value).subscribe(
      (resp: any) => {
        console.log('Created:', resp);
        registerForm.reset();
        this.getPlacementDetails();
      },
      (err: any) => {
        console.error(err);
      }
    );
  }

  // Get all placements
  getPlacementDetails() {
    this.placementService.getPlacements().subscribe(
      (resp) => {
        console.log('Placements:', resp);
        this.placementDetails = resp;
      },
      (err) => {
        console.error(err);
      }
    );
  }

  // Delete placement
  deletePlacement(placement: any) {
    this.placementService.deletePlacement(placement.id).subscribe(
      (resp) => {
        console.log('Deleted:', resp);
        this.getPlacementDetails();
      },
      (err) => {
        console.error(err);
      }
    );
  }

  // Load placement data into modal for editing
  edit(placement: any) {
    this.placementToUpdate = { ...placement };
  }

  // Update placement
  updatePlacement() {
    this.placementService.updatePlacement(this.placementToUpdate).subscribe(
      (resp) => {
        console.log('Updated:', resp);
        this.getPlacementDetails();

        // Close modal after update
        const closeBtn = document.querySelector('#exampleModal .btn-close') as HTMLElement;
        closeBtn?.click();
      },
      (err) => {
        console.error(err);
      }
    );
  }
}
