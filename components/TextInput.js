function TextInput({ text, setText, onRewrite, onGenerateArticle, onHumanizeArticle, onGenerateTitles, isLoading }) {
    try {
        return (
            <div data-name="text-input-container" className="mb-6">
                <div data-name="input-header" className="mb-4">
                    <h2 data-name="input-title" className="section-title section-title-rewrite mb-2">
                        إعادة صياغة النص
                    </h2>
                    <h2 data-name="input-title-article" className="section-title section-title-article mb-2">
                        كتابة مقال جديد
                    </h2>
                    <h2 data-name="input-title-humanize" className="section-title section-title-humanize">
                        تحويل مقال ذكي إلى بشري
                    </h2>
                </div>
                <textarea
                    data-name="text-input"
                    className="w-full h-48 p-4 rounded-lg textarea-gradient border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 resize-none"
                    placeholder="أدخل النص الذي تريد إعادة صياغته أو موضوع المقال أو المقال المكتوب بالذكاء الاصطناعي..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    dir="rtl"
                ></textarea>
                <div data-name="buttons-container" className="mt-4 text-center space-x-2 space-x-reverse flex flex-wrap justify-center gap-2">
                    <button
                        data-name="rewrite-button"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300"
                        onClick={onRewrite}
                        disabled={!text.trim() || isLoading}
                    >
                        {isLoading ? 'جاري المعالجة...' : 'إعادة الصياغة'}
                    </button>
                    <button
                        data-name="article-button"
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:bg-green-300"
                        onClick={onGenerateArticle}
                        disabled={!text.trim() || isLoading}
                    >
                        {isLoading ? 'جاري الكتابة...' : 'كتابة مقال'}
                    </button>
                    <button
                        data-name="humanize-button"
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:bg-purple-300"
                        onClick={onHumanizeArticle}
                        disabled={!text.trim() || isLoading}
                    >
                        {isLoading ? 'جاري التحويل...' : 'تحويل لبشري (إخفاء AI)'}
                    </button>
                    <button
                        data-name="titles-button"
                        className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors disabled:bg-orange-300"
                        onClick={onGenerateTitles}
                        disabled={!text.trim() || isLoading}
                    >
                        <i className="fas fa-lightbulb ml-2"></i>
                        {isLoading ? 'جاري التوليد...' : 'توليد 10 عناوين'}
                    </button>
                </div>
            </div>
        );
    } catch (error) {
        console.error('TextInput component error:', error);
        reportError(error);
        return null;
    }
}
