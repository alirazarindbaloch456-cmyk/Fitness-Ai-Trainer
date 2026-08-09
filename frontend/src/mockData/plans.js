export const planTemplates = [
  { id: 'pl_1', name: 'Hypertrophy Split', type: 'Workout', location: 'Gym', daysPerWeek: 5, assigned: 842, status: 'active', lastGenerated: '2026-08-05', createdBy: 'AI' },
  { id: 'pl_2', name: 'Home Full Body', type: 'Workout', location: 'Home', daysPerWeek: 4, assigned: 1310, status: 'active', lastGenerated: '2026-08-06', createdBy: 'AI' },
  { id: 'pl_3', name: 'Balanced Diet - Muscle', type: 'Diet', location: null, daysPerWeek: null, assigned: 1180, status: 'active', lastGenerated: '2026-08-07', createdBy: 'AI' },
  { id: 'pl_4', name: 'Lean Cut Diet', type: 'Diet', location: null, daysPerWeek: null, assigned: 940, status: 'active', lastGenerated: '2026-08-04', createdBy: 'Admin' },
  { id: 'pl_5', name: 'Beginner Starter', type: 'Workout', location: 'Home', daysPerWeek: 3, assigned: 690, status: 'active', lastGenerated: '2026-07-30', createdBy: 'Admin' },
  { id: 'pl_6', name: 'Endurance Builder', type: 'Workout', location: 'Gym', daysPerWeek: 4, assigned: 120, status: 'inactive', lastGenerated: '2026-06-20', createdBy: 'AI' },
  { id: 'pl_7', name: 'Keto Approach', type: 'Diet', location: null, daysPerWeek: null, assigned: 45, status: 'inactive', lastGenerated: '2026-06-01', createdBy: 'Admin' },
]

export const planEditorExample = {
  id: 'pl_1',
  name: 'Hypertrophy Split',
  type: 'Workout',
  location: 'Gym',
  daysPerWeek: 5,
  status: 'active',
  description: 'A 5-day gym split balancing push, pull and legs with progressive overload.',
  week: [
    { day: 'Monday', name: 'Push Day', exercises: ['Barbell Bench Press 4x8', 'Overhead Press 4x8', 'Incline Dumbbell Press 3x10'] },
    { day: 'Tuesday', name: 'Pull Day', exercises: ['Deadlifts 4x6', 'Lat Pulldowns 4x10', 'Seated Cable Rows 3x10'] },
    { day: 'Thursday', name: 'Leg Day', exercises: ['Squats 4x8', 'Romanian Deadlifts 3x10', 'Leg Press 3x12'] },
    { day: 'Friday', name: 'Upper Power', exercises: ['Weighted Pull-ups 4x6', 'Dumbbell Shoulder Press 3x10'] },
    { day: 'Saturday', name: 'Conditioning', exercises: ['Kettlebell Swings 4x15', 'Farmers Walk 3x40m'] },
  ],
}
