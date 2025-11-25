function ResetPasswordModal({ admin, onClose, onSuccess }) {
    try {
        const [newPassword, setNewPassword] = React.useState('');
        const [confirmPassword, setConfirmPassword] = React.useState('');
        const [isLoading, setIsLoading] = React.useState(false);

        const handleSubmit = async (e) => {
            e.preventDefault();
            
            if (newPassword !== confirmPassword) {
                alert('كلمات المرور غير متطابقة');
                return;
            }

            setIsLoading(true);

            try {
                await trickleUpdateObject('admin', admin.objectId, {
                    Password: newPassword
                });
                alert('تم تغيير كلمة المرور بنجاح');
                onSuccess();
                onClose();
            } catch (error) {
                alert('حدث خطأ أثناء تغيير كلمة المرور');
            } finally {
                setIsLoading(false);
            }
        };

        return (
            <div className="modal-overlay fixed inset-0 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                    <h2 className="text-xl font-bold mb-4">
                        إعادة تعيين كلمة المرور
                    </h2>
                    <p className="text-gray-600 mb-4">
                        تغيير كلمة المرور لـ: <strong>{admin.objectData.Username}</strong>
                    </p>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">كلمة المرور الجديدة</label>
                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full px-4 py-2 border rounded-lg"
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 mb-2">تأكيد كلمة المرور</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-4 py-2 border rounded-lg"
                                required
                            />
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                            >
                                {isLoading ? 'جاري التحديث...' : 'تحديث'}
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
        console.error('ResetPasswordModal error:', error);
        return null;
    }
}