export const systemLogs = [
  { id: 'sl_1', timestamp: '2026-08-08T09:02:11.000Z', event: 'AUTH_LOGIN', user: 'aisha@example.com', severity: 'info', description: 'User signed in successfully' },
  { id: 'sl_2', timestamp: '2026-08-08T09:00:04.000Z', event: 'PLAN_GENERATED', user: 'emma@example.com', severity: 'info', description: 'Diet plan generated via AI (gemini-1.5-flash)' },
  { id: 'sl_3', timestamp: '2026-08-08T08:55:40.000Z', event: 'IMAGE_UPLOAD', user: 'alex@example.com', severity: 'info', description: 'Uploaded 4 body images for analysis' },
  { id: 'sl_4', timestamp: '2026-08-08T08:41:22.000Z', event: 'AI_OUTPUT_FLAGGED', user: 'system', severity: 'warning', description: 'Chat reply flagged by automated moderation' },
  { id: 'sl_5', timestamp: '2026-08-08T08:30:00.000Z', event: 'AUTH_LOGIN', user: 'alex@example.com', severity: 'info', description: 'User signed in successfully' },
  { id: 'sl_6', timestamp: '2026-08-08T07:58:12.000Z', event: 'RATE_LIMIT', user: 'unknown', severity: 'error', description: 'Rate limit exceeded on /api/chat' },
  { id: 'sl_7', timestamp: '2026-08-08T07:12:47.000Z', event: 'ADMIN_ACTION', user: 'admin@aifitnesscoach.app', severity: 'warning', description: 'User james@example.com banned' },
  { id: 'sl_8', timestamp: '2026-08-08T06:45:03.000Z', event: 'DB_RECONNECT', user: 'system', severity: 'info', description: 'MongoDB connection re-established' },
]

export const aiUsageLogs = [
  { id: 'au_1', timestamp: '2026-08-08T09:00:04.000Z', call: 'diet_plan', user: 'emma@example.com', tokens: 1240, model: 'gemini-1.5-flash', latency: 1840, status: 'success' },
  { id: 'au_2', timestamp: '2026-08-08T08:55:12.000Z', call: 'chat_reply', user: 'marcus@example.com', tokens: 320, model: 'gpt-4o-mini', latency: 610, status: 'success' },
  { id: 'au_3', timestamp: '2026-08-08T08:40:05.000Z', call: 'body_analysis', user: 'alex@example.com', tokens: 890, model: 'gemini-1.5-flash', latency: 2410, status: 'success' },
  { id: 'au_4', timestamp: '2026-08-08T08:22:31.000Z', call: 'chat_reply', user: 'priya@example.com', tokens: 410, model: 'gpt-4o-mini', latency: 720, status: 'flagged' },
  { id: 'au_5', timestamp: '2026-08-08T08:11:48.000Z', call: 'workout_plan', user: 'lucas@example.com', tokens: 1720, model: 'gemini-1.5-flash', latency: 3120, status: 'success' },
  { id: 'au_6', timestamp: '2026-08-08T07:58:12.000Z', call: 'chat_reply', user: 'unknown', tokens: 0, model: 'gpt-4o-mini', latency: 0, status: 'rate_limited' },
]

export const errorLogs = [
  { id: 'er_1', timestamp: '2026-08-08T07:58:12.000Z', type: 'RateLimitError', endpoint: '/api/chat', status: 429, message: 'Too many requests from IP' },
  { id: 'er_2', timestamp: '2026-08-08T06:12:40.000Z', type: 'AIProviderError', endpoint: '/api/plans/generate', status: 502, message: 'AI provider timed out (120s)' },
  { id: 'er_3', timestamp: '2026-08-08T05:44:18.000Z', type: 'ValidationError', endpoint: '/api/auth/signup', status: 400, message: 'Password must be at least 8 characters' },
  { id: 'er_4', timestamp: '2026-08-08T03:20:55.000Z', type: 'MongoNetworkError', endpoint: '-', status: 500, message: 'Connection pool drained' },
  { id: 'er_5', timestamp: '2026-08-07T23:01:29.000Z', type: 'AuthError', endpoint: '/api/users/me', status: 401, message: 'Token expired' },
]

export const logLevels = ['info', 'warning', 'error']

export const aiSettingsDefaults = {
  provider: 'gemini',
  providers: [
    { id: 'openai', name: 'OpenAI', model: 'gpt-4o-mini', enabled: true, keyConfigured: true },
    { id: 'gemini', name: 'Google Gemini', model: 'gemini-1.5-flash', enabled: true, keyConfigured: true },
  ],
  defaults: {
    temperature: 0.4,
    maxTokens: 1024,
    moderationEnabled: true,
    ragEnabled: true,
    cacheResponses: true,
    retryLimit: 3,
    safetyFilter: 'strict',
  },
  endpoints: {
    dietPlan: 'gemini',
    workoutPlan: 'gemini',
    chatReply: 'openai',
    bodyAnalysis: 'gemini',
  },
}

export const systemSettingsDefaults = {
  site: {
    name: 'AI Fitness Coach',
    maintenanceMode: false,
    allowSignups: true,
    allowOnboarding: true,
  },
  auth: {
    jwtExpiryDays: 7,
    requireEmailVerification: false,
    maxLoginAttempts: 5,
    sessionTimeoutMinutes: 60,
  },
  moderation: {
    autoFlagChat: true,
    autoFlagImages: true,
    chatThreshold: 0.7,
    imageThreshold: 0.6,
  },
  limits: {
    maxImageSizeMb: 5,
    allowedFormats: 'jpg, jpeg, png, webp',
    dailyPlanRegenerations: 3,
    rateLimitPerMinute: 60,
  },
}
