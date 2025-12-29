
import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../constants';

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleOptionSelect = (idx: number) => {
    if (showResult) return;
    setSelectedOption(idx);
    setShowResult(true);
    if (idx === QUIZ_QUESTIONS[currentQuestion].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-8 text-4xl">
          <i className="fa-solid fa-trophy"></i>
        </div>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Quiz Selesai!</h2>
        <p className="text-xl text-slate-600 mb-8">Skor kamu adalah <span className="text-indigo-600 font-bold">{Math.round((score / QUIZ_QUESTIONS.length) * 100)}</span></p>
        <button 
          onClick={resetQuiz}
          className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  const question = QUIZ_QUESTIONS[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg font-bold text-sm">Soal {currentQuestion + 1} dari {QUIZ_QUESTIONS.length}</span>
        </div>
        <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
        <h3 className="text-2xl font-bold text-slate-900 mb-8 leading-relaxed">{question.question}</h3>
        
        <div className="space-y-4">
          {question.options.map((option, idx) => {
            let bgColor = "bg-slate-50 border-slate-200 hover:border-indigo-400";
            let textColor = "text-slate-700";
            
            if (showResult) {
              if (idx === question.correctAnswer) {
                bgColor = "bg-emerald-50 border-emerald-500";
                textColor = "text-emerald-700";
              } else if (idx === selectedOption) {
                bgColor = "bg-rose-50 border-rose-500";
                textColor = "text-rose-700";
              } else {
                bgColor = "bg-slate-50 border-slate-200 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full p-5 text-left rounded-2xl border-2 transition-all flex items-center gap-4 ${bgColor}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                  ${showResult && idx === question.correctAnswer ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className={`font-medium ${textColor}`}>{option}</span>
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 animate-fadeIn">
            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <i className="fa-solid fa-circle-info text-indigo-500"></i> Penjelasan
            </h4>
            <p className="text-slate-600 leading-relaxed text-sm">{question.explanation}</p>
            <button 
              onClick={handleNext}
              className="mt-6 w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
            >
              Lanjut ke Soal Berikutnya
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
