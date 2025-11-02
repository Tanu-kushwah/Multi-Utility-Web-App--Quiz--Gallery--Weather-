import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "Which CSS property is used to create responsive layouts?",
      options: ["display: flex", "media queries", "grid-template", "all of the above"],
      correctAnswer: 3,
      explanation: "All three properties are essential for responsive design: flexbox for flexible layouts, media queries for breakpoints, and CSS Grid for complex layouts."
    },
    {
      id: 2,
      question: "What does the 'async/await' syntax do in JavaScript?",
      options: ["Makes code run faster", "Handles asynchronous operations", "Creates animations", "Validates forms"],
      correctAnswer: 1,
      explanation: "Async/await is syntactic sugar for promises, making asynchronous code more readable and easier to handle."
    },
    {
      id: 3,
      question: "Which viewport meta tag is correct for responsive design?",
      options: [
        '<meta name="viewport" content="width=device-width">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        '<meta name="viewport" content="initial-scale=1">',
        '<meta name="viewport" content="responsive=true">'
      ],
      correctAnswer: 1,
      explanation: "The correct viewport meta tag includes both width=device-width and initial-scale=1 for proper responsive behavior."
    },
    {
      id: 4,
      question: "What is the purpose of the fetch() API?",
      options: ["To style elements", "To make HTTP requests", "To create animations", "To validate data"],
      correctAnswer: 1,
      explanation: "The fetch() API is used to make HTTP requests to servers, enabling dynamic data loading and API integration."
    },
    {
      id: 5,
      question: "Which CSS unit is best for responsive typography?",
      options: ["px", "rem", "em", "pt"],
      correctAnswer: 1,
      explanation: "rem units are ideal for responsive typography as they scale relative to the root font size, maintaining consistency across the design."
    }
  ];

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setShowResult(true);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setQuizCompleted(true);
      }
    }, 2000);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
    setQuizCompleted(false);
  };

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (quizCompleted) {
    return (
      <section id="quiz" className="py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Quiz Completed!</h2>
            <p className="text-xl mb-6">
              Your Score: <span className={`font-bold ${getScoreColor()}`}>{score}</span> out of {questions.length}
            </p>
            <div className="mb-8">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-teal-500 to-blue-500 h-3 rounded-full transition-all duration-1000"
                  style={{ width: `${(score / questions.length) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {((score / questions.length) * 100).toFixed(0)}% Correct
              </p>
            </div>
            <button
              onClick={resetQuiz}
              className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all duration-200 flex items-center space-x-2 mx-auto"
            >
              <RotateCcw className="h-5 w-5" />
              <span>Take Quiz Again</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Interactive Knowledge Quiz
          </h2>
          <p className="text-gray-600 mb-8">
            Test your understanding of responsive design and JavaScript concepts
          </p>
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-full px-6 py-2 shadow-md">
              <span className="text-sm font-medium text-gray-600">
                Question {currentQuestion + 1} of {questions.length}
              </span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
            <div 
              className="bg-gradient-to-r from-teal-500 to-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-xl font-semibold mb-6">
            {questions[currentQuestion].question}
          </h3>

          <div className="space-y-4 mb-8">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedAnswer === index
                    ? showResult
                      ? index === questions[currentQuestion].correctAnswer
                        ? 'border-green-500 bg-green-50 text-green-800'
                        : 'border-red-500 bg-red-50 text-red-800'
                      : 'border-teal-500 bg-teal-50'
                    : showResult && index === questions[currentQuestion].correctAnswer
                    ? 'border-green-500 bg-green-50 text-green-800'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showResult && (
                    <div>
                      {index === questions[currentQuestion].correctAnswer ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : selectedAnswer === index ? (
                        <XCircle className="h-5 w-5 text-red-500" />
                      ) : null}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          {showResult && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-blue-800">
                <strong>Explanation:</strong> {questions[currentQuestion].explanation}
              </p>
            </div>
          )}

          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Score: {score}/{currentQuestion + (showResult ? 1 : 0)}
            </div>
            <button
              onClick={handleNextQuestion}
              disabled={selectedAnswer === null}
              className={`px-6 py-2 rounded-full transition-all duration-200 ${
                selectedAnswer !== null
                  ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white hover:shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quiz;