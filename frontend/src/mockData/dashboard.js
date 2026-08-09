export const weightHistory = [
  { label: 'Jan', value: 82.4 },
  { label: 'Feb', value: 81.1 },
  { label: 'Mar', value: 80.0 },
  { label: 'Apr', value: 78.6 },
  { label: 'May', value: 77.8 },
  { label: 'Jun', value: 77.0 },
  { label: 'Jul', value: 76.4 },
]

export const caloriesData = [
  { label: 'Mon', target: 2450, consumed: 2310, burned: 520 },
  { label: 'Tue', target: 2450, consumed: 2480, burned: 480 },
  { label: 'Wed', target: 2450, consumed: 2200, burned: 610 },
  { label: 'Thu', target: 2450, consumed: 2560, burned: 540 },
  { label: 'Fri', target: 2450, consumed: 2380, burned: 590 },
  { label: 'Sat', target: 2450, consumed: 2050, burned: 720 },
  { label: 'Sun', target: 2450, consumed: 2420, burned: 460 },
]

export const activityData = [
  { label: 'Mon', minutes: 45, steps: 7200, active: true },
  { label: 'Tue', minutes: 30, steps: 5100, active: true },
  { label: 'Wed', minutes: 60, steps: 9400, active: true },
  { label: 'Thu', minutes: 0, steps: 2400, active: false },
  { label: 'Fri', minutes: 50, steps: 8300, active: true },
  { label: 'Sat', minutes: 75, steps: 11200, active: true },
  { label: 'Sun', minutes: 25, steps: 4600, active: true },
]

export const fitnessScoreData = [
  { label: 'Week 1', score: 42 },
  { label: 'Week 2', score: 48 },
  { label: 'Week 3', score: 51 },
  { label: 'Week 4', score: 58 },
  { label: 'Week 5', score: 63 },
  { label: 'Week 6', score: 70 },
  { label: 'Week 7', score: 74 },
  { label: 'Week 8', score: 78 },
]

export const workoutToday = {
  name: 'Upper Body Strength',
  focus: 'Strength',
  duration: '45 min',
  exercises: 6,
  completed: 2,
  difficulty: 'Intermediate',
}

export const mealsToday = [
  { name: 'Breakfast', completed: true, calories: 520 },
  { name: 'Lunch', completed: false, calories: 680 },
  { name: 'Snack', completed: true, calories: 250 },
  { name: 'Dinner', completed: false, calories: 740 },
]

export const habitsCompletion = [
  { name: 'Meals', completed: 5, total: 7 },
  { name: 'Water', completed: 6, total: 7 },
  { name: 'Workout', completed: 4, total: 7 },
  { name: 'Sleep', completed: 5, total: 7 },
]

export const weeklySummary = {
  workouts: 4,
  workoutTarget: 5,
  caloriesAvg: 2340,
  weightChange: -0.6,
  habitCompletion: 71,
  streak: 12,
}

export const aiInsights = [
  {
    id: 'ai_1',
    title: 'Consistency is paying off',
    body: 'You hit 4 workouts this week. Your upper body strength sessions are trending up — consider adding 5% more load next week.',
    tone: 'positive',
  },
  {
    id: 'ai_2',
    title: 'Hydration gap',
    body: 'Your water intake dips on Thursday. Try pairing each meal with a full glass to keep your average above 3L.',
    tone: 'info',
  },
]
