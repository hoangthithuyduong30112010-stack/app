import { SemesterGrades, SubjectResult, Classification } from './types';

export const calculateSemesterAvg = (grades: SemesterGrades): number | null => {
  const { regular, midTerm, final } = grades;
  if (midTerm === null || final === null || regular.length === 0) return null;
  
  const sumRegular = regular.reduce((a, b) => a + b, 0);
  const avg = (sumRegular + midTerm * 2 + final * 3) / (regular.length + 5);
  return Math.round(avg * 10) / 10;
};

export const calculateAnnualAvg = (result: SubjectResult): number | null => {
  const avg1 = calculateSemesterAvg(result.sem1);
  const avg2 = calculateSemesterAvg(result.sem2);
  
  if (avg1 === null || avg2 === null) return null;
  
  const avg = (avg1 + avg2 * 2) / 3;
  return Math.round(avg * 10) / 10;
};

export const getClassification = (subjectAverages: number[]): Classification => {
  if (subjectAverages.length === 0) return 'Chưa xếp loại';
  
  // Xuất sắc: 6 môn >= 9.0, còn lại >= 6.5
  const over9 = subjectAverages.filter(a => a >= 9.0).length;
  const allOver65 = subjectAverages.every(a => a >= 6.5);
  if (over9 >= 6 && allOver65) return 'Xuất sắc';
  
  // Giỏi: 6 môn >= 8.0, còn lại >= 6.5
  const over8 = subjectAverages.filter(a => a >= 8.0).length;
  if (over8 >= 6 && allOver65) return 'Giỏi';
  
  // Khá: 6 môn >= 6.5, còn lại >= 5.0
  const over65 = subjectAverages.filter(a => a >= 6.5).length;
  const allOver5 = subjectAverages.every(a => a >= 5.0);
  if (over65 >= 6 && allOver5) return 'Khá';
  
  return 'Trung bình';
};
