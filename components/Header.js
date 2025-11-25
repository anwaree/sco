function Header() {
    try {
        return (
            <>
                <a 
                    href="admin.html" 
                    className="admin-link bg-white text-blue-600 px-4 py-2 rounded-lg shadow-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
                >
                    <i className="fas fa-shield-alt"></i>
                    <span>لوحة التحكم</span>
                </a>
                <header data-name="header" className="header-gradient py-8 mb-8 text-white">
                    <div data-name="header-container" className="container mx-auto px-4">
                        <h1 data-name="header-title" className="text-3xl font-bold text-center">
                            أداة إعادة صياغة النصوص بالذكاء الاصطناعي
                        </h1>
                        <p data-name="header-subtitle" className="text-xl text-center mt-2 text-blue-100">
                            حول نصك إلى محتوى طبيعي يشبه كتابة الإنسان
                        </p>
                    </div>
                </header>
            </>
        );
    } catch (error) {
        console.error('Header component error:', error);
        reportError(error);
        return null;
    }
}
