import { Component, OnInit } from '@angular/core';
import { IncidentService } from '../service/incident.service';

@Component({
  selector: 'view-incident',
  templateUrl: './view-incident.component.html',
  styleUrls: ['./view-incident.component.scss']
})
export class ViewIncidentComponent implements OnInit {

  constructor(private service: IncidentService) { }

  ngOnInit(): void {
    this.service.getIncidentDetails().subscribe((res: any) => {
      const rows: [] = res.map((row: any) => {
        return {
          tile: row?.title,
          description: row?.description,
          affected_service: row?.affected_service,
          ai_category: row?.ai_category,
          ai_severity: row?.ai_severity,
        }
      })
      this.filteredRows = [...rows];
    })
  }

  filteredRows = [];
}
