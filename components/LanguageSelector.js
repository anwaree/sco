function LanguageSelector({ languageStyle, setLanguageStyle }) {
    try {
        return (
            <div data-name="language-selector" className="mb-6 bg-white rounded-lg shadow-md p-4">
                <h3 data-name="selector-title" className="text-lg font-semibold mb-3 text-gray-700">
                    اختر أسلوب اللغة
                </h3>
                <div data-name="selector-options" className="flex gap-4 flex-wrap">
                    <label className="flex items-center cursor-pointer">
                        <input
                            type="radio"
                            name="language"
                            value="formal"
                            checked={languageStyle === 'formal'}
                            onChange={(e) => setLanguageStyle(e.target.value)}
                            className="ml-2"
                        />
                        <span className="text-gray-700">لغة فصحى</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                        <input
                            type="radio"
                            name="language"
                            value="colloquial"
                            checked={languageStyle === 'colloquial'}
                            onChange={(e) => setLanguageStyle(e.target.value)}
                            className="ml-2"
                        />
                        <span className="text-gray-700">لغة عامية</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                        <input
                            type="radio"
                            name="language"
                            value="mixed"
                            checked={languageStyle === 'mixed'}
                            onChange={(e) => setLanguageStyle(e.target.value)}
                            className="ml-2"
                        />
                        <span className="text-gray-700">مزيج (فصحى + عامية)</span>
                    </label>
                </div>
            </div>
        );
    } catch (error) {
        console.error('LanguageSelector component error:', error);
        reportError(error);
        return null;
    }
}