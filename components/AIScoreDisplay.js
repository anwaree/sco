function AIScoreDisplay({ score, explanation }) {
    try {
        const getScoreColor = (score) => {
            if (score < 30) return 'bg-green-500';
            if (score < 70) return 'bg-yellow-500';
            return 'bg-red-500';
        };

        return (
            <div data-name="ai-score-container" className="mt-4 p-4 bg-white rounded-lg shadow-sm">
                <h3 data-name="ai-score-title" className="text-lg font-semibold mb-2">
                    تحليل النص
                </h3>
                <div data-name="ai-score-bar" className="ai-score-bar mb-2">
                    <div
                        data-name="ai-score-fill"
                        className={`ai-score-fill ${getScoreColor(score)}`}
                        style={{ width: `${score}%` }}
                    ></div>
                </div>
                <div data-name="ai-score-details" className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>محتوى بشري</span>
                    <span>محتوى ذكاء اصطناعي</span>
                </div>
                <div data-name="ai-score-percentage" className="text-center font-semibold mb-2">
                    {score}% احتمالية كون النص من الذكاء الاصطناعي
                </div>
                <p data-name="ai-score-explanation" className="text-sm text-gray-600">
                    {explanation}
                </p>
            </div>
        );
    } catch (error) {
        console.error('AIScoreDisplay component error:', error);
        reportError(error);
        return null;
    }
}
