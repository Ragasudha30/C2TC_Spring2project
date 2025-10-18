import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { PlacementService } from './placement.service'; // ❌ Removed Placement import

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'placement-module';

  // Table data
  placementDetails: any[] = []; // ✅ changed Placement[] to any[]

  // Object for modal editing
  placementToUpdate: any = {
    id: null,
    studentName: '',
    companyName: '',
    role: '',
    packageOffered: 0,
    placementDate: '',
    location: '',
    contactEmail: ''
  };

  constructor(private placementService: PlacementService) {
    this.getPlacementDetails();
  }

  // ✅ Get all placements
  getPlacementDetails() {
    this.placementService.getPlacements().subscribe( // 🔄 changed getAllPlacements() → getPlacements()
      (resp: any) => {
        console.log('Placements:', resp);
        this.placementDetails = resp;
      },
      (err: any) => console.error(err)
    );
  }

  // ✅ Register new placement
  register(registerForm: NgForm) {
    if (registerForm.invalid) return;

    const formData = { 
      ...registerForm.value, 
      packageOffered: Number(registerForm.value.packageOffered) 
    };

    this.placementService.registerPlacement(formData).subscribe( // 🔄 changed createPlacement() → registerPlacement()
      (resp: any) => {
        console.log('Created:', resp);
        registerForm.reset();
        this.getPlacementDetails();
      },
      (err: any) => console.error(err)
    );
  }

  // Load placement into modal for editing
  edit(placement: any) {
    this.placementToUpdate = { ...placement };
  }

  // ✅ Update placement
  updatePlacement() {
    if (!this.placementToUpdate.id) return;

    this.placementService.updatePlacement(this.placementToUpdate).subscribe( // 🔄 removed extra id argument
      (resp: any) => {
        console.log('Updated:', resp);
        this.getPlacementDetails();

        // Close modal
        const closeBtn = document.querySelector('#exampleModal .btn-close') as HTMLElement;
        closeBtn?.click();
      },
      (err: any) => console.error(err)
    );
  }

  // ✅ Delete placement
  deletePlacement(placement: any) {
    if (!placement.id) return;

    this.placementService.deletePlacement(placement.id).subscribe(
      () => {
        console.log('Deleted:', placement.id);
        this.getPlacementDetails();
      },
      (err: any) => console.error(err)
    );
  }
}
