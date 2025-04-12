import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ListWorkspacesComponent} from './workspace/list-workspaces/list-workspaces.component';
import {WorkspaceFormComponent} from './workspace/workspace-form/workspace-form.component';
import {WorkflowFormComponent} from './workflow/workflow-form/workflow-form.component';
import {WorkflowComponent} from './workflow/workflow/workflow.component';
import {LandingComponent} from './landing/landing.component';
import {NotFoundComponent} from './not-found/not-found.component';
import {ListGoalsComponent} from './goal/list-goals.component';
import {GoalFormComponent} from './goal/goal-form.component';
import {ListRewardsComponent} from './reward/list-rewards.component';
import {RewardFormComponent} from './reward/reward-form.component';
import { ProjectFormComponent } from './project/project-form/project-form.component';
import { ProjectComponent } from './project/project/project.component';
import { TaskComponent } from './task/task/task.component';
import { TaskFormComponent } from './task/task-form/task-form.component';

<<<<<<< Updated upstream


=======
// Layouts
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import {PrivateLayoutComponent} from './layouts/private-layout/private-layout.component';
import {CalendarComponent} from './app/calendar/calendar.component';
import { ColumnComponent } from './column/column/column.component';
import { ColumnFormComponent } from './column/column-form/column-form.component';
import { ListBoardComponent } from './kanban/list-board/list-board.component';
import { FormBoardComponent } from './kanban/form-board/form-board.component';
import { BoardComponent } from './kanban/board/board.component';
>>>>>>> Stashed changes

export const routes: Routes = [
  { path: 'projects', component: ProjectComponent },
  { path: 'projects/add', component: ProjectFormComponent },
  { path: 'projects/edit/:id', component: ProjectFormComponent },

  { path: 'tasks', component: TaskComponent },
  { path: 'tasks/add', component: TaskFormComponent },
  { path: 'tasks/edit/:id', component: TaskFormComponent },
  // Routes des Workspaces
  { path: 'workspaces', component: ListWorkspacesComponent },
  { path: 'workspaces/add', component: WorkspaceFormComponent },
  { path: 'workspaces/edit/:id', component: WorkspaceFormComponent },

<<<<<<< Updated upstream
  // Routes des Workflows
  { path: 'workflows', component: WorkflowComponent },
  { path: 'workflows/add', component: WorkflowFormComponent },
  { path: 'workflows/edit/:id', component: WorkflowFormComponent },
  { path: 'goals', component: ListGoalsComponent },
  { path: 'add-goal', component: GoalFormComponent },
  { path: 'rewards', component: ListRewardsComponent },
  { path: 'add-reward', component: RewardFormComponent }
=======
  // AUTHENTICATED ROUTES (With sidebar)
  {
    path: '',
    component: PrivateLayoutComponent,
    canActivate: [AuthGuard], // Protect all below routes
      children: [
        { path: 'dashboard', component: DashboardComponent },
        { path: 'workspaces', component: ListWorkspacesComponent },
        { path: 'workspaces/add', component: WorkspaceFormComponent },
        { path: 'workspaces/edit/:id', component: WorkspaceFormComponent },
        { path: 'workspaces/calender', component: CalendarComponent},
        { path: 'workflows', component: WorkflowComponent },
        { path: 'workflows/add', component: WorkflowFormComponent },
        { path: 'workflows/edit/:id', component: WorkflowFormComponent },
        { path: 'workflows/calender', component: CalendarComponent},
        { path: 'collaborations', component: CollaborationComponent },
        { path: 'goals', component: ListGoalsComponent },
        { path: 'goals/add', component: GoalFormComponent },
        { path: 'goals/edit/:id', component: GoalFormComponent },
        { path: 'goals/calender', component: CalendarComponent},
        { path: 'rewards', component: ListRewardsComponent },
        { path: 'rewards/add', component: RewardFormComponent },
        { path: 'rewards/edit/:id', component: RewardFormComponent },
        { path: 'rewards/calender', component: CalendarComponent},
        { path: 'projects', component: ProjectComponent },
        { path: 'projects/add', component: ProjectFormComponent },
        { path: 'projects/edit/:id', component: ProjectFormComponent },
        { path: 'projects/calender', component: CalendarComponent},
        { path: 'tasks', component: TaskComponent },
        { path: 'tasks/add', component: TaskFormComponent },
        { path: 'tasks/edit/:id', component: TaskFormComponent },
        { path: 'tasks/calender', component: CalendarComponent},
        { path: 'columns', component: ColumnComponent },
        { path: 'columns/add', component: ColumnFormComponent },
        { path: 'columns/edit/:id', component: ColumnFormComponent },
        { path: 'boards', component: ListBoardComponent },
        { path: 'boards/add', component: FormBoardComponent },
        { path: 'boards/edit/:id', component: FormBoardComponent },
        { path: 'kanban/:id', component: BoardComponent },
        { path: 'partnerships', component: PartnershipListComponent },
        { path: 'add-partnership', component: AddPartnershipComponent },
        { path: 'partnerships/calender', component: CalendarComponent},
        { path: 'calender', component: CalendarComponent}

      ]
  },

  // 404 Route
  { path: '**', component: NotFoundComponent }
>>>>>>> Stashed changes

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
