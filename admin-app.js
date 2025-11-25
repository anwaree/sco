function AdminApp() {
    try {
        const [isLoggedIn, setIsLoggedIn] = React.useState(false);
        const [currentAdmin, setCurrentAdmin] = React.useState(null);

        React.useEffect(() => {
            const adminData = sessionStorage.getItem('adminData');
            if (adminData) {
                setCurrentAdmin(JSON.parse(adminData));
                setIsLoggedIn(true);
            }
        }, []);

        const handleLogin = (adminData) => {
            setCurrentAdmin(adminData);
            setIsLoggedIn(true);
            sessionStorage.setItem('adminData', JSON.stringify(adminData));
        };

        const handleLogout = () => {
            setCurrentAdmin(null);
            setIsLoggedIn(false);
            sessionStorage.removeItem('adminData');
        };

        return (
            <div className="min-h-screen bg-gray-100">
                {!isLoggedIn ? (
                    <LoginForm onLogin={handleLogin} />
                ) : (
                    <AdminDashboard 
                        currentAdmin={currentAdmin} 
                        onLogout={handleLogout}
                    />
                )}
            </div>
        );
    } catch (error) {
        console.error('AdminApp error:', error);
        return null;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminApp />);