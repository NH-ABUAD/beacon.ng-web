export function deriveLogColor(action) {
  const text = action.toLowerCase();
  if (text.includes('suspended')) return 'red';
  if (text.includes('session started')) return 'green';
  if (text.includes('verified') || text.includes('rejected')) return 'green';
  if (text.includes('flagged') || text.includes('investigation')) return 'yellow';
  return 'blue';
}