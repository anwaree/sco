async function extractKeywords(text) {
    try {
        const systemPrompt = `أنت خبير في استخراج الكلمات المفتاحية من النصوص العربية. مهمتك استخراج أهم 5-10 كلمات مفتاحية من النص المقدم.

قم بإرجاع النتيجة كقائمة مفصولة بفواصل فقط، بدون أي نص إضافي.
مثال: الذكاء الاصطناعي, التعلم الآلي, التقنية, البرمجة`;

        const userPrompt = `استخرج الكلمات المفتاحية من النص التالي:

${text}`;

        const response = await invokeAIAgent(systemPrompt, userPrompt);
        return response.split(',').map(k => k.trim()).filter(k => k);
    } catch (error) {
        console.error('Keyword extraction error:', error);
        return [];
    }
}