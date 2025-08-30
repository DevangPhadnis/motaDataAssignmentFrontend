import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { IncidentService } from '../service/incident.service';

@Component({
  selector: 'raise-incident',
  templateUrl: './raise-incident.component.html',
  styleUrls: ['./raise-incident.component.scss']
})
export class RaiseIncidentComponent implements OnInit {

  @Output() afterSaveIncident = new EventEmitter<any>();

  constructor(private service: IncidentService) { }

  ngOnInit(): void {
  }

  incidentForm = new FormGroup({
    incidentTitle: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    affectedService: new FormControl('', [Validators.required]),
  })

  onSubmit(): void {
    const payload = {
      title: this.incidentForm?.controls?.incidentTitle?.value,
      description: this.incidentForm?.controls?.description?.value,
      affected_service: this.incidentForm?.controls?.affectedService?.value,
    }
    this.service.saveIncident(payload).subscribe((res: any) => {
      this.afterSaveIncident.emit(true);
    })
  }
}
