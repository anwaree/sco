function StatisticsPanel() {
    try {
        const [stats, setStats] = React.useState(null);
        const [isLoading, setIsLoading] = React.useState(true);

        React.useEffect(() => {
            loadStats();
        }, []);

        const loadStats = async () => {
            try {
                const result = await trickleListObjects('usage_stats', 1000, true);
                const data = result.items;

                const totalActions = data.length;
                const rewriteCount = data.filter(d => d.objectData.ActionType === 'rewrite').length;
                const articleCount = data.filter(d => d.objectData.ActionType === 'article').length;
                const humanizeCount = data.filter(d => d.objectData.ActionType === 'humanize').length;
                const titleCount = data.filter(d => d.objectData.ActionType === 'title').length;

                const uniqueUsers = new Set(data.map(d => d.objectData.UserId)).size;
                
                const totalInputChars = data.reduce((sum, d) => sum + (d.objectData.InputLength || 0), 0);
                const totalOutputChars = data.reduce((sum, d) => sum + (d.objectData.OutputLength || 0), 0);

                setStats({
                    totalActions,
                    rewriteCount,
                    articleCount,
                    humanizeCount,
                    titleCount,
                    uniqueUsers,
                    totalInputChars,
                    totalOutputChars
                });
            } catch (error) {
                console.error('Load stats error:', error);
            } finally {
                setIsLoading(false);
            }
        };

        if (isLoading) {
            return <div className="bg-white rounded-lg shadow-md p-6 text-center">جاري تحميل الإحصائيات...</div>;
        }

        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">إجمالي العمليات</p>
                                <p className="text-3xl font-bold text-blue-600">{stats.totalActions}</p>
                            </div>
                            <i className="fas fa-tasks text-4xl text-blue-200"></i>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">المستخدمين</p>
                                <p className="text-3xl font-bold text-green-600">{stats.uniqueUsers}</p>
                            </div>
                            <i className="fas fa-users text-4xl text-green-200"></i>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">أحرف المدخلات</p>
                                <p className="text-3xl font-bold text-purple-600">{stats.totalInputChars.toLocaleString()}</p>
                            </div>
                            <i className="fas fa-keyboard text-4xl text-purple-200"></i>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">أحرف المخرجات</p>
                                <p className="text-3xl font-bold text-orange-600">{stats.totalOutputChars.toLocaleString()}</p>
                            </div>
                            <i className="fas fa-file-alt text-4xl text-orange-200"></i>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-bold mb-4">توزيع العمليات</h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span>إعادة الصياغة</span>
                                <span className="font-bold">{stats.rewriteCount}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-blue-600 h-3 rounded-full" style={{width: `${(stats.rewriteCount / stats.totalActions) * 100}%`}}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span>كتابة المقالات</span>
                                <span className="font-bold">{stats.articleCount}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-green-600 h-3 rounded-full" style={{width: `${(stats.articleCount / stats.totalActions) * 100}%`}}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span>التحويل البشري</span>
                                <span className="font-bold">{stats.humanizeCount}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-purple-600 h-3 rounded-full" style={{width: `${(stats.humanizeCount / stats.totalActions) * 100}%`}}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span>توليد العناوين</span>
                                <span className="font-bold">{stats.titleCount}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-orange-600 h-3 rounded-full" style={{width: `${(stats.titleCount / stats.totalActions) * 100}%`}}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    } catch (error) {
        console.error('StatisticsPanel error:', error);
        return null;
    }
}