function AdminDashboard({ currentAdmin, onLogout }) {
    try {
        const [activeTab, setActiveTab] = React.useState('admins');
        const [showAddModal, setShowAddModal] = React.useState(false);
        const [showResetModal, setShowResetModal] = React.useState(false);
        const [selectedAdmin, setSelectedAdmin] = React.useState(null);
        const [refreshKey, setRefreshKey] = React.useState(0);

        const handleResetPassword = (admin) => {
            setSelectedAdmin(admin);
            setShowResetModal(true);
        };

        const handleRefresh = () => {
            setRefreshKey(prev => prev + 1);
        };

        return (
            <div>
                <header className="admin-header text-white p-6 shadow-lg">
                    <div className="container mx-auto flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold">لوحة تحكم المشرفين</h1>
                            <p className="text-blue-200 mt-1">مرحباً، {currentAdmin.objectData.Username}</p>
                        </div>
                        <button
                            onClick={onLogout}
                            className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700"
                        >
                            <i className="fas fa-sign-out-alt ml-2"></i>
                            تسجيل الخروج
                        </button>
                    </div>
                </header>
                <main className="container mx-auto p-6">
                    <div className="bg-white rounded-lg shadow-md mb-6">
                        <div className="flex border-b">
                            <button
                                onClick={() => setActiveTab('admins')}
                                className={`flex-1 px-6 py-3 font-semibold ${activeTab === 'admins' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                            >
                                <i className="fas fa-users ml-2"></i>
                                إدارة المشرفين
                            </button>
                            <button
                                onClick={() => setActiveTab('stats')}
                                className={`flex-1 px-6 py-3 font-semibold ${activeTab === 'stats' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                            >
                                <i className="fas fa-chart-bar ml-2"></i>
                                الإحصائيات
                            </button>
                            <button
                                onClick={() => setActiveTab('ads')}
                                className={`flex-1 px-6 py-3 font-semibold ${activeTab === 'ads' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                            >
                                <i className="fas fa-ad ml-2"></i>
                                إدارة الإعلانات
                            </button>
                        </div>
                    </div>

                    {activeTab === 'admins' && (
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">إدارة المشرفين</h2>
                                {currentAdmin.objectData.Role === 'admin' && (
                                    <button
                                        onClick={() => setShowAddModal(true)}
                                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                                    >
                                        <i className="fas fa-plus ml-2"></i>
                                        إضافة مشرف
                                    </button>
                                )}
                            </div>
                            <AdminList 
                                key={refreshKey}
                                currentAdmin={currentAdmin}
                                onResetPassword={handleResetPassword}
                                onRefresh={handleRefresh}
                            />
                        </div>
                    )}

                    {activeTab === 'stats' && <StatisticsPanel />}
                    
                    {activeTab === 'ads' && <AdManagement />}
                </main>
                {showAddModal && (
                    <AddAdminModal 
                        onClose={() => setShowAddModal(false)}
                        onSuccess={handleRefresh}
                    />
                )}
                {showResetModal && (
                    <ResetPasswordModal
                        admin={selectedAdmin}
                        onClose={() => {
                            setShowResetModal(false);
                            setSelectedAdmin(null);
                        }}
                        onSuccess={handleRefresh}
                    />
                )}
            </div>
        );
    } catch (error) {
        console.error('AdminDashboard error:', error);
        return null;
    }
}
