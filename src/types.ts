export type SubjectId = 
  | 'toan' | 'vat_li' | 'hoa' | 'lich_su' | 'sinh_hoc' | 'tin_hoc' 
  | 'qpan' | 'ngu_van' | 'ngoai_ngu' | 'dia_li' | 'tieng_trung' 
  | 'gdkt_pl' | 'cong_nghe';

export interface Subject {
  id: SubjectId;
  name: string;
}

export interface SemesterGrades {
  regular: number[];
  midTerm: number | null;
  final: number | null;
}

export interface SubjectResult {
  sem1: SemesterGrades;
  sem2: SemesterGrades;
}

export type SubjectSelection = Record<SubjectId, boolean>;

export interface GradeData {
  results: Record<SubjectId, SubjectResult>;
}

export interface CalculationResult {
  avgSem1: number | null;
  avgSem2: number | null;
  avgAnnual: number | null;
}

export type Classification = 'Xuất sắc' | 'Giỏi' | 'Khá' | 'Trung bình' | 'Chưa xếp loại';
