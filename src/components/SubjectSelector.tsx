import React from 'react';
import { Subject, SubjectId } from '../types';
import { ALL_SUBJECTS } from '../constants';
import { Check, Settings2 } from 'lucide-react';

interface Props {
  selectedIds: SubjectId[];
  onToggle: (id: SubjectId) => void;
}

export const SubjectSelector: React.FC<Props> = ({ selectedIds, onToggle }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <Settings2 className="w-5 h-5 text-indigo-600" />
        <h2 className="text-xl font-semibold text-gray-900">Cài đặt môn học</h2>
      </div>
      <p className="text-sm text-gray-500 mb-4">Chọn đúng 9 môn học để bắt đầu tính điểm.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {ALL_SUBJECTS.map((subject) => {
          const isSelected = selectedIds.includes(subject.id);
          const isDisabled = !isSelected && selectedIds.length >= 9;
          
          return (
            <button
              key={subject.id}
              id={`subject-${subject.id}`}
              onClick={() => onToggle(subject.id)}
              disabled={isDisabled && !isSelected}
              className={`
                flex items-center justify-between p-3 rounded-xl border transition-all
                ${isSelected 
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm' 
                  : 'bg-gray-50 border-gray-100 text-gray-600 hover:border-gray-200'}
                ${isDisabled && !isSelected ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <span className="font-medium text-sm">{subject.name}</span>
              {isSelected && <Check className="w-4 h-4" />}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">
          Đã chọn: <span className="text-indigo-600">{selectedIds.length}/9</span>
        </span>
        {selectedIds.length !== 9 && (
          <span className="text-xs text-amber-600 animate-pulse bg-amber-50 px-2 py-1 rounded">
            Cần chọn đủ 9 môn
          </span>
        )}
      </div>
    </div>
  );
};
