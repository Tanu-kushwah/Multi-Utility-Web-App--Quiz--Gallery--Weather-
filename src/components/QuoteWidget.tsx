import React, { useState, useEffect } from 'react';
import { Quote, RefreshCw, Heart, Share2 } from 'lucide-react';

interface QuoteData {
  text: string;
  author: string;
  category: string;
}

const QuoteWidget: React.FC = () => {
  const [quote, setQuote] = useState<QuoteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mock quotes data for demonstration
  const quotes: QuoteData[] = [
    {
      text: "The best way to predict the future is to create it.",
      author: "Peter Drucker",
      category: "Innovation"
    },
    {
      text: "Code is like humor. When you have to explain it, it's bad.",
      author: "Cory House",
      category: "Programming"
    },
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
      category: "Motivation"
    },
    {
      text: "First, solve the problem. Then, write the code.",
      author: "John Johnson",
      category: "Programming"
    },
    {
      text: "Experience is the name everyone gives to their mistakes.",
      author: "Oscar Wilde",
      category: "Wisdom"
    },
    {
      text: "The best error message is the one that never shows up.",
      author: "Thomas Fuchs",
      category: "Design"
    },
    {
      text: "Simplicity is the ultimate sophistication.",
      author: "Leonardo da Vinci",
      category: "Design"
    },
    {
      text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
      author: "Martin Fowler",
      category: "Programming"
    }
  ];

  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    setLiked(false);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Randomly select a quote
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(randomQuote);
    } catch (err) {
      setError('Failed to fetch quote');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleShare = async () => {
    if (!quote) return;
    
    const shareText = `"${quote.text}" - ${quote.author}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Inspirational Quote',
          text: shareText,
        });
      } catch (err) {
        // Fallback to copying to clipboard
        copyToClipboard(shareText);
      }
    } else {
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      // You could show a toast notification here
      alert('Quote copied to clipboard!');
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Programming':
        return 'bg-blue-100 text-blue-800';
      case 'Design':
        return 'bg-purple-100 text-purple-800';
      case 'Innovation':
        return 'bg-green-100 text-green-800';
      case 'Motivation':
        return 'bg-yellow-100 text-yellow-800';
      case 'Wisdom':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-teal-100 text-teal-800';
    }
  };

  return (
    <div id="quotes" className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Daily Quotes</h3>
        <button
          onClick={fetchQuote}
          disabled={loading}
          className={`p-2 rounded-full transition-all duration-200 ${
            loading 
              ? 'bg-gray-100 cursor-not-allowed' 
              : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg'
          }`}
        >
          <RefreshCw className={`h-5 w-5 ${loading ? 'text-gray-400 animate-spin' : 'text-white'}`} />
        </button>
      </div>

      {loading && (
        <div className="text-center py-8">
          <div className="animate-pulse">
            <Quote className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          </div>
          <p className="text-gray-600">Loading inspiration...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-8">
          <div className="text-red-500 mb-4">
            <Quote className="h-12 w-12 mx-auto" />
          </div>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchQuote}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
          >
            Try Again
          </button>
        </div>
      )}

      {quote && !loading && (
        <div className="space-y-6">
          {/* Quote Content */}
          <div className="relative">
            <Quote className="h-8 w-8 text-gray-300 absolute -top-2 -left-2" />
            <blockquote className="text-lg sm:text-xl text-gray-700 leading-relaxed pl-6 italic">
              "{quote.text}"
            </blockquote>
          </div>

          {/* Author and Category */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
            <div>
              <p className="font-semibold text-gray-900">— {quote.author}</p>
            </div>
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(quote.category)}`}>
                {quote.category}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                liked 
                  ? 'bg-red-50 text-red-600' 
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">
                {liked ? 'Liked' : 'Like'}
              </span>
            </button>

            <button
              onClick={handleShare}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100 transition-all duration-200"
            >
              <Share2 className="h-5 w-5" />
              <span className="text-sm font-medium">Share</span>
            </button>
          </div>

          {/* API Info */}
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600">
              This widget demonstrates dynamic content loading. In production, this would fetch quotes from a quotes API service.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuoteWidget;