export enum UserRole {
  OWNER = 'OWNER',
  MEMBER = 'MEMBER'
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
}

export interface WorkoutDay {
  dayNumber: number;
  focus: string; // e.g., "Chest", "Shoulders"
  exercises: Exercise[];
  color: string;
}

export interface Member {
  id: string;
  name: string;
  photoUrl: string;
  paymentDueDate: string; // ISO Date string
  isPresent: boolean;
  streak: number;
  currentWorkoutDayIndex: number; // 0-5 for 6 day split
  lastCheckIn?: string;
}
