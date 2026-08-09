export const workoutPlans = {
  home: {
    title: 'Home Strength Program',
    location: 'Home',
    daysPerWeek: 4,
    weeklyCompletion: 3,
    days: [
      {
        day: 'Monday',
        name: 'Full Body Circuit',
        duration: '30 min',
        completed: true,
        exercises: [
          { name: 'Push-ups', sets: 3, reps: 12, rest: '60s', difficulty: 'Beginner', muscle: 'Chest', done: true },
          { name: 'Bodyweight Squats', sets: 4, reps: 15, rest: '45s', difficulty: 'Beginner', muscle: 'Quads', done: true },
          { name: 'Plank', sets: 3, reps: '40s hold', rest: '30s', difficulty: 'Intermediate', muscle: 'Core', done: true },
        ],
      },
      {
        day: 'Wednesday',
        name: 'Core & Mobility',
        duration: '25 min',
        completed: true,
        exercises: [
          { name: 'Mountain Climbers', sets: 4, reps: 20, rest: '30s', difficulty: 'Beginner', muscle: 'Core', done: true },
          { name: 'Glute Bridges', sets: 3, reps: 15, rest: '45s', difficulty: 'Beginner', muscle: 'Glutes', done: false },
          { name: 'Cat-Cow Stretch', sets: 2, reps: 10, rest: '20s', difficulty: 'Beginner', muscle: 'Spine', done: false },
        ],
      },
      {
        day: 'Friday',
        name: 'Lower Body Focus',
        duration: '35 min',
        completed: false,
        exercises: [
          { name: 'Lunges', sets: 3, reps: 12, rest: '60s', difficulty: 'Intermediate', muscle: 'Legs', done: false },
          { name: 'Step-ups', sets: 3, reps: 12, rest: '60s', difficulty: 'Intermediate', muscle: 'Quads', done: false },
          { name: 'Dead Bugs', sets: 3, reps: 12, rest: '40s', difficulty: 'Intermediate', muscle: 'Core', done: false },
        ],
      },
      {
        day: 'Sunday',
        name: 'Active Recovery',
        duration: '20 min',
        completed: false,
        exercises: [
          { name: 'Light Yoga Flow', sets: 1, reps: '20 min', rest: '—', difficulty: 'Beginner', muscle: 'Full body', done: false },
        ],
      },
    ],
  },
  gym: {
    title: 'Hypertrophy Split',
    location: 'Gym',
    daysPerWeek: 5,
    weeklyCompletion: 4,
    days: [
      {
        day: 'Monday',
        name: 'Push Day',
        duration: '60 min',
        completed: true,
        exercises: [
          { name: 'Barbell Bench Press', sets: 4, reps: 8, rest: '90s', difficulty: 'Intermediate', muscle: 'Chest', done: true },
          { name: 'Overhead Press', sets: 4, reps: 8, rest: '90s', difficulty: 'Intermediate', muscle: 'Shoulders', done: true },
          { name: 'Incline Dumbbell Press', sets: 3, reps: 10, rest: '75s', difficulty: 'Intermediate', muscle: 'Chest', done: true },
          { name: 'Tricep Pushdowns', sets: 3, reps: 12, rest: '60s', difficulty: 'Beginner', muscle: 'Triceps', done: false },
        ],
      },
      {
        day: 'Tuesday',
        name: 'Pull Day',
        duration: '60 min',
        completed: true,
        exercises: [
          { name: 'Deadlifts', sets: 4, reps: 6, rest: '120s', difficulty: 'Advanced', muscle: 'Back', done: true },
          { name: 'Lat Pulldowns', sets: 4, reps: 10, rest: '75s', difficulty: 'Beginner', muscle: 'Back', done: true },
          { name: 'Seated Cable Rows', sets: 3, reps: 10, rest: '75s', difficulty: 'Beginner', muscle: 'Back', done: false },
          { name: 'Barbell Curls', sets: 3, reps: 12, rest: '60s', difficulty: 'Beginner', muscle: 'Biceps', done: false },
        ],
      },
      {
        day: 'Thursday',
        name: 'Leg Day',
        duration: '65 min',
        completed: true,
        exercises: [
          { name: 'Squats', sets: 4, reps: 8, rest: '120s', difficulty: 'Advanced', muscle: 'Quads', done: true },
          { name: 'Romanian Deadlifts', sets: 3, reps: 10, rest: '90s', difficulty: 'Intermediate', muscle: 'Hamstrings', done: true },
          { name: 'Leg Press', sets: 3, reps: 12, rest: '75s', difficulty: 'Intermediate', muscle: 'Quads', done: true },
          { name: 'Calf Raises', sets: 4, reps: 15, rest: '45s', difficulty: 'Beginner', muscle: 'Calves', done: false },
        ],
      },
      {
        day: 'Friday',
        name: 'Upper Power',
        duration: '55 min',
        completed: false,
        exercises: [
          { name: 'Weighted Pull-ups', sets: 4, reps: 6, rest: '120s', difficulty: 'Advanced', muscle: 'Back', done: false },
          { name: 'Dumbbell Shoulder Press', sets: 3, reps: 10, rest: '75s', difficulty: 'Intermediate', muscle: 'Shoulders', done: false },
          { name: 'Cable Crossovers', sets: 3, reps: 12, rest: '60s', difficulty: 'Intermediate', muscle: 'Chest', done: false },
        ],
      },
      {
        day: 'Saturday',
        name: 'Full Body & Conditioning',
        duration: '45 min',
        completed: false,
        exercises: [
          { name: 'Kettlebell Swings', sets: 4, reps: 15, rest: '60s', difficulty: 'Intermediate', muscle: 'Hips', done: false },
          { name: 'Farmers Walk', sets: 3, reps: '40m', rest: '75s', difficulty: 'Intermediate', muscle: 'Full body', done: false },
        ],
      },
    ],
  },
}
