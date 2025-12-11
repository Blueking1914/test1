import { Member, WorkoutDay, Exercise } from './types';

export const WORKOUT_SCHEDULE: WorkoutDay[] = [
  {
    dayNumber: 1,
    focus: 'Chest & Triceps',
    color: 'bg-blue-500',
    exercises: [
      { name: 'Barbell Bench Press', sets: 4, reps: '8-12' },
      { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12' },
      { name: 'Cable Flyes', sets: 3, reps: '12-15' },
      { name: 'Tricep Pushdowns', sets: 3, reps: '12-15' },
      { name: 'Overhead Extensions', sets: 3, reps: '10-12' },
    ]
  },
  {
    dayNumber: 2,
    focus: 'Back & Biceps',
    color: 'bg-emerald-500',
    exercises: [
      { name: 'Deadlifts', sets: 4, reps: '6-8' },
      { name: 'Pull-Ups', sets: 3, reps: 'AMRAP' },
      { name: 'Bent Over Rows', sets: 3, reps: '8-12' },
      { name: 'Barbell Curls', sets: 3, reps: '10-12' },
      { name: 'Hammer Curls', sets: 3, reps: '12-15' },
    ]
  },
  {
    dayNumber: 3,
    focus: 'Legs (Quads Focus)',
    color: 'bg-purple-500',
    exercises: [
      { name: 'Barbell Squats', sets: 4, reps: '6-10' },
      { name: 'Leg Press', sets: 3, reps: '10-15' },
      { name: 'Walking Lunges', sets: 3, reps: '12 per leg' },
      { name: 'Leg Extensions', sets: 3, reps: '15-20' },
      { name: 'Calf Raises', sets: 4, reps: '15-20' },
    ]
  },
  {
    dayNumber: 4,
    focus: 'Shoulders & Abs',
    color: 'bg-orange-500',
    exercises: [
      { name: 'Overhead Barbell Press', sets: 4, reps: '8-12' },
      { name: 'Lateral Raises', sets: 4, reps: '12-15' },
      { name: 'Front Raises', sets: 3, reps: '12-15' },
      { name: 'Face Pulls', sets: 3, reps: '12-15' },
      { name: 'Plank', sets: 3, reps: '60 sec' },
    ]
  },
  {
    dayNumber: 5,
    focus: 'Legs (Glute/Ham Focus)',
    color: 'bg-pink-500',
    exercises: [
      { name: 'Romanian Deadlifts', sets: 4, reps: '8-12' },
      { name: 'Hip Thrusts', sets: 4, reps: '8-12' },
      { name: 'Leg Curls', sets: 3, reps: '12-15' },
      { name: 'Bulgarian Split Squats', sets: 3, reps: '10-12' },
      { name: 'Seated Calf Raises', sets: 3, reps: '15-20' },
    ]
  },
  {
    dayNumber: 6,
    focus: 'Full Body / Cardio',
    color: 'bg-yellow-500',
    exercises: [
      { name: 'Kettlebell Swings', sets: 4, reps: '15-20' },
      { name: 'Burpees', sets: 3, reps: '15' },
      { name: 'Box Jumps', sets: 3, reps: '12' },
      { name: 'Mountain Climbers', sets: 3, reps: '30 sec' },
      { name: 'Treadmill Sprints', sets: 5, reps: '30s on/30s off' },
    ]
  }
];

export const EXERCISE_POOLS: Record<number, Exercise[]> = {
  1: [ // Chest & Triceps
    { name: 'Barbell Bench Press', sets: 4, reps: '8-12' },
    { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12' },
    { name: 'Decline Bench Press', sets: 3, reps: '10-12' },
    { name: 'Dumbbell Flyes', sets: 3, reps: '12-15' },
    { name: 'Cable Crossovers', sets: 3, reps: '15-20' },
    { name: 'Pec Deck Machine', sets: 3, reps: '12-15' },
    { name: 'Push-Ups', sets: 3, reps: 'AMRAP' },
    { name: 'Dips (Chest Version)', sets: 3, reps: '8-12' },
    { name: 'Tricep Pushdowns (Rope)', sets: 3, reps: '12-15' },
    { name: 'Tricep Pushdowns (Bar)', sets: 3, reps: '12-15' },
    { name: 'Skullcrushers', sets: 3, reps: '10-12' },
    { name: 'Overhead Dumbbell Extension', sets: 3, reps: '10-12' },
    { name: 'Close-Grip Bench Press', sets: 3, reps: '8-10' },
    { name: 'Diamond Push-Ups', sets: 3, reps: 'AMRAP' }
  ],
  2: [ // Back & Biceps
    { name: 'Deadlifts', sets: 4, reps: '6-8' },
    { name: 'Pull-Ups', sets: 3, reps: 'AMRAP' },
    { name: 'Chin-Ups', sets: 3, reps: 'AMRAP' },
    { name: 'Lat Pulldowns', sets: 3, reps: '10-12' },
    { name: 'Bent Over Barbell Rows', sets: 3, reps: '8-12' },
    { name: 'Seated Cable Rows', sets: 3, reps: '10-12' },
    { name: 'One-Arm Dumbbell Rows', sets: 3, reps: '10-12' },
    { name: 'T-Bar Rows', sets: 3, reps: '8-12' },
    { name: 'Face Pulls', sets: 3, reps: '15-20' },
    { name: 'Barbell Curls', sets: 3, reps: '10-12' },
    { name: 'Dumbbell Curls', sets: 3, reps: '10-12' },
    { name: 'Hammer Curls', sets: 3, reps: '12-15' },
    { name: 'Preacher Curls', sets: 3, reps: '12-15' },
    { name: 'Concentration Curls', sets: 3, reps: '12-15' },
    { name: 'Cable Bicep Curls', sets: 3, reps: '15-20' }
  ],
  3: [ // Legs (Quads)
    { name: 'Barbell Squats', sets: 4, reps: '6-10' },
    { name: 'Front Squats', sets: 3, reps: '8-10' },
    { name: 'Leg Press', sets: 3, reps: '10-15' },
    { name: 'Hack Squats', sets: 3, reps: '10-12' },
    { name: 'Walking Lunges', sets: 3, reps: '12 per leg' },
    { name: 'Bulgarian Split Squats', sets: 3, reps: '10-12' },
    { name: 'Leg Extensions', sets: 3, reps: '15-20' },
    { name: 'Goblet Squats', sets: 3, reps: '12-15' },
    { name: 'Step-Ups', sets: 3, reps: '12 per leg' },
    { name: 'Calf Raises (Standing)', sets: 4, reps: '15-20' },
    { name: 'Calf Raises (Seated)', sets: 3, reps: '15-20' },
    { name: 'Jump Squats', sets: 3, reps: '15' }
  ],
  4: [ // Shoulders & Abs
    { name: 'Overhead Barbell Press', sets: 4, reps: '8-12' },
    { name: 'Seated Dumbbell Press', sets: 3, reps: '8-12' },
    { name: 'Arnold Press', sets: 3, reps: '10-12' },
    { name: 'Lateral Raises', sets: 4, reps: '12-15' },
    { name: 'Front Raises', sets: 3, reps: '12-15' },
    { name: 'Reverse Flyes', sets: 3, reps: '12-15' },
    { name: 'Upright Rows', sets: 3, reps: '10-12' },
    { name: 'Shrugs', sets: 3, reps: '15-20' },
    { name: 'Plank', sets: 3, reps: '60 sec' },
    { name: 'Hanging Leg Raises', sets: 3, reps: '12-15' },
    { name: 'Russian Twists', sets: 3, reps: '20' },
    { name: 'Cable Woodchoppers', sets: 3, reps: '12 per side' },
    { name: 'Ab Roller', sets: 3, reps: '10-15' },
    { name: 'Crunches', sets: 3, reps: '20' }
  ],
  5: [ // Legs (Glute/Ham)
    { name: 'Romanian Deadlifts', sets: 4, reps: '8-12' },
    { name: 'Stiff-Leg Deadlifts', sets: 3, reps: '8-12' },
    { name: 'Hip Thrusts', sets: 4, reps: '8-12' },
    { name: 'Glute Bridges', sets: 3, reps: '15' },
    { name: 'Lying Leg Curls', sets: 3, reps: '12-15' },
    { name: 'Seated Leg Curls', sets: 3, reps: '12-15' },
    { name: 'Sumo Squats', sets: 3, reps: '10-12' },
    { name: 'Kettlebell Swings', sets: 4, reps: '15-20' },
    { name: 'Good Mornings', sets: 3, reps: '10-12' },
    { name: 'Cable Kickbacks', sets: 3, reps: '15 per leg' },
    { name: 'Single-Leg RDL', sets: 3, reps: '10 per leg' },
    { name: 'Box Jumps', sets: 3, reps: '12' }
  ],
  6: [ // Full Body / Cardio
    { name: 'Burpees', sets: 3, reps: '15' },
    { name: 'Mountain Climbers', sets: 3, reps: '30 sec' },
    { name: 'Jumping Jacks', sets: 3, reps: '60 sec' },
    { name: 'Battle Ropes', sets: 3, reps: '30 sec' },
    { name: 'Sled Push/Pull', sets: 4, reps: '20m' },
    { name: 'Kettlebell Snatch', sets: 3, reps: '12 per arm' },
    { name: 'Clean and Press', sets: 3, reps: '8-10' },
    { name: 'Thrusters', sets: 3, reps: '10-12' },
    { name: 'Box Jumps', sets: 3, reps: '12' },
    { name: 'Treadmill Intervals', sets: 5, reps: '30s on/30s off' },
    { name: 'Rowing Machine', sets: 3, reps: '500m' },
    { name: 'Assault Bike', sets: 3, reps: '10 cal sprint' },
    { name: 'Jump Rope', sets: 3, reps: '2 min' },
    { name: 'Farmers Walk', sets: 3, reps: '40m' }
  ]
};

export const MOCK_MEMBERS: Member[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    photoUrl: 'https://picsum.photos/200/200?random=1',
    paymentDueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
    isPresent: true,
    streak: 12,
    currentWorkoutDayIndex: 0,
    lastCheckIn: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Sarah Connor',
    photoUrl: 'https://picsum.photos/200/200?random=2',
    paymentDueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days overdue
    isPresent: true,
    streak: 45,
    currentWorkoutDayIndex: 2,
    lastCheckIn: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Mike Tyson (Lite)',
    photoUrl: 'https://picsum.photos/200/200?random=3',
    paymentDueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    isPresent: false,
    streak: 3,
    currentWorkoutDayIndex: 1,
  },
  {
    id: '4',
    name: 'Emily Blunt',
    photoUrl: 'https://picsum.photos/200/200?random=4',
    paymentDueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    isPresent: true,
    streak: 8,
    currentWorkoutDayIndex: 3,
    lastCheckIn: new Date().toISOString()
  },
  {
    id: '5',
    name: 'Chris Evans',
    photoUrl: 'https://picsum.photos/200/200?random=5',
    paymentDueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    isPresent: false,
    streak: 22,
    currentWorkoutDayIndex: 5,
  },
];