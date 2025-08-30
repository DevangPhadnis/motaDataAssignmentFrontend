import { Component, ViewChild } from '@angular/core';
import { MatSelectChange } from '@angular/material/select';
import { MatTabChangeEvent, MatTabGroup } from '@angular/material/tabs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  @ViewChild('tabGroup') tabGroup!: MatTabGroup;

  title = 'motaDataAssignmentFrontend';

  stepNo: number = 0;

  selectionChange(event: MatTabChangeEvent) {
    this.stepNo = event.index;
  }

  afterSaveIncident(event: boolean): void {
    if(event) {
      this.tabGroup.selectedIndex = 1;
      this.stepNo = 1;
    }
  }
}
