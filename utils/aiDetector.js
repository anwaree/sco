async function detectAIContent(text) {
    try {
        const systemPrompt = `أنت خبير في تحليل النصوص والكشف عن المحتوى المكتوب بواسطة الذكاء الاصطناعي. قم بتحليل النص المقدم وتقييم احتمالية أن يكون مكتوباً بواسطة الذكاء الاصطناعي.

قم بإرجاع النتيجة بتنسيق JSON يحتوي على:
{
    "score": number, // نسبة احتمالية كون النص من الذكاء الاصطناعي (0-100)
    "explanation": string // شرح مختصر لسبب التقييم
}`;

        const userPrompt = `قم بتحليل النص التالي وتقييم احتمالية كونه مكتوباً بواسطة الذكاء الاصطناعي:

${text}`;

        const response = await invokeAIAgent(systemPrompt, userPrompt);
        return JSON.parse(response);
    } catch (error) {
        console.error('AI detection error:', error);
        throw new Error('حدث خطأ أثناء تحليل النص');
    }
}
