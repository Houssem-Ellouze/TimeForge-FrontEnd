import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Project } from '../../models/project.model';
import { ProjectService } from '../project.service';

@Component({
  selector: 'app-openia-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './openia-form.component.html',
  styleUrl: './openia-form.component.css'
})
export class OpeniaFormComponent {
  newProject: Project = {
    title: '',
    description: ''
  };
  isLoading = false;
  errorMessage = '';

  constructor(private projectService: ProjectService) {}

  onSubmit() {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.projectService.createProjectWithEstimation(this.newProject)
      .subscribe({
        next: (createdProject) => {
          this.newProject = { title: '', description: '' };
          this.isLoading = false;
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de la création du projet';
          this.isLoading = false;
        }
      });
  }

}
