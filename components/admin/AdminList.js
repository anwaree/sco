function AdminList({ currentAdmin, onResetPassword, onRefresh }) {
    try {
        const [admins, setAdmins] = React.useState([]);
        const [isLoading, setIsLoading] = React.useState(true);

        React.useEffect(() => {
            loadAdmins();
        }, []);

        const loadAdmins = async () => {
            try {
                const result = await trickleListObjects('admin', 100, true);
                setAdmins(result.items);
            } catch (error) {
                console.error('Load admins error:', error);
            } finally {
                setIsLoading(false);
            }
        };

        const handleToggleStatus = async (admin) => {
            try {
                await trickleUpdateObject('admin', admin.objectId, {
                    IsActive: !admin.objectData.IsActive
                });
                onRefresh();
            } catch (error) {
                alert('حدث خطأ أثناء تحديث الحالة');
            }
        };

        if (isLoading) {
            return <div className="text-center py-8">جاري التحميل...</div>;
        }

        return (
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 text-right">اسم المستخدم</th>
                            <th className="px-4 py-3 text-right">البريد الإلكتروني</th>
                            <th className="px-4 py-3 text-right">الدور</th>
                            <th className="px-4 py-3 text-right">الحالة</th>
                            <th className="px-4 py-3 text-right">الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {admins.map((admin) => (
                            <tr key={admin.objectId} className="border-t">
                                <td className="px-4 py-3">{admin.objectData.Username}</td>
                                <td className="px-4 py-3">{admin.objectData.Email}</td>
                                <td className="px-4 py-3">
                                    <span className={`px-2 py-1 rounded text-sm ${
                                        admin.objectData.Role === 'admin' 
                                            ? 'bg-blue-100 text-blue-800' 
                                            : 'bg-gray-100 text-gray-800'
                                    }`}>
                                        {admin.objectData.Role === 'admin' ? 'مدير' : 'مشرف'}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`px-2 py-1 rounded text-sm ${
                                        admin.objectData.IsActive 
                                            ? 'bg-green-100 text-green-800' 
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {admin.objectData.IsActive ? 'نشط' : 'معطل'}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => onResetPassword(admin)}
                                            className="text-blue-600 hover:text-blue-800"
                                        >
                                            <i className="fas fa-key"></i>
                                        </button>
                                        {currentAdmin.objectData.Role === 'admin' && (
                                            <button
                                                onClick={() => handleToggleStatus(admin)}
                                                className={admin.objectData.IsActive 
                                                    ? 'text-red-600 hover:text-red-800' 
                                                    : 'text-green-600 hover:text-green-800'}
                                            >
                                                <i className={admin.objectData.IsActive 
                                                    ? 'fas fa-ban' 
                                                    : 'fas fa-check-circle'}></i>
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    } catch (error) {
        console.error('AdminList error:', error);
        return null;
    }
}