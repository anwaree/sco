function AdManagement() {
    try {
        const [ads, setAds] = React.useState([]);
        const [isLoading, setIsLoading] = React.useState(true);
        const [showModal, setShowModal] = React.useState(false);
        const [selectedAd, setSelectedAd] = React.useState(null);

        React.useEffect(() => {
            loadAds();
        }, []);

        const loadAds = async () => {
            try {
                const result = await trickleListObjects('ad_settings', 100, true);
                setAds(result.items);
            } catch (error) {
                console.error('Load ads error:', error);
            } finally {
                setIsLoading(false);
            }
        };

        const handleToggleStatus = async (ad) => {
            try {
                await trickleUpdateObject('ad_settings', ad.objectId, {
                    IsActive: !ad.objectData.IsActive
                });
                loadAds();
            } catch (error) {
                alert('حدث خطأ أثناء تحديث الحالة');
            }
        };

        const handleEdit = (ad) => {
            setSelectedAd(ad);
            setShowModal(true);
        };

        const handleDelete = async (ad) => {
            if (confirm('هل أنت متأكد من حذف هذا الإعلان؟')) {
                try {
                    await trickleDeleteObject('ad_settings', ad.objectId);
                    loadAds();
                } catch (error) {
                    alert('حدث خطأ أثناء الحذف');
                }
            }
        };

        if (isLoading) {
            return <div className="bg-white rounded-lg shadow-md p-6 text-center">جاري التحميل...</div>;
        }

        return (
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">إدارة الإعلانات</h2>
                    <button
                        onClick={() => {
                            setSelectedAd(null);
                            setShowModal(true);
                        }}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                    >
                        <i className="fas fa-plus ml-2"></i>
                        إضافة إعلان
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-right">الموضع</th>
                                <th className="px-4 py-3 text-right">الحالة</th>
                                <th className="px-4 py-3 text-right">الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {ads.map((ad) => (
                                <tr key={ad.objectId} className="border-t">
                                    <td className="px-4 py-3">
                                        {ad.objectData.Position === 'header' && 'رأس الصفحة'}
                                        {ad.objectData.Position === 'sidebar' && 'الشريط الجانبي'}
                                        {ad.objectData.Position === 'footer' && 'تذييل الصفحة'}
                                        {ad.objectData.Position === 'between_content' && 'بين المحتوى'}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded text-sm ${
                                            ad.objectData.IsActive 
                                                ? 'bg-green-100 text-green-800' 
                                                : 'bg-red-100 text-red-800'
                                        }`}>
                                            {ad.objectData.IsActive ? 'نشط' : 'معطل'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(ad)}
                                                className="text-blue-600 hover:text-blue-800"
                                            >
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button
                                                onClick={() => handleToggleStatus(ad)}
                                                className={ad.objectData.IsActive 
                                                    ? 'text-red-600 hover:text-red-800' 
                                                    : 'text-green-600 hover:text-green-800'}
                                            >
                                                <i className={ad.objectData.IsActive 
                                                    ? 'fas fa-ban' 
                                                    : 'fas fa-check-circle'}></i>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(ad)}
                                                className="text-red-600 hover:text-red-800"
                                            >
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {showModal && (
                    <AdModal
                        ad={selectedAd}
                        onClose={() => {
                            setShowModal(false);
                            setSelectedAd(null);
                        }}
                        onSuccess={() => {
                            loadAds();
                            setShowModal(false);
                            setSelectedAd(null);
                        }}
                    />
                )}
            </div>
        );
    } catch (error) {
        console.error('AdManagement error:', error);
        return null;
    }
}