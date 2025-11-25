function TextOutput({ rewrittenText, isLoading, aiScore, keywords }) {
    try {
        const copyToClipboard = (text, format = 'text') => {
            try {
                let contentToCopy = text;
                if (format === 'html') {
                    contentToCopy = `<div dir="rtl">${text.split('\n').map(line => `<p>${line}</p>`).join('\n')}</div>`;
                }
                navigator.clipboard.writeText(contentToCopy);
                alert('تم النسخ بنجاح!');
            } catch (error) {
                console.error('Copy error:', error);
                alert('حدث خطأ أثناء النسخ');
            }
        };

        return (
            <div data-name="text-output-container" className="bg-white rounded-lg shadow-md p-6">
                <div data-name="output-header" className="flex justify-between items-center mb-4">
                    <h2 data-name="output-title" className="section-title section-title-rewrite">
                        النص المعالج
                    </h2>
                    {rewrittenText && !isLoading && (
                        <div data-name="copy-buttons" className="space-x-2 space-x-reverse">
                            <button
                                data-name="copy-text-button"
                                className="text-gray-600 hover:text-blue-600 px-3 py-1 rounded-md border border-gray-300 text-sm"
                                onClick={() => copyToClipboard(rewrittenText)}
                            >
                                <i className="fas fa-copy ml-1"></i>
                                نسخ النص
                            </button>
                            <button
                                data-name="copy-html-button"
                                className="text-gray-600 hover:text-blue-600 px-3 py-1 rounded-md border border-gray-300 text-sm"
                                onClick={() => copyToClipboard(rewrittenText, 'html')}
                            >
                                <i className="fas fa-code ml-1"></i>
                                نسخ HTML
                            </button>
                        </div>
                    )}
                </div>
                {isLoading ? (
                    <div data-name="loading-container" className="flex justify-center items-center h-32">
                        <div data-name="loading-animation" className="flex space-x-2">
                            <div className="w-3 h-3 bg-blue-500 rounded-full loading-dots"></div>
                            <div className="w-3 h-3 bg-blue-500 rounded-full loading-dots" style={{animationDelay: '0.2s'}}></div>
                            <div className="w-3 h-3 bg-blue-500 rounded-full loading-dots" style={{animationDelay: '0.4s'}}></div>
                        </div>
                    </div>
                ) : (
                    <div 
                        data-name="output-text" 
                        className="bg-gray-50 rounded-lg p-4 min-h-[100px] whitespace-pre-wrap"
                        dangerouslySetInnerHTML={{
                            __html: rewrittenText ? rewrittenText.split('\n').map(line => `<p>${line}</p>`).join('\n') : 'النص المعالج سيظهر هنا...'
                        }}
                    />
                )}
                {keywords && keywords.length > 0 && !isLoading && rewrittenText && (
                    <div data-name="keywords-container" className="mt-4 p-4 bg-blue-50 rounded-lg">
                        <h3 data-name="keywords-title" className="text-lg font-semibold mb-2 text-blue-900">
                            <i className="fas fa-tags ml-2"></i>
                            الكلمات المفتاحية
                        </h3>
                        <div data-name="keywords-list" className="flex flex-wrap gap-2">
                            {keywords.map((keyword, index) => (
                                <span key={index} className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                                    {keyword}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {aiScore && !isLoading && rewrittenText && (
                    <AIScoreDisplay score={aiScore.score} explanation={aiScore.explanation} />
                )}
            </div>
        );
    } catch (error) {
        console.error('TextOutput component error:', error);
        reportError(error);
        return null;
    }
}
