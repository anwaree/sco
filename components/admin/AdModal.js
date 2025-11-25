function AdModal({ ad, onClose, onSuccess }) {
    try {
        const [formData, setFormData] = React.useState({
            position: ad?.objectData.Position || 'header',
            adCode: ad?.objectData.AdCode || '',
            isActive: ad?.objectData.IsActive ?? true
        });
        const [isLoading, setIsLoading] = React.useState(false);

        const handleSubmit = async (e) => {
            e.preventDefault();
            setIsLoading(true);

            try {
                if (ad) {
                    await trickleUpdateObject('ad_settings', ad.objectId, {
                        Position: formData.position,
                        AdCode: formData.adCode,
                        IsActive: formData.isActive
                    });
                } else {
                    await trickleCreateObject('ad_settings', {
                        Position: formData.position,
                        AdCode: formData.adCode,
                        IsActive: formData.isActive
                    });
                }
                alert(ad ? 'تم تحديث الإعلان بنجاح' : 'تم إضافة الإعلان بنجاح');
                onSuccess();
            } catch (error) {
                alert('حدث خطأ أثناء حفظ الإعلان');
            } finally {
                setIsLoading(false);
            }
        };

        return (
            <div className="modal-overlay fixed inset-0 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
                    <h2 className="text-xl font-bold mb-4">
                        {ad ? 'تعديل الإعلان' : 'إضافة إعلان جديد'}
                    </h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">موضع الإعلان</label>
                            <select
                                value={formData.position}
                                onChange={(e) => setFormData({...formData, position: e.target.value})}
                                className="w-full px-4 py-2 border rounded-lg"
                            >
                                <option value="header">رأس الصفحة</option>
                                <option value="sidebar">الشريط الجانبي</option>
                                <option value="footer">تذييل الصفحة</option>
                                <option value="between_content">بين المحتوى</option>
                            </select>
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">كود الإعلان</label>
                            <textarea
                                value={formData.adCode}
                                onChange={(e) => setFormData({...formData, adCode: e.target.value})}
                                className="w-full px-4 py-2 border rounded-lg h-40 font-mono text-sm"
                                placeholder="مثال لكود Adsterra:
<script type='text/javascript'>
atOptions = {
  'key' : 'your-key-here',
  'format' : 'iframe',
  'height' : 250,
  'width' : 300,
  'params' : {}
};
</script>
<script type='text/javascript' src='//www.highperformanceformat.com/your-key/invoke.js'></script>"
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.isActive}
                                    onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                                    className="ml-2"
                                />
                                <span className="text-gray-700">تفعيل الإعلان</span>
                            </label>
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                            >
                                {isLoading ? 'جاري الحفظ...' : 'حفظ'}
                            </button>
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600"
                            >
                                إلغاء
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    } catch (error) {
        console.error('AdModal error:', error);
        return null;
    }
}