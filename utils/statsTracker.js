async function trackUsage(actionType, inputLength, outputLength) {
    try {
        let userId = localStorage.getItem('userId');
        if (!userId) {
            userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('userId', userId);
        }

        await trickleCreateObject('usage_stats', {
            UserId: userId,
            ActionType: actionType,
            InputLength: inputLength,
            OutputLength: outputLength,
            Timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Track usage error:', error);
    }
}