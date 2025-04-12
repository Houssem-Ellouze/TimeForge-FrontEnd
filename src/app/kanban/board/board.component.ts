import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ Import essentiel
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { Board } from '../../models/board.model';
import { Task } from '../../models/task.model';
import { FormsModule } from '@angular/forms';
import { BoardService } from '../board.service';
import { TaskService } from '../../task/task.service';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskDetailsComponent } from '../../task/task-details/task-details.component';
import { Column } from '../../models/column.model';
import { ColumnService } from '../../column/column.service';

@Component({
  selector: 'app-board',
  imports: [
    CommonModule,        // ✅ pour *ngFor, *ngIf
    DragDropModule,       // ✅ pour le drag and drop
    FormsModule 
  ],
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.css']
})
export class BoardComponent implements OnInit{

  isModalOpen = false; 
  selectedColumns: Column[] = [];
  availableColumns: Column[] = [];
  isTaskOpen=false;
  tasks: Task[] = [];
  selectedCulumn!: Column;

  board: Board = {
    title: 'Test Board',
    description:'Welcome to Board',
    columns: []
  };
  selectedTaskIds: Set<string> = new Set(); // Initialisation d'un Set vide
  id: string | null | undefined;
  constructor(     private route: ActivatedRoute ,private boardService: BoardService, private taskService: TaskService, private columnService: ColumnService,private dialog : MatDialog) {}
  
 
  
  // Appeler loadBoardData() dans ngOnInit()
  ngOnInit() {
      this.id = this.route.snapshot.paramMap.get('id');
      if(this.id!=null)
        this.getColumnBoard(this.id)
  }

  loadTasks(): void {
    this.taskService.getAllTasks().subscribe(data => {
      console.log("dqtqqqqqqqqqqqqqqqqqq",data);
      this.tasks = data;
    });
  }
  getColumnBoard(id: string | null | undefined) {
    if (id) { // Vérifie que `id` est un string non null et non undefined
      this.columnService.getColumnByIdBoard(id).subscribe(data => {
        console.log("qqqqqqqqqqqqqqqqqqqqqq", data);
        this.board.columns = data;
      });
    } else {
      console.log("ID is invalid:", id); // Ajoute un log pour le débogage si l'ID est invalide
    }
  }
  
  removeColumnFromBoard(column: Column){
    this.columnService.removeBoardFromColumn(column).subscribe(data => {
      console.log("qqqqqqqqqqqqqqqqqqqqqq",data);
      
      this.getColumnBoard(this.id);
    });
  }
  getColumns(){
    this.columnService.getAllColumns().subscribe(data => {
      console.log("dqttttttt",data);
      
      this.availableColumns = data;
    });
  }
  closeTaskModal(){
    this.isTaskOpen=false
  }
    openModal() {
      this.getColumns()
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }
  confirmSelection() {
    this.selectedColumns.forEach(e => {
      e.board = this.id!;  // Utilisation de `!` pour forcer TypeScript à considérer `id` comme une chaîne valide
    });
    console.log('Selected columns:', this.selectedColumns);
    this.columnService.saveListColumn(this.selectedColumns).subscribe(data => {
      console.log(data);
      this.getColumnBoard(this.id!);  // Utilisation de `!` ici aussi
    });
    this.closeModal();
  }
  
  exportBoardAsPDF(): void {
    const boardElement = document.querySelector('.board-columns') as HTMLElement;
    if (!boardElement) return;

    html2canvas(boardElement).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'mm', 'a5');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width * 1.75;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Kanban_Board.pdf');
    });
  }

  exportBoardAsExcel(): void {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.convertBoardToExcelFormat());
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Kanban Board');
    XLSX.writeFile(wb, 'Kanban_Board.xlsx');
  }

  convertBoardToExcelFormat(): any[] {
    const tasks: any[] = [];
    this.board.columns.forEach((column) => {
      column.tasks.forEach((task) => {
        tasks.push({
          Column: column.name,
          Task: task.name,
          Priority: task.priority,
          DueDate: task.dueDate.toDateString()
        });
      });
    });
    return tasks;
  }
  viewedTask: Task | null = null;

  onViewTask(task: Task): void {
    this.dialog.open(TaskDetailsComponent, {
      data: task,
    });
  }
  isTaskSelected(taskId: string): boolean {
    return this.selectedTaskIds.has(taskId);
  }
  
  toggleTaskSelection(taskId: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.selectedTaskIds.add(taskId);
    } else {
      this.selectedTaskIds.delete(taskId);
    }
  }
  toggleAllTasks(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      // Filtrer les IDs undefined
      this.selectedTaskIds = new Set(this.tasks.map(task => task._id).filter(id => id !== undefined) as string[]);
    } else {
      this.selectedTaskIds.clear();
    }
  }
  
  
  confirmTaskSelection() {
    // Vérifier si la colonne sélectionnée a bien un ID
    if (this.selectedCulumn && this.selectedCulumn._id) {
      const selectedTasks = this.tasks.filter(task => this.selectedTaskIds.has(task._id!));
      console.log("selectedTasks", selectedTasks);
  
      this.selectedCulumn.tasks = selectedTasks;
  
      // Vérifier que la colonne possède un ID avant d'envoyer la requête de mise à jour
      this.columnService.updateColumn(this.selectedCulumn).subscribe(() => {
        this.getColumnBoard(this.id);
        this.closeTaskModal();
      });
    } else {
      console.error("Selected column is missing an ID or is undefined");
    }
  }
  
  addTask(columnIndex: Column): void {
    this.selectedTaskIds.clear();

    this.isTaskOpen =true
    this.loadTasks();
    this.selectedCulumn = columnIndex
  }

  removeTask(columnIndex: number, taskIndex: number): void {
    this.board.columns[columnIndex].tasks.splice(taskIndex, 1);
  }

  drop(event: CdkDragDrop<Task[]>): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }
  }

  colors = ['#FFB3B3', '#FFE0B3', '#D4FFB3', '#B3E5FF'];
  titleColors = ['#000000', '#000000', '#000000', '#000000'];

  getColumnColor(index: number): string {
    return this.colors[index];
  }

  getTitleColor(index: number): string {
    return this.titleColors[index];
  }
}
