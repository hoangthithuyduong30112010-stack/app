import React from 'react';
import { SubjectId, SubjectResult, Classification } from '../types';
import { ALL_SUBJECTS } from '../constants';
import { calculateSemesterAvg, calculateAnnualAvg, getClassification } from '../utils';
import { Trophy, Award, TrendingUp } from 'lucide-react';

interface Props {
  selectedIds: SubjectId[];
  results: Record<SubjectId, SubjectResult>;
}

export const AnnualResult: React.FC<Props> = ({ selectedIds, results }) => {
  const selectedSubjects = ALL_SUBJECTS.filter(s => selectedIds.includes(s.id));
  
  const annualAverages = selectedSubjects.map(s => calculateAnnualAvg(results[s.id])).filter((a): a is number => a !== null);
  const classification = getClassification(annualAverages);

  const getClassificationColor = (c: Classification) => {
    switch (c) {
      case 'Xuất sắc': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Giỏi': return 'text-indigo-600 bg-indigo-50 border-indigo-100';
      case 'Khá': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'Trung bình': return 'text-gray-600 bg-gray-50 border-gray-100';
      default: return 'text-gray-400 bg-gray-50 border-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-indigo-50/30">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-900">Tổng kết cả năm</h2>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${getClassificationColor(classification)}`}>
            <Award className="w-5 h-5" />
            <span className="font-bold">{classification}</span>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="p-4 text-sm font-semibold text-gray-600 border-b border-gray-100">Môn học</th>
                <th className="p-4 text-sm font-semibold text-gray-600 border-b border-gray-100 text-center">TB Học kỳ 1</th>
                <th className="p-4 text-sm font-semibold text-gray-600 border-b border-gray-100 text-center">TB Học kỳ 2</th>
                <th className="p-4 text-sm font-semibold text-gray-600 border-b border-gray-100 text-center">Trung bình cả năm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {selectedSubjects.map((subject) => {
                const res = results[subject.id];
                const avg1 = calculateSemesterAvg(res.sem1);
                const avg2 = calculateSemesterAvg(res.sem2);
                const annual = calculateAnnualAvg(res);
                
                return (
                  <tr key={subject.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="p-4 font-medium text-gray-900">{subject.name}</td>
                    <td className="p-4 text-center">
                      <span className="text-gray-600 font-medium">
                        {avg1 !== null ? avg1.toFixed(1) : '-'}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-gray-600 font-medium">
                        {avg2 !== null ? avg2.toFixed(1) : '-'}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`
                        font-bold text-base px-3 py-1 rounded-full
                        ${annual !== null 
                          ? (annual >= 8 ? 'bg-green-100 text-green-700' : annual >= 6.5 ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600')
                          : 'text-gray-300'}
                      `}>
                        {annual !== null ? annual.toFixed(1) : '-'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            <h3 className="font-semibold text-gray-900">Chi tiết xét danh hiệu</h3>
          </div>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 shrink-0" />
              <span><strong>Xuất sắc</strong>: Có ít nhất 6 môn từ 9.0 trở lên và các môn còn lại không dưới 6.5.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-1.5 shrink-0" />
              <span><strong>Giỏi</strong>: Có ít nhất 6 môn từ 8.0 trở lên và các môn còn lại không dưới 6.5.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1.5 shrink-0" />
              <span><strong>Khá</strong>: Có ít nhất 6 môn từ 6.5 trở lên và các môn còn lại không dưới 5.0.</span>
            </li>
          </ul>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-200">
          <h3 className="font-semibold text-lg mb-2">Thống kê nhanh</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm opacity-80 mb-1">
                <span>Số môn hoàn thành điểm</span>
                <span>{annualAverages.length}/{selectedIds.length}</span>
              </div>
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-500" 
                  style={{ width: `${(annualAverages.length / (selectedIds.length || 1)) * 100}%` }}
                />
              </div>
            </div>
            <div className="pt-2">
              <p className="text-sm opacity-80">Gợi ý:</p>
              <p className="text-sm italic">
                {annualAverages.length < selectedIds.length 
                  ? "Hãy nhập đủ điểm cho cả 2 học kỳ để xem kết quả xếp loại cuối năm."
                  : classification === 'Xuất sắc' 
                    ? "Thành tích tuyệt vời! Hãy tiếp tục phát huy nhé."
                    : classification === 'Giỏi'
                      ? "Kết quả rất tốt! Một chút nỗ lực nữa để đạt xuất sắc nhé."
                      : "Hãy cố gắng hơn trong các môn học còn lại."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
