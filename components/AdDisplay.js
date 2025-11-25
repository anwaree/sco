function AdDisplay({ position }) {
    try {
        const [adCode, setAdCode] = React.useState('');
        const [isLoading, setIsLoading] = React.useState(true);

        React.useEffect(() => {
            loadAd();
        }, [position]);

        const loadAd = async () => {
            try {
                const result = await trickleListObjects('ad_settings', 100, true);
                const activeAd = result.items.find(
                    ad => ad.objectData.Position === position && ad.objectData.IsActive
                );
                
                if (activeAd) {
                    setAdCode(activeAd.objectData.AdCode);
                }
            } catch (error) {
                console.error('Load ad error:', error);
            } finally {
                setIsLoading(false);
            }
        };

        React.useEffect(() => {
            if (adCode) {
                const container = document.getElementById(`ad-container-${position}`);
                if (container) {
                    container.innerHTML = adCode;
                    const scripts = container.getElementsByTagName('script');
                    for (let script of scripts) {
                        const newScript = document.createElement('script');
                        if (script.src) {
                            newScript.src = script.src;
                        } else {
                            newScript.textContent = script.textContent;
                        }
                        script.type && (newScript.type = script.type);
                        document.body.appendChild(newScript);
                    }
                }
            }
        }, [adCode]);

        if (isLoading || !adCode) {
            return null;
        }

        return (
            <div 
                id={`ad-container-${position}`}
                data-name={`ad-${position}`}
                className="ad-container my-4 flex justify-center"
            />
        );
    } catch (error) {
        console.error('AdDisplay error:', error);
        return null;
    }
}