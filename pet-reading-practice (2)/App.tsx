import React, { useState, useEffect } from 'react';
import { tests } from './data';
import { TestData, QuizState } from './types';
import { BookOpen, CheckCircle, XCircle, RefreshCcw, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [activeTestId, setActiveTestId] = useState<string>(tests[0].id);
  const [quizStates, setQuizStates] = useState<Record<string, QuizState>>(() => {
    const initialStates: Record<string, QuizState> = {};
    tests.forEach(test => {
      initialStates[test.id] = {
        answers: {},
        isSubmitted: false,
        score: null,
      };
    });
    return initialStates;
  });

  const activeTest = tests.find(t => t.id === activeTestId) as TestData;
  const currentQuizState = quizStates[activeTestId];

  const handleAnswerSelect = (questionId: number, optionId: string) => {
    if (currentQuizState.isSubmitted) return;

    setQuizStates(prev => ({
      ...prev,
      [activeTestId]: {
        ...prev[activeTestId],
        answers: {
          ...prev[activeTestId].answers,
          [questionId]: optionId,
        },
      },
    }));
  };

  const handleSubmit = () => {
    const totalQuestions = activeTest.questions.length;
    let correctCount = 0;

    activeTest.questions.forEach(q => {
      if (currentQuizState.answers[q.id] === q.correctAnswerId) {
        correctCount++;
      }
    });

    const rawScore = (correctCount / totalQuestions) * 10;
    // Round to 1 decimal place
    const formattedScore = Math.round(rawScore * 10) / 10;

    setQuizStates(prev => ({
      ...prev,
      [activeTestId]: {
        ...prev[activeTestId],
        isSubmitted: true,
        score: formattedScore,
      },
    }));
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset this test? Your progress will be lost.")) {
      setQuizStates(prev => ({
        ...prev,
        [activeTestId]: {
          answers: {},
          isSubmitted: false,
          score: null,
        },
      }));
    }
  };

  // Formats the passage text to highlight the numbers (1), (2), etc.
  const formatPassage = (text: string) => {
    // Split by double newlines for paragraphs
    const paragraphs = text.split('\n\n');
    
    return paragraphs.map((para, pIndex) => {
       // Regex to find (number) _______ patterns or just (number)
       const parts = para.split(/(\(\d\)\s*_+)/g);
       return (
         <p key={pIndex} className="mb-4 leading-relaxed text-lg text-slate-700 font-serif">
           {parts.map((part, index) => {
             const match = part.match(/\((\d)\)/);
             if (match) {
               const num = match[1];
               return (
                 <span key={index} className="inline-block mx-1 font-sans">
                    <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md text-sm font-bold border border-indigo-200">
                      {num}
                    </span>
                    <span className="text-slate-400 tracking-wider select-none">______</span>
                 </span>
               );
             }
             return <span key={index}>{part}</span>;
           })}
         </p>
       )
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-700">
            <BookOpen className="w-6 h-6" />
            <h1 className="font-bold text-xl tracking-tight">PET Master <span className="text-slate-400 font-normal text-sm ml-1">Part 5 Practice</span></h1>
          </div>
          
          {/* Test Selector */}
          <div className="flex bg-gray-100 p-1 rounded-lg">
            {tests.map(test => (
              <button
                key={test.id}
                onClick={() => setActiveTestId(test.id)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                  activeTestId === test.id
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {test.title}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-6xl mx-auto w-full p-4 md:p-6 lg:p-8">
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Column: Reading Passage */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="bg-slate-50 border-b border-gray-100 px-6 py-4">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Topic</h2>
              <h3 className="text-2xl font-serif font-bold text-slate-800">{activeTest.topic}</h3>
            </div>
            <div className="p-6 md:p-8 overflow-y-auto max-h-[calc(100vh-200px)]">
              {formatPassage(activeTest.passage)}
            </div>
          </div>

          {/* Right Column: Questions */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 relative">
               {currentQuizState.isSubmitted && (
                <div className="absolute -top-3 -right-3 animate-in fade-in zoom-in duration-300">
                    <div className={`rounded-full px-4 py-2 shadow-lg text-white font-bold flex items-center gap-2 ${
                      (currentQuizState.score || 0) >= 8 ? 'bg-green-500' : 
                      (currentQuizState.score || 0) >= 5 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}>
                      <GraduationCap className="w-5 h-5" />
                      <span>Score: {currentQuizState.score}/10</span>
                    </div>
                </div>
               )}

              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-slate-800">Questions</h3>
                {!currentQuizState.isSubmitted ? (
                    <span className="text-xs font-medium px-2 py-1 bg-blue-50 text-blue-700 rounded-md">
                      In Progress
                    </span>
                ) : (
                    <button 
                      onClick={handleReset}
                      className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-md flex items-center gap-1 transition-colors"
                    >
                      <RefreshCcw className="w-3 h-3" /> Reset
                    </button>
                )}
              </div>

              <div className="space-y-6">
                {activeTest.questions.map((q) => {
                  const userAnswer = currentQuizState.answers[q.id];
                  const isCorrect = currentQuizState.isSubmitted && userAnswer === q.correctAnswerId;
                  const isWrong = currentQuizState.isSubmitted && userAnswer && userAnswer !== q.correctAnswerId;

                  return (
                    <div key={q.id} className={`border-b border-gray-100 pb-6 last:border-0 last:pb-0 ${
                      currentQuizState.isSubmitted 
                        ? isCorrect 
                          ? 'opacity-100' 
                          : isWrong 
                            ? 'opacity-100'
                            : 'opacity-50 grayscale'
                        : ''
                    }`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-slate-800 text-white text-xs font-bold rounded w-6 h-6 flex items-center justify-center">
                          {q.id}
                        </span>
                        <span className="text-sm text-slate-500 font-medium">Select the correct word:</span>
                        
                        {/* Feedback Icons */}
                        {currentQuizState.isSubmitted && isCorrect && (
                          <span className="ml-auto flex items-center gap-1 text-green-600 text-sm font-bold">
                            <CheckCircle className="w-4 h-4" /> Correct
                          </span>
                        )}
                        {currentQuizState.isSubmitted && isWrong && (
                          <span className="ml-auto flex items-center gap-1 text-red-500 text-sm font-bold">
                            <XCircle className="w-4 h-4" /> Wrong
                          </span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        {q.options.map(opt => {
                          const isSelected = userAnswer === opt.id;
                          let btnClass = "border border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-slate-600";
                          
                          if (isSelected) {
                            btnClass = "bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm ring-1 ring-indigo-500";
                            if (currentQuizState.isSubmitted) {
                              if (isCorrect) btnClass = "bg-green-50 border-green-500 text-green-700 ring-1 ring-green-500";
                              if (isWrong) btnClass = "bg-red-50 border-red-500 text-red-700 ring-1 ring-red-500";
                            }
                          }

                          return (
                            <button
                              key={opt.id}
                              onClick={() => handleAnswerSelect(q.id, opt.id)}
                              disabled={currentQuizState.isSubmitted}
                              className={`relative text-left px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${btnClass}`}
                            >
                              <span className="inline-block w-4 font-bold mr-1 opacity-50">{opt.id}.</span>
                              {opt.text}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 sticky bottom-4 lg:static">
              {!currentQuizState.isSubmitted ? (
                 <button
                 onClick={handleSubmit}
                 disabled={Object.keys(currentQuizState.answers).length < activeTest.questions.length}
                 className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
               >
                 Submit Answers
               </button>
              ) : (
                <div className="text-center">
                  <p className="text-sm text-slate-500 mb-2">
                    Review your answers above. The correct answers are hidden to encourage re-trying.
                  </p>
                  <button
                    onClick={handleReset}
                    className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;