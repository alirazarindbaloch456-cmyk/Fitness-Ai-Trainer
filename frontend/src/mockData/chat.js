export const suggestedQuestions = [
  'What should I eat today?',
  'Explain today\'s workout',
  'How is my progress?',
  'Give me a recovery tip',
]

export const chatHistory = [
  {
    id: 'c_1',
    role: 'user',
    content: 'Explain today\'s workout',
    timestamp: '2026-08-08T08:32:00.000Z',
  },
  {
    id: 'c_2',
    role: 'assistant',
    content:
      'Today is Upper Body Strength — a 45 minute intermediate session with 6 exercises. Focus on controlled tempo on the bench press (4 sets of 8) and keep rest at 90 seconds. Your logs show your press has been increasing steadily; consider adding 2.5 kg this week. Remember to warm up with 5 minutes of arm circles and band pull-aparts.',
    timestamp: '2026-08-08T08:32:05.000Z',
    citations: ['workout_plan_2026-08-08', 'progress_log_week_32'],
  },
  {
    id: 'c_3',
    role: 'user',
    content: 'How is my progress?',
    timestamp: '2026-08-08T08:33:00.000Z',
  },
  {
    id: 'c_4',
    role: 'assistant',
    content:
      'Great question! Over the last 8 weeks your fitness score rose from 42 to 78. You completed 4 workouts this week (target 5) and your average daily calories are in range at 2,340 kcal. Weight is trending down slowly. Keep an eye on hydration on Thursdays — that\'s where your streak dips.',
    timestamp: '2026-08-08T08:33:06.000Z',
    citations: ['fitness_score_series', 'habit_log_water'],
  },
]

export const cannedResponses = {
  'What should I eat today?':
    'Based on your muscle-building goal and 2,450 kcal target, today\'s plan hits 165g protein, 275g carbs and 75g fat. Breakfast: Greek yogurt bowl (520 kcal). Lunch: grilled chicken with brown rice (680 kcal). Snack: protein shake with almonds (340 kcal). Dinner: baked salmon with sweet potato (740 kcal). I flagged peanuts in your allergies and removed them from the plan.',
  'Explain today\'s workout':
    'Today is Upper Body Strength — 45 minutes, 6 exercises, intermediate difficulty. Focus on bench press (4×8), overhead press (4×8) and incline dumbbell press (3×10). Rest 75–90s between sets. Your progression has been steady, so this is a good week to increase load by ~5%.',
  'How is my progress?':
    'Your fitness score is up 12 points this month to 78. Weekly workouts: 4 of 5. Habit completion: 71%. Weight is down 0.6 kg this week. You\'re most consistent with water and meals — sleep is your strongest opportunity for improvement.',
  'Give me a recovery tip':
    'Great timing — tonight is a recovery night. Aim for 8 hours of sleep, keep your evening meal under 80g carbs to avoid heaviness, and do a 10-minute mobility flow before bed. Studies show quality sleep does the most for next-day strength. You could also try a contrast shower after tomorrow\'s session.',
}
