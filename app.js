function App() {
    try {
        const [inputText, setInputText] = React.useState('');
        const [outputText, setOutputText] = React.useState('');
        const [isLoading, setIsLoading] = React.useState(false);
        const [aiScore, setAiScore] = React.useState(null);
        const [languageStyle, setLanguageStyle] = React.useState('mixed');
        const [keywords, setKeywords] = React.useState([]);
        const [showTitles, setShowTitles] = React.useState(false);

        const handleRewrite = async () => {
            try {
                setIsLoading(true);
                const rewrittenText = await rewriteText(inputText, languageStyle);
                setOutputText(rewrittenText);
                const extractedKeywords = await extractKeywords(rewrittenText);
                setKeywords(extractedKeywords);
                const aiDetection = await detectAIContent(rewrittenText);
                setAiScore(aiDetection);
                await trackUsage('rewrite', inputText.length, rewrittenText.length);
            } catch (error) {
                console.error('Rewriting error:', error);
                alert('عذراً، حدث خطأ أثناء إعادة صياغة النص. يرجى المحاولة مرة أخرى.');
            } finally {
                setIsLoading(false);
            }
        };

        const handleGenerateArticle = async () => {
            try {
                setIsLoading(true);
                const article = await generateArticle(inputText, languageStyle);
                setOutputText(article);
                const extractedKeywords = await extractKeywords(article);
                setKeywords(extractedKeywords);
                const aiDetection = await detectAIContent(article);
                setAiScore(aiDetection);
                await trackUsage('article', inputText.length, article.length);
            } catch (error) {
                console.error('Article generation error:', error);
                alert('عذراً، حدث خطأ أثناء كتابة المقال. يرجى المحاولة مرة أخرى.');
            } finally {
                setIsLoading(false);
            }
        };

        const handleHumanizeArticle = async () => {
            try {
                setIsLoading(true);
                const humanizedText = await humanizeArticle(inputText, languageStyle);
                setOutputText(humanizedText);
                const extractedKeywords = await extractKeywords(humanizedText);
                setKeywords(extractedKeywords);
                const aiDetection = await detectAIContent(humanizedText);
                setAiScore(aiDetection);
                await trackUsage('humanize', inputText.length, humanizedText.length);
            } catch (error) {
                console.error('Humanization error:', error);
                alert('عذراً، حدث خطأ أثناء تحويل المقال. يرجى المحاولة مرة أخرى.');
            } finally {
                setIsLoading(false);
            }
        };

        return (
            <div data-name="app-container" className="min-h-screen">
                <AdDisplay position="header" />
                <Header />
                <main data-name="main-content" className="container mx-auto px-4 py-8">
                    <LanguageSelector 
                        languageStyle={languageStyle}
                        setLanguageStyle={setLanguageStyle}
                    />
                    <TextInput
                        text={inputText}
                        setText={setInputText}
                        onRewrite={handleRewrite}
                        onGenerateArticle={handleGenerateArticle}
                        onHumanizeArticle={handleHumanizeArticle}
                        onGenerateTitles={() => setShowTitles(true)}
                        isLoading={isLoading}
                    />
                    <AdDisplay position="between_content" />
                    <TextOutput 
                        rewrittenText={outputText} 
                        isLoading={isLoading}
                        aiScore={aiScore}
                        keywords={keywords}
                    />
                    <AdDisplay position="footer" />
                    {showTitles && (
                        <TitleGenerator 
                            topic={inputText}
                            onClose={() => setShowTitles(false)}
                        />
                    )}
                </main>
            </div>
        );
    } catch (error) {
        console.error('App component error:', error);
        reportError(error);
        return null;
    }
}

ReactDOM.render(<App />, document.getElementById('root'));
