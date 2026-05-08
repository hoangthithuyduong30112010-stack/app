import React from 'react';
import { Subject, SubjectId, SemesterGrades } from '../types';
import { ALL_SUBJECTS } from '../constants';
import { calculateSemesterAvg } from '../utils';
import { BookOpen, Plus, Trash2 } from 'lucide-react';

interface Props {
  selectedIds: SubjectId[];
  semester: 1 | 2;
  grades: Record<SubjectId, SemesterGrades>;
  onUpdate: (id: SubjectId, semester: 1 | 2, grades: SemesterGrades) => void;
}

export const SemesterTable: React.FC<Props> = ({ selectedIds, semester, grades, onUpdate }) => {
  const selectedSubjects = ALL_SUBJECTS.filter(s => selectedIds.includes(s.id));

  const handleRegularChange = (id: SubjectId, index: number, value: string) => {
    const numValue = value === '' ? 0 : parseFloat(value);
    if (isNaN(numValue) || numValue < 0 || numValue > 10) return;
    
    const currentGrades = grades[id];
    const newRegular = [...currentGrades.regular];
    newRegular[index] = numValue;
    onUpdate(id, semester, { ...currentGrades, regular: newRegular });
  };

  const addRegular = (id: SubjectId) => {
    const currentGrades = grades[id];
    onUpdate(id, semester, { ...currentGrades, regular: [...currentGrades.regular, 0] });
  };

  const removeRegular = (id: SubjectId, index: number) => {
    const currentGrades = grades[id];
    const newRegular = currentGrades.regular.filter((_, i) => i !== index);
    onUpdate(id, semester, { ...currentGrades, regular: newRegular });
  };

  const handleSingleGrade = (id: SubjectId, field: 'midTerm' | 'final', value: string) => {
    const numValue = value === '' ? null : parseFloat(value);
    if (numValue !== null && (isNaN(numValue) || numValue < 0 || numValue > 10)) return;
    
    const currentGrades = grades[id];
    onUpdate(id, semester, { ...currentGrades, [field]: numValue });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex items-center gap-2 bg-indigo-50/30">
        <BookOpen className="w-5 h-5 text-indigo-600" />
        <h2 className="text-xl font-semibold text-gray-900">Bảng điểm Học kỳ {semester}</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="p-4 text-sm font-semibold text-gray-600 border-b border-gray-100 w-40">Môn học</th>
              <th className="p-4 text-sm font-semibold text-gray-600 border-b border-gray-100">TX (Thường xuyên)</th>
              <th className="p-4 text-sm font-semibold text-gray-600 border-b border-gray-100 w-24 text-center">Giữa kì (hệ số 2)</th>
              <th className="p-4 text-sm font-semibold text-gray-600 border-b border-gray-100 w-24 text-center">Cuối kì (hệ số 3)</th>
              <th className="p-4 text-sm font-semibold text-gray-600 border-b border-gray-100 w-24 text-center">Điểm TB</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {selectedSubjects.map((subject) => {
              const subjectGrades = grades[subject.id];
              const avg = calculateSemesterAvg(subjectGrades);
              
              return (
                <tr key={subject.id} className="hover:bg-gray-50/30 transition-colors">
                  <td className="p-4 font-medium text-gray-900">{subject.name}</td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2 items-center">
                      {subjectGrades.regular.map((val, idx) => (
                        <div key={idx} className="relative group">
                          <input
                            id={`reg-${subject.id}-${semester}-${idx}`}
                            type="number"
                            step="0.1"
                            min="0"
                            max="10"
                            value={val === 0 ? '' : val}
                            placeholder="0"
                            onChange={(e) => handleRegularChange(subject.id, idx, e.target.value)}
                            className="w-14 p-2 text-center rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm font-medium"
                          />
                          <button
                            id={`del-reg-${subject.id}-${semester}-${idx}`}
                            onClick={() => removeRegular(subject.id, idx)}
                            className="absolute -top-2 -right-2 bg-red-100 text-red-600 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      <button
                        id={`add-reg-${subject.id}-${semester}`}
                        onClick={() => addRegular(subject.id)}
                        className="p-2 rounded-lg border border-dashed border-gray-300 text-gray-400 hover:text-indigo-600 hover:border-indigo-300 transition-all"
                        title="Thêm điểm thường xuyên"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                  <td className="p-4">
                    <input
                      id={`mid-${subject.id}-${semester}`}
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={subjectGrades.midTerm === null ? '' : subjectGrades.midTerm}
                      placeholder="-"
                      onChange={(e) => handleSingleGrade(subject.id, 'midTerm', e.target.value)}
                      className="w-16 mx-auto block p-2 text-center rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 font-medium"
                    />
                  </td>
                  <td className="p-4">
                    <input
                      id={`final-${subject.id}-${semester}`}
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={subjectGrades.final === null ? '' : subjectGrades.final}
                      placeholder="-"
                      onChange={(e) => handleSingleGrade(subject.id, 'final', e.target.value)}
                      className="w-16 mx-auto block p-2 text-center rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 font-medium"
                    />
                  </td>
                  <td className="p-4 text-center">
                    <span className={`
                      font-bold text-sm px-2 py-1 rounded
                      ${avg !== null 
                        ? (avg >= 8 ? 'bg-green-50 text-green-700' : avg >= 6.5 ? 'bg-indigo-50 text-indigo-700' : 'bg-gray-50 text-gray-600')
                        : 'text-gray-300'}
                    `}>
                      {avg !== null ? avg.toFixed(1) : '-'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
