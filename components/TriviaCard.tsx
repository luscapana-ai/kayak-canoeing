import React, { useState, useEffect } from 'react';
import { generateTriviaQuestion } from '../services/geminiService';
import { QuizQuestion } from '../types';
import { Trophy, RefreshCw, Loader2, CheckCircle, XCircle } from 'lucide-react';

const TriviaCard: React.FC = () => {
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const fetchQuestion = async () => {
    setLoading(true);
    setHasAnswered(false);
    setSelectedAnswer(null);
    try {
      const q = await generateTriviaQuestion();
      setQuestion(q);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestion();
  }, []);

  const handleAnswer = (index: number) => {
    if (hasAnswered) return;
    setSelectedAnswer(index);
    setHasAnswered(true);
    if (index === question?.correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  if (!question && loading) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center justify-center min-h-[300px]">
        <Loader2 className="animate-spin h-8 w-8 text-cyan-600 mb-2" />
        <p className="text-slate-500">Loading challenge...</p>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Trophy size={100} className="text-yellow-500" />
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-slate-900 flex items-center">
            <Trophy className="mr-2 text-yellow-500" size={20} />
            Paddle Trivia
          </h3>
          <span className="text-sm font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            Score: {score}
          </span>
        </div>

        <p className="text-lg text-slate-800 font-medium mb-6">
          {question.question}
        </p>

        <div className="space-y-3">
          {question.options?.map((option, idx) => {
            let buttonStyle = "border-slate-200 hover:bg-slate-50 text-slate-700";
            
            if (hasAnswered) {
              if (idx === question.correctAnswerIndex) {
                buttonStyle = "bg-green-100 border-green-300 text-green-800 font-medium";
              } else if (idx === selectedAnswer && idx !== question.correctAnswerIndex) {
                buttonStyle = "bg-red-50 border-red-200 text-red-700";
              } else {
                buttonStyle = "opacity-50 border-slate-100";
              }
            } else if (selectedAnswer === idx) {
              buttonStyle = "bg-cyan-50 border-cyan-300 text-cyan-800";
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={hasAnswered}
                className={`w-full text-left p-3 rounded-lg border transition-all duration-200 flex justify-between items-center ${buttonStyle}`}
              >
                <span>{option}</span>
                {hasAnswered && idx === question.correctAnswerIndex && <CheckCircle size={18} className="text-green-600" />}
                {hasAnswered && idx === selectedAnswer && idx !== question.correctAnswerIndex && <XCircle size={18} className="text-red-600" />}
              </button>
            );
          })}
        </div>

        {hasAnswered && (
          <div className="mt-6 animate-fade-in bg-slate-50 p-4 rounded-lg border border-slate-100">
            <p className="text-sm text-slate-600 mb-4">
              <span className="font-bold text-slate-900">Fact: </span> 
              {question.explanation}
            </p>
            <button
              onClick={fetchQuestion}
              className="w-full py-2 bg-slate-900 text-white rounded-md font-medium hover:bg-slate-800 transition-colors flex items-center justify-center"
            >
              <RefreshCw size={16} className="mr-2" />
              Next Question
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TriviaCard;