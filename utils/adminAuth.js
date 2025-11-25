async function adminLogin(username, password) {
    try {
        const result = await trickleListObjects('admin', 100, true);
        
        const admin = result.items.find(a => {
            const usernameMatch = a.objectData.Username === username;
            const passwordMatch = a.objectData.Password === password;
            return usernameMatch && passwordMatch;
        });

        if (!admin) {
            console.log('Admin not found or password incorrect');
            return {
                success: false,
                message: 'اسم المستخدم أو كلمة المرور غير صحيحة'
            };
        }

        if (!admin.objectData.IsActive) {
            return {
                success: false,
                message: 'هذا الحساب معطل. يرجى التواصل مع المدير'
            };
        }

        return {
            success: true,
            admin: admin
        };
    } catch (error) {
        console.error('Login error:', error);
        return {
            success: false,
            message: 'حدث خطأ أثناء تسجيل الدخول'
        };
    }
}
