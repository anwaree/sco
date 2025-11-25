async function generateTitles(topic) {
    try {
        const systemPrompt = `أنت خبير في كتابة العناوين الجذابة والمثيرة للاهتمام. مهمتك توليد 10 عناوين مختلفة ومتنوعة للموضوع المقدم.

متطلبات العناوين:
- جذابة ومثيرة للفضول
- متنوعة في الأسلوب (أسئلة، تعجب، وصفية)
- مناسبة للموضوع
- بعضها يحتوي على إيموجي
- بعضها بلغة فصحى وبعضها عامية

أرجع 10 عناوين فقط، كل عنوان في سطر منفصل.`;

        const userPrompt = `ولد 10 عناوين مختلفة للموضوع التالي:
${topic}`;

        const response = await invokeAIAgent(systemPrompt, userPrompt);
        const titles = response.split('\n').filter(t => t.trim()).map(t => t.replace(/^\d+[\.\-\)]\s*/, '').trim());
        await trackUsage('title', topic.length, response.length);
        return titles;
    } catch (error) {
        console.error('Title generation error:', error);
        throw error;
    }
}
