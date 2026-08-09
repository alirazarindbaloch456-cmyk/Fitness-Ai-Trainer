export const currentUser = {
  id: 'u_1001',
  name: 'Alex Morgan',
  email: 'alex@example.com',
  role: 'user',
  status: 'active',
  avatar: null,
  createdAt: '2026-01-12T10:00:00.000Z',
  goal: 'Muscle Building',
  profile: {
    age: 28,
    height: 178,
    weight: 76,
    gender: 'male',
    activityLevel: 'Moderately active',
    experienceLevel: 'Intermediate',
  },
  preferences: {
    notifications: { email: true, push: true, weeklyDigest: true },
    privacy: { shareProgress: false },
    measurementUnit: 'metric',
  },
  fitnessScore: 78,
  streak: 12,
  currentWeight: 76.4,
  dailyCalories: 2450,
  lastLogin: '2026-08-08T08:30:00.000Z',
}

export const adminUser = {
  id: 'u_0001',
  name: 'Coach Admin',
  email: 'admin@aifitnesscoach.app',
  role: 'admin',
  status: 'active',
  avatar: null,
  createdAt: '2025-11-01T09:00:00.000Z',
}

export const adminUsers = [
  { id: 'u_1001', name: 'Alex Morgan', email: 'alex@example.com', role: 'user', status: 'active', lastLogin: '2026-08-08T08:30:00.000Z', planUsage: 12, fitnessScore: 78, joined: '2026-01-12' },
  { id: 'u_1002', name: 'Priya Sharma', email: 'priya@example.com', role: 'user', status: 'active', lastLogin: '2026-08-07T21:10:00.000Z', planUsage: 8, fitnessScore: 64, joined: '2026-02-03' },
  { id: 'u_1003', name: 'Marcus Chen', email: 'marcus@example.com', role: 'user', status: 'active', lastLogin: '2026-08-08T07:45:00.000Z', planUsage: 21, fitnessScore: 88, joined: '2025-12-19' },
  { id: 'u_1004', name: 'Sofia Rodriguez', email: 'sofia@example.com', role: 'user', status: 'suspended', lastLogin: '2026-08-02T14:22:00.000Z', planUsage: 3, fitnessScore: 41, joined: '2026-03-28' },
  { id: 'u_1005', name: 'James Okafor', email: 'james@example.com', role: 'user', status: 'banned', lastLogin: '2026-07-15T11:00:00.000Z', planUsage: 0, fitnessScore: 12, joined: '2026-06-01' },
  { id: 'u_1006', name: 'Emma Wilson', email: 'emma@example.com', role: 'user', status: 'active', lastLogin: '2026-08-08T06:20:00.000Z', planUsage: 15, fitnessScore: 82, joined: '2026-01-30' },
  { id: 'u_1007', name: 'Lucas Silva', email: 'lucas@example.com', role: 'user', status: 'active', lastLogin: '2026-08-06T19:05:00.000Z', planUsage: 6, fitnessScore: 55, joined: '2026-04-11' },
  { id: 'u_1008', name: "Aisha Bello", email: 'aisha@example.com', role: 'user', status: 'active', lastLogin: '2026-08-08T09:02:00.000Z', planUsage: 19, fitnessScore: 90, joined: '2025-12-05' },
  { id: 'u_1009', name: 'Tom Becker', email: 'tom@example.com', role: 'user', status: 'suspended', lastLogin: '2026-07-28T16:40:00.000Z', planUsage: 2, fitnessScore: 33, joined: '2026-05-22' },
  { id: 'u_1010', name: 'Nina Patel', email: 'nina@example.com', role: 'user', status: 'active', lastLogin: '2026-08-07T12:33:00.000Z', planUsage: 10, fitnessScore: 71, joined: '2026-02-18' },
  { id: 'u_1011', name: 'Owen Clark', email: 'owen@example.com', role: 'user', status: 'active', lastLogin: '2026-08-05T08:58:00.000Z', planUsage: 7, fitnessScore: 59, joined: '2026-03-09' },
  { id: 'u_1012', name: 'Mia Andersson', email: 'mia@example.com', role: 'user', status: 'active', lastLogin: '2026-08-08T05:47:00.000Z', planUsage: 16, fitnessScore: 85, joined: '2026-01-05' },
  { id: 'u_0001', name: 'Coach Admin', email: 'admin@aifitnesscoach.app', role: 'admin', status: 'active', lastLogin: '2026-08-08T09:00:00.000Z', planUsage: 0, fitnessScore: null, joined: '2025-11-01' },
]

export const adminUserDetail = (id) =>
  adminUsers.find((u) => u.id === id) || adminUsers[0]
