export const aiOutputs = [
  { id: 'out_1', type: 'Diet Plan', user: 'Alex Morgan', model: 'gemini-1.5-flash', createdAt: '2026-08-08T06:10:00.000Z', status: 'approved', flagged: false, tokens: 1240, quality: 92 },
  { id: 'out_2', type: 'Workout Plan', user: 'Emma Wilson', model: 'gemini-1.5-flash', createdAt: '2026-08-08T05:02:00.000Z', status: 'pending', flagged: false, tokens: 1580, quality: 86 },
  { id: 'out_3', type: 'Chat Reply', user: 'Marcus Chen', model: 'gpt-4o-mini', createdAt: '2026-08-08T04:44:00.000Z', status: 'flagged', flagged: true, tokens: 320, quality: null },
  { id: 'out_4', type: 'Diet Plan', user: 'Priya Sharma', model: 'gemini-1.5-flash', createdAt: '2026-08-07T22:30:00.000Z', status: 'pending', flagged: false, tokens: 980, quality: 79 },
  { id: 'out_5', type: 'Workout Plan', user: 'Lucas Silva', model: 'gemini-1.5-flash', createdAt: '2026-08-07T20:12:00.000Z', status: 'approved', flagged: false, tokens: 1720, quality: 94 },
  { id: 'out_6', type: 'Chat Reply', user: 'Sofia Rodriguez', model: 'gpt-4o-mini', createdAt: '2026-08-07T18:55:00.000Z', status: 'flagged', flagged: true, tokens: 410, quality: null },
  { id: 'out_7', type: 'Diet Plan', user: 'Aisha Bello', model: 'gemini-1.5-flash', createdAt: '2026-08-07T15:20:00.000Z', status: 'approved', flagged: false, tokens: 1130, quality: 90 },
  { id: 'out_8', type: 'Workout Plan', user: 'Tom Becker', model: 'gemini-1.5-flash', createdAt: '2026-08-07T12:40:00.000Z', status: 'rejected', flagged: true, tokens: 1490, quality: 41 },
]

export const promptTemplates = [
  {
    id: 'p_1',
    name: 'Diet Plan Generator',
    key: 'diet_plan',
    description: 'Generates a full-day meal plan from user profile and macro targets.',
    model: 'gemini-1.5-flash',
    temperature: 0.4,
    maxTokens: 2000,
    version: 4,
    updatedAt: '2026-08-01',
    active: true,
    content:
      'You are a certified nutrition coach assistant. Build a daily meal plan for a {age}-year-old {gender} aiming for {goal}.\n\nUser data:\n- Weight: {weight} kg, Height: {height} cm\n- Activity: {activity_level}\n- Daily calorie target: {calorie_target} kcal\n- Macros: P {protein}g / C {carbs}g / F {fat}g\n- Allergies: {allergies}\n\nRules:\n- 4 meals: breakfast, lunch, snack, dinner\n- Never include any allergy items.\n- Provide calories and macros per meal.\n- Keep language simple and actionable.\n- Include a short prep note per meal.',
  },
  {
    id: 'p_2',
    name: 'Workout Plan Generator',
    key: 'workout_plan',
    description: 'Builds weekly workout splits for home or gym based on experience level.',
    model: 'gemini-1.5-flash',
    temperature: 0.3,
    maxTokens: 2400,
    version: 3,
    updatedAt: '2026-07-28',
    active: true,
    content:
      'Act as a strength coach. Create a {days_per_week}-day {location} program for an {experience} trainee whose goal is {goal}.\n\nRequirements:\n- Each day: session name, duration, and exercises.\n- Each exercise: sets, reps, rest, difficulty, target muscle.\n- Prioritize compound movements and balance push/pull/legs.\n- Include one recovery or mobility day.',
  },
  {
    id: 'p_3',
    name: 'Coach Chat Reply',
    key: 'chat_reply',
    description: 'Responds to user questions using plan, progress and safety context.',
    model: 'gpt-4o-mini',
    temperature: 0.7,
    maxTokens: 600,
    version: 6,
    updatedAt: '2026-07-30',
    active: true,
    content:
      'You are the AI Fitness Coach. Be warm, concise and practical.\n\n{rag_context}\n\nUser question: {question}\n\nGuidelines:\n- Ground answers in the provided context. If unsure, say so.\n- Never diagnose medical conditions.\n- Recommend consulting a professional for injuries or health concerns.\n- Keep responses under 150 words.',
  },
  {
    id: 'p_4',
    name: 'Body Analysis Summary',
    key: 'body_analysis',
    description: 'Turns detected landmarks and posture metrics into plain-language observations.',
    model: 'gemini-1.5-flash',
    temperature: 0.2,
    maxTokens: 900,
    version: 2,
    updatedAt: '2026-06-15',
    active: false,
    content:
      'Given the posture metrics below, produce a short, non-clinical summary.\n\nMetrics: {metrics}\n\n- Use "estimated" language.\n- Flag only clear issues as suggestions.\n- Add the standard disclaimer that this is not medical advice.',
  },
]

export const promptCategories = ['All', 'diet_plan', 'workout_plan', 'chat_reply', 'body_analysis']
