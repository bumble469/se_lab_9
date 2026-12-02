export const avgMarks = (s) => {
  const m = Object.values(s.marks);
  return m.reduce((sum, x) => sum + x, 0) / m.length;
};

export const isAtRisk = (s) => s.attendance < 75 || avgMarks(s) < 40;

export const studentLabel = (s) => `${s.id} - ${s.name}`;