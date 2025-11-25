function AddAdminModal({ onClose, onSuccess }) {
    try {
        const [formData, setFormData] = React.useState({
            username: '',
            password: '',
            email: '',
            role: 'moderator'
        });
        const [isLoading, setIsLoading] = React.useState(false);

        const handleSubmit = async (e) => {
            e.preventDefault();
            setIsLoading(true);

            try {
                const existingAdmins = await trickleListObjects('admin', 100, true);
                const userExists = existingAdmins.items.find(
                    a => a.objectData.Username === formData.username
                );
                
                if (userExists) {
                    alert('اسم المستخدم موجود بالفعل');
                    setIsLoading(false);
                    return;
                }

                await trickleCreateObject('admin', {
                    Username: formData.username,
                    Password: formData.password,
                    Email: formData.email,
                    Role: formData.role,
                    IsActive: true
                });
                alert('تم إضافة المشرف بنجاح');
                onSuccess();
                onClose();
            } catch (error) {
                console.error('Add admin error:', error);
                alert('حدث خطأ أثناء إضافة المشرف');
            } finally {
                setIsLoading(false);
            }
        };

        return (
            <div className="modal-overlay fixed inset-0 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                    <h2 className="text-xl font-bold mb-4">إضافة مشرف جديد</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">اسم المستخدم</label>
                            <input
                                type="text"
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                className="w-full px-4 py-2 border rounded-lg"
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">البريد الإلكتروني</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full px-4 py-2 border rounded-lg"
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">كلمة المرور</label>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                className="w-full px-4 py-2 border rounded-lg"
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 mb-2">الدور</label>
                            <select
                                value={formData.role}
                                onChange={(e) => setFormData({...formData, role: e.target.value})}
                                className="w-full px-4 py-2 border rounded-lg"
                            >
                                <option value="moderator">مشرف</option>
                                <option value="admin">مدير</option>
                            </select>
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                            >
                                {isLoading ? 'جاري الإضافة...' : 'إضافة'}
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
        console.error('AddAdminModal error:', error);
        return null;
    }
}