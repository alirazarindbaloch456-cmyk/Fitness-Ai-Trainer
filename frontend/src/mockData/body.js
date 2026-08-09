export const bodyAnalysis = {
  id: 'ba_1',
  status: 'approved',
  createdAt: '2026-08-01T10:00:00.000Z',
  images: [
    { angle: 'front', status: 'approved', url: '/mock/photos/current-front.svg' },
    { angle: 'back', status: 'approved', url: '/mock/photos/current-back.svg' },
    { angle: 'left', status: 'approved', url: '/mock/photos/current-left.svg' },
    { angle: 'right', status: 'approved', url: '/mock/photos/current-right.svg' },
  ],
  estimated: {
    bmi: 24.1,
    bodyFat: 18.5,
    postureScore: 82,
    imbalanceScore: 14,
  },
  posture: {
    neck: { label: 'Forward head', severity: 'mild', status: 'fair' },
    shoulders: { label: 'Level', severity: 'none', status: 'good' },
    spine: { label: 'Neutral curve', severity: 'none', status: 'good' },
    hips: { label: 'Slight anterior tilt', severity: 'mild', status: 'fair' },
    knees: { label: 'Aligned', severity: 'none', status: 'good' },
  },
  landmarks: {
    detected: 33,
    expected: 33,
  },
  observations: [
    {
      id: 'ob_1',
      title: 'Posture is mostly balanced',
      detail: 'Shoulder line and knee alignment look healthy. Add single-leg work to continue reinforcing symmetry.',
      severity: 'info',
    },
    {
      id: 'ob_2',
      title: 'Mild forward head noted',
      detail: 'Chin appears slightly projected. Include chin tucks and upper back strengthening twice per week.',
      severity: 'warning',
    },
    {
      id: 'ob_3',
      title: 'Estimated BMI within healthy range',
      detail: 'Estimated BMI 24.1 is within the healthy range for your profile. This is an estimate, not a diagnosis.',
      severity: 'success',
    },
    {
      id: 'ob_4',
      title: 'Composition trending well',
      detail: 'Combined with your strength progress, your current trend supports healthy body recomposition.',
      severity: 'success',
    },
  ],
  disclaimer:
    'This analysis is an AI estimate based on computer vision and is approximate. It is not a medical diagnosis and does not replace a qualified professional.',
}
