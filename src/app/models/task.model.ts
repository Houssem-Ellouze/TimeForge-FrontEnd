export interface Task {
<<<<<<< Updated upstream
  id: string;
  title: string;
  description: string;
  createdDate?: Date | null;
  dueDate?: Date | null;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
=======
  _id?: string;
  name: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  createdAt: Date;
  dueDate: Date;
  columnId: string;

>>>>>>> Stashed changes
}
