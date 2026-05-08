/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SubjectId, SubjectResult, SemesterGrades, GradeData } from './types';
import { ALL_SUBJECTS } from './constants';
import { SubjectSelector } from './components/SubjectSelector';
import { SemesterTable } from './components/SemesterTable';
import { AnnualResult } from './components/AnnualResult';
import { GraduationCap, LayoutDashboard, Calendar, BarChart3, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const INITIAL_SEMESTER: SemesterGrades = {
  regular: [0],
  midTerm: null,
  final: null,
};

const INITIAL_DATA: GradeData = {
  results: ALL_SUBJECTS.reduce((acc, sub) => ({
    ...acc,
    [sub.id]: {
      sem1: { ...INITIAL_SEMESTER, regular: [0] },
      sem2: { ...INITIAL_SEMESTER, regular: [0] },
    }
  }), {} as Record<SubjectId, SubjectResult>),
};

export default function App() {
  const [selectedSubjectIds, setSelectedSubjectIds] = useState<SubjectId[]>(() => {
    const saved = localStorage.getItem('selectedSubjects');
    return saved ? JSON.parse(saved) : [];
  });

  const [gradeData, setGradeData] = useState<GradeData>(() => {
    const saved = localStorage.getItem('gradeData');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [activeTab, setActiveTab] = useState<'settings' | 'sem1' | 'sem2' | 'annual'>('settings');

  useEffect(() => {
    localStorage.setItem('selectedSubjects', JSON.stringify(selectedSubjectIds));
  }, [selectedSubjectIds]);

  useEffect(() => {
    localStorage.setItem('gradeData', JSON.stringify(gradeData));
  }, [gradeData]);

  const toggleSubject = (id: SubjectId) => {
    setSelectedSubjectIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(i => i !== id);
      }
      if (prev.length < 9) {
        return [...prev, id];
      }
      return prev;
    });
  };

  const updateGrades = (id: SubjectId, semester: 1 | 2, grades: SemesterGrades) => {
    setGradeData(prev => ({
      ...prev,
      results: {
        ...prev.results,
        [id]: {
          ...prev.results[id],
          [semester === 1 ? 'sem1' : 'sem2']: grades
        }
      }
    }));
  };

  const isReady = selectedSubjectIds.length === 9;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Sidebar / Sidebar Navigation */}
      <div className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 hidden lg:flex flex-col z-10">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-indigo-100 shadow-lg">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">GradeFlow</span>
        </div>
        
        <nav className="p-4 flex-1 space-y-2 mt-4">
          <TabButton 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
            icon={<Settings className="w-5 h-5" />}
            label="Cài đặt môn học"
          />
          <TabButton 
            active={activeTab === 'sem1'} 
            onClick={() => isReady && setActiveTab('sem1')}
            icon={<Calendar className="w-5 h-5" />}
            label="Học kỳ 1"
            disabled={!isReady}
          />
          <TabButton 
            active={activeTab === 'sem2'} 
            onClick={() => isReady && setActiveTab('sem2')}
            icon={<Calendar className="w-5 h-5" />}
            label="Học kỳ 2"
            disabled={!isReady}
          />
          <TabButton 
            active={activeTab === 'annual'} 
            onClick={() => isReady && setActiveTab('annual')}
            icon={<BarChart3 className="w-5 h-5" />}
            label="Tổng kết cả năm"
            disabled={!isReady}
          />
        </nav>
        
        <div className="p-6 text-xs text-gray-400 border-top border-gray-100">
          &copy; 2026 GradeFlow App
        </div>
      </div>

      {/* Main Content */}
      <main className="lg:pl-64 min-h-screen">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 p-4 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 lg:hidden">
            <GraduationCap className="w-6 h-6 text-indigo-600" />
            <h1 className="font-bold text-xl">GradeFlow</h1>
          </div>
          <div className="hidden lg:block">
            <h1 className="text-lg font-medium text-gray-500">
              {activeTab === 'settings' && 'Thiết lập danh sách môn học'}
              {activeTab === 'sem1' && 'Thông tin điểm Học kỳ 1'}
              {activeTab === 'sem2' && 'Thông tin điểm Học kỳ 2'}
              {activeTab === 'annual' && 'Báo cáo kết quả cả năm'}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Trạng thái</span>
              <span className={`text-sm font-semibold flex items-center gap-1.5 ${isReady ? 'text-green-600' : 'text-amber-500'}`}>
                <span className={`w-2 h-2 rounded-full ${isReady ? 'bg-green-500' : 'bg-amber-500'}`} />
                {isReady ? 'Sẵn sàng' : 'Chưa đủ 9 môn'}
              </span>
            </div>
          </div>
        </header>

        {/* Mobile Nav */}
        <div className="lg:hidden flex overflow-x-auto p-2 bg-white border-b border-gray-100 gap-2 scrollbar-none">
          <MobileTabButton 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
            label="Môn học"
          />
          <MobileTabButton 
            active={activeTab === 'sem1'} 
            onClick={() => isReady && setActiveTab('sem1')}
            label="Kỳ 1"
            disabled={!isReady}
          />
          <MobileTabButton 
            active={activeTab === 'sem2'} 
            onClick={() => isReady && setActiveTab('sem2')}
            label="Kỳ 2"
            disabled={!isReady}
          />
          <MobileTabButton 
            active={activeTab === 'annual'} 
            onClick={() => isReady && setActiveTab('annual')}
            label="Tổng kết"
            disabled={!isReady}
          />
        </div>

        <div className="max-w-6xl mx-auto p-4 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'settings' && (
                <SubjectSelector 
                  selectedIds={selectedSubjectIds} 
                  onToggle={toggleSubject} 
                />
              )}
              {activeTab === 'sem1' && isReady && (
                <SemesterTable 
                  selectedIds={selectedSubjectIds} 
                  semester={1} 
                  grades={Object.fromEntries(
                    selectedSubjectIds.map(id => [id, gradeData.results[id].sem1])
                  ) as any}
                  onUpdate={updateGrades} 
                />
              )}
              {activeTab === 'sem2' && isReady && (
                <SemesterTable 
                  selectedIds={selectedSubjectIds} 
                  semester={2} 
                  grades={Object.fromEntries(
                    selectedSubjectIds.map(id => [id, gradeData.results[id].sem2])
                  ) as any}
                  onUpdate={updateGrades} 
                />
              )}
              {activeTab === 'annual' && isReady && (
                <AnnualResult 
                  selectedIds={selectedSubjectIds} 
                  results={gradeData.results} 
                />
              )}
            </motion.div>
          </AnimatePresence>
          
          {!isReady && activeTab !== 'settings' && (
            <div className="mt-12 text-center p-12 bg-white rounded-3xl border border-dashed border-gray-200">
              <div className="bg-amber-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Bạn chưa chọn đủ môn học</h3>
              <p className="text-gray-500 mb-6">Hãy quay lại bước cài đặt để chọn đủ 9 môn học trước khi bắt đầu nhập điểm.</p>
              <button 
                onClick={() => setActiveTab('settings')}
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
              >
                Quay lại Cài đặt
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function TabButton({ active, onClick, icon, label, disabled = false }: any) {
  return (
    <button
      id={`tab-${label}`}
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all
        ${disabled ? 'opacity-30 cursor-not-allowed text-gray-400' : 'cursor-pointer'}
        ${active 
          ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}
      `}
    >
      {icon}
      <span>{label}</span>
      {active && (
        <motion.div 
          layoutId="activeTab" 
          className="ml-auto w-1.5 h-1.5 bg-indigo-600 rounded-full" 
        />
      )}
    </button>
  );
}

function MobileTabButton({ active, onClick, label, disabled = false }: any) {
  return (
    <button
      id={`mobile-tab-${label}`}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-all
        ${disabled ? 'opacity-30' : 'cursor-pointer'}
        ${active ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-100 text-gray-500'}
      `}
    >
      {label}
    </button>
  );
}
