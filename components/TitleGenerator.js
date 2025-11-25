function TitleGenerator({ topic, onClose }) {
    try {
        const [titles, setTitles] = React.useState([]);
        const [isLoading, setIsLoading] = React.useState(true);

        React.useEffect(() => {
            const loadTitles = async () => {
                try {
                    const generatedTitles = await generateTitles(topic);
                    setTitles(generatedTitles);
                } catch (error) {
                    console.error('Title generation error:', error);
                    alert('حدث خطأ أثناء توليد العناوين');
                } finally {
                    setIsLoading(false);
                }
            };
            loadTitles();
        }, [topic]);

        const copyTitle = (title) => {
            navigator.clipboard.writeText(title);
            alert('تم نسخ العنوان!');
        };

        return (
            <div data-name="title-modal" className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-gray-800">
                                <i className="fas fa-lightbulb text-orange-600 ml-2"></i>
                                عناوين مقترحة
                            </h2>
                            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                                <i className="fas fa-times text-xl"></i>
                            </button>
                        </div>
                        {isLoading ? (
                            <div className="flex justify-center py-8">
                                <div className="flex space-x-2">
                                    <div className="w-3 h-3 bg-orange-500 rounded-full loading-dots"></div>
                                    <div className="w-3 h-3 bg-orange-500 rounded-full loading-dots" style={{animationDelay: '0.2s'}}></div>
                                    <div className="w-3 h-3 bg-orange-500 rounded-full loading-dots" style={{animationDelay: '0.4s'}}></div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {titles.map((title, index) => (
                                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                        <span className="font-bold text-orange-600 mt-1">{index + 1}.</span>
                                        <p className="flex-1 text-gray-800">{title}</p>
                                        <button 
                                            onClick={() => copyTitle(title)}
                                            className="text-blue-600 hover:text-blue-800"
                                        >
                                            <i className="fas fa-copy"></i>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    } catch (error) {
        console.error('TitleGenerator component error:', error);
        reportError(error);
        return null;
    }
}
