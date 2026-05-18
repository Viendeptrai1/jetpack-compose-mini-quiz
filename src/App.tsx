/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  Trophy, 
  BookOpen, 
  ChevronRight,
  BrainCircuit,
  Lightbulb
} from 'lucide-react';
import { QUESTIONS } from './constants';
import { QuizStatus } from './types';

export default function App() {
  const [status, setStatus] = useState<QuizStatus>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds

  useEffect(() => {
    let timer: number;
    if (status === 'playing' && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [status, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  const handleStart = () => {
    setStatus('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setTimeLeft(180);
  };

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setStatus('result');
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row overflow-hidden font-sans">
      <AnimatePresence mode="wait">
        {status === 'intro' ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex items-center justify-center p-6"
          >
            <div className="max-w-xl w-full minimal-card p-12 text-center space-y-8">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-brand-blue rounded-2xl flex items-center justify-center text-white">
                  <BrainCircuit size={32} />
                </div>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-bold text-slate-900 leading-tight">
                  Jetpack Compose <br />
                  <span className="text-brand-blue">Mastery Quiz</span>
                </h1>
                <p className="text-slate-500 text-lg">
                  Thử thách bản thân với kiến thức chuyên sâu về Declarative UI, State và Recomposition.
                </p>
              </div>
              <button
                onClick={handleStart}
                className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                Bắt đầu bài kiểm tra
              </button>
              <div className="flex justify-center gap-6 text-sm font-medium text-slate-400 uppercase tracking-widest">
                <span>{QUESTIONS.length} Questions</span>
                <span>•</span>
                <span>3 Minutes</span>
              </div>
            </div>
          </motion.div>
        ) : status === 'playing' ? (
          <div className="flex-1 flex flex-col md:flex-row h-screen overflow-hidden">
            {/* Sidebar */}
            <aside className="w-full md:w-80 bg-white border-b md:border-b-0 md:border-r border-slate-200 flex flex-col">
              <div className="p-8">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-brand-blue"></div>
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">Developer Series</span>
                </div>
                <h1 className="text-xl font-bold text-slate-900">Jetpack Compose</h1>
                <p className="text-sm text-slate-500 mt-1">Fundamentals of Declarative UI</p>
              </div>

              <nav className="flex-1 px-4 py-2 hidden md:block overflow-y-auto">
                <div className="space-y-1">
                  {QUESTIONS.map((q, idx) => (
                    <button
                      key={q.id}
                      onClick={() => !isAnswered && setCurrentQuestionIndex(idx)}
                      disabled={isAnswered}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                        currentQuestionIndex === idx 
                          ? 'bg-blue-50 text-brand-blue' 
                          : 'text-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                        currentQuestionIndex === idx 
                          ? 'bg-brand-blue text-white border-brand-blue' 
                          : 'border-slate-100 text-slate-300'
                      }`}>
                        {idx + 1}
                      </span>
                      <div className="flex-1 text-left">
                        <p className={`text-sm font-semibold truncate ${currentQuestionIndex === idx ? 'text-brand-blue' : ''}`}>
                          Câu hỏi {idx + 1}
                        </p>
                        <p className="text-[10px] uppercase opacity-70">
                          {currentQuestionIndex === idx ? 'Đang làm' : 'Chưa hoàn thành'}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </nav>

              <div className="p-8 border-t border-slate-100 bg-slate-50/30">
                <div className="bg-slate-100 h-2 rounded-full mb-3 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="bg-brand-blue h-full rounded-full"
                  />
                </div>
                <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-tight">
                  <span>Tiến độ</span>
                  <span>{Math.round(progress)}% Hoàn thành</span>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
              {/* Header */}
              <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-10">
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded text-xs font-mono font-medium">BỘ CÂU HỎI TỔNG HỢP</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">Thời gian còn lại</p>
                    <p className={`text-xl font-mono font-bold ${timeLeft < 60 ? 'text-rose-500' : 'text-slate-900'}`}>
                      {formatTime(timeLeft)}
                    </p>
                  </div>
                </div>
              </header>

              {/* Question Section */}
              <section className="flex-1 p-6 md:p-12 overflow-y-auto">
                <div className="max-w-4xl mx-auto">
                  <div className="mb-10">
                    <span className="text-brand-blue font-bold text-sm uppercase tracking-widest mb-4 block">Question {currentQuestionIndex + 1} of {QUESTIONS.length}</span>
                    <h2 className="text-2xl md:text-4xl font-bold text-slate-900 leading-tight">
                      {currentQuestion.text}
                    </h2>
                  </div>

                  <div className="grid gap-4">
                    {currentQuestion.options.map((option, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = idx === currentQuestion.correctAnswer;
                      const showAsCorrect = isAnswered && isCorrect;
                      const showAsWrong = isAnswered && isSelected && !isCorrect;

                      return (
                        <button
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => handleOptionClick(idx)}
                          className={`
                            group flex items-center w-full p-5 md:p-6 bg-white border-2 rounded-2xl text-left transition-all duration-200
                            ${!isAnswered ? 'border-slate-100 hover:border-brand-blue/30 hover:bg-blue-50/50' : ''}
                            ${isSelected && !isAnswered ? 'border-brand-blue bg-blue-50' : ''}
                            ${showAsCorrect ? 'border-emerald-500 bg-emerald-50 ring-4 ring-emerald-50 shadow-sm' : ''}
                            ${showAsWrong ? 'border-rose-500 bg-rose-50 ring-4 ring-rose-50 shadow-sm' : ''}
                            ${isAnswered && !isSelected && !isCorrect ? 'opacity-50 grayscale-[0.2]' : ''}
                          `}
                        >
                          <span className={`
                            w-10 h-10 rounded-lg flex items-center justify-center font-bold mr-5 transition-colors
                            ${showAsCorrect ? 'bg-emerald-500 text-white' : ''}
                            ${showAsWrong ? 'bg-rose-500 text-white' : ''}
                            ${!isAnswered && isSelected ? 'bg-brand-blue text-white' : ''}
                            ${!isAnswered && !isSelected ? 'bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-brand-blue' : ''}
                            ${isAnswered && !isSelected && !isCorrect ? 'bg-slate-50 text-slate-300' : ''}
                          `}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <div className="flex-1">
                            <p className={`text-lg transition-colors ${showAsCorrect ? 'font-medium text-emerald-900' : showAsWrong ? 'font-medium text-rose-900' : 'text-slate-700'}`}>
                              {option}
                            </p>
                          </div>
                          {showAsCorrect && (
                            <div className="ml-4 text-emerald-500">
                              <CheckCircle2 size={24} />
                            </div>
                          )}
                          {showAsWrong && (
                            <div className="ml-4 text-rose-500">
                              <XCircle size={24} />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Footer */}
              <footer className="p-8 bg-white border-t border-slate-200 flex justify-between items-center mt-auto">
                <button 
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0 || isAnswered}
                  className="px-8 py-4 text-slate-400 font-bold uppercase tracking-widest text-xs hover:text-slate-900 disabled:opacity-30 disabled:pointer-events-none"
                >
                  Trở lại
                </button>
                <div className="flex gap-4">
                  <button 
                    disabled={isAnswered}
                    className="px-6 py-4 bg-slate-100 text-slate-500 font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-slate-200 disabled:opacity-0 pointer-events-none"
                  >
                    Bỏ qua
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={!isAnswered}
                    className="px-10 py-4 bg-slate-900 text-white font-bold rounded-xl text-xs uppercase tracking-widest shadow-lg shadow-slate-200 hover:bg-black transition-all disabled:bg-slate-400 disabled:shadow-none"
                  >
                    {currentQuestionIndex === QUESTIONS.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}
                  </button>
                </div>
              </footer>
            </main>
          </div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex items-center justify-center p-6 bg-slate-50"
          >
            <div className="max-w-2xl w-full minimal-card p-12 text-center space-y-10">
              <div className="inline-flex relative">
                <div className="w-24 h-24 bg-brand-blue/10 rounded-full flex items-center justify-center">
                  <Trophy size={48} className="text-brand-blue" />
                </div>
                <div className="absolute -top-1 -right-1 w-10 h-10 bg-brand-blue text-white rounded-full flex items-center justify-center font-bold border-4 border-white">
                  {score}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-slate-900">Kết quả bài thi</h2>
                <p className="text-slate-500 text-lg flex items-center justify-center gap-2">
                  Bạn trả lời đúng <b>{score}/{QUESTIONS.length}</b> câu hỏi.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100">
                  <p className="text-emerald-600 font-bold uppercase tracking-widest text-xs mb-1">Đúng</p>
                  <p className="text-3xl font-bold text-emerald-700">{score}</p>
                </div>
                <div className="bg-rose-50/50 p-6 rounded-2xl border border-rose-100">
                  <p className="text-rose-600 font-bold uppercase tracking-widest text-xs mb-1">Sai</p>
                  <p className="text-3xl font-bold text-rose-700">{QUESTIONS.length - score}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleStart}
                  className="flex-1 bg-brand-blue text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                >
                  Làm lại
                </button>
                <button
                  onClick={() => setStatus('intro')}
                  className="flex-1 bg-white text-slate-700 border border-slate-200 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
                >
                  Trang chủ
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
