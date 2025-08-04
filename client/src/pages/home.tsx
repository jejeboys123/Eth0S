import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FaTwitter, FaShare, FaImage } from "react-icons/fa";
import html2canvas from "html2canvas";

const cryptoPhrases = [
  "i didn't lose, i just EthOS'd at the top",
  "retail is out, insiders are in, the bottom is close",
  "just aped. not financial advice.",
  "gm to everyone except those who sold early",
  "the chart looks like my mental health",
  "i hold because i can't sell at a loss again",
  "weekends are for EthOS",
  "touch grass? i'd rather touch 10x",
  "we are so back, it's actually over",
  "trading based on vibes and cosmic signals",
  "if you understand, you understand",
  "FOMO is a feature, not a bug",
  "i'm not coping, i'm accumulating",
  "bullish on everything except myself",
  "no utility, just vibes",
  "EthOS'd and instantly regretted it. bullish.",
  "charts are astrology for men",
  "i saw the vision. now i'm blind.",
  "bridge? i burned it.",
  "autism is alpha",
  "staking my sanity",
  "not broke, just early",
  "liquidity is temporary, memes are forever",
  "hodl? no. i EthOS.",
  "zero or hero, nothing in between",
  "my portfolio is a personality disorder",
  "GM is sacred",
  "the only red i like is liquidation",
  "i invest based on usernames",
  "god gives his hardest dumps to his strongest EthOS users",
  "i didn't rug you, you rugged yourself",
  "your vibe is offchain",
  "centralized coping, decentralized delusion",
  "i don't trade. i manifest",
  "charts go up when i sleep",
  "broke on fiat, rich in conviction",
  "i don't need therapy, i need a green candle",
  "market down? good. time to buy lies",
  "this isn't an exit scam, it's a spiritual journey",
  "i dumped my bags for enlightenment",
  "ecosystem funded = inevitable",
  "my alpha is vibes and visions",
  "APE. COPE. EthOS.",
  "2x and i retire (again)",
  "based and illiquid",
  "trading like it's 2021 again",
  "CT is my therapist",
  "mcap low, hopes high",
  "i sold my future for an nft",
  "stop loss is for normies",
  "dumped but dignified",
  "my bags have bags",
  "wallet empty, spirit full",
  "anon, the chain never lies",
  "only L i take is 'Long'",
  "nfa but trust me bro",
  "i do my own research on twitter spaces",
  "utility? never heard of her",
  "i'm not gambling, i'm investing emotionally",
  "this DAO changed my life",
  "EthOSing in silence",
  "SZN approaching",
  "perp my pain",
  "made it to the leaderboard, lost it on leverage",
  "gm is a ritual, gn is a lie",
  "gas fees cleanse the weak",
  "yesterday's floor is today's ceiling",
  "i EthOS'd once, never came back",
  "short the market, long the culture",
  "alpha or cope? both.",
  "watching the chart like it owes me money",
  "DCA'd my soul",
  "bought the dip, now i live in one",
  "10 followers, 10x opinions",
  "my airdrop was airdripped",
  "posted gains, deleted losses",
  "pump it or perish",
  "stop asking, start EthOSing",
  "lost in the chain",
  "this isn't a wallet, it's a warzone",
  "my conviction is coded in Solidity",
  "web3 isn't dead, it's hungover",
  "yield is temporary, lore is forever",
  "the floor is sentient",
  "i eat red candles for breakfast",
  "holding hands with my bags",
  "crab szn is eternal",
  "fees are love language",
  "EthOS'd and rugged",
  "the chain is cruel but fair",
  "signal is noise, noise is signal",
  "ape first, cope later",
  "my strategy is pure vibes",
  "the devs are asleep. perfect.",
  "chart says go outside",
  "i'd rather be wrong than fiat-rich",
  "value is subjective, pain is real",
  "the discord said this would happen",
  "i followed someone with a frog pfp, it must be legit",
  "my net worth is a meme",
  "trading is my cardio",
  "my alpha comes from dreams",
  "fully diluted and fully deluded",
  "this project has 0 utility. bullish.",
  "volume low, hopium high",
  "rugged but resilient",
  "everything is priced in except my feelings",
  "the only pump is my heartbeat",
  "farming likes, not yield",
  "my tax report is just a screenshot of TradingView",
  "bought the top, built character",
  "CT is my portfolio manager",
  "EthOS'd with conviction, cried with regret",
  "my pfp is my retirement plan",
  "anons rise at midnight",
  "long on the meme, short on the fundamentals",
  "i diversify my delusions",
  "this coin has lore",
  "FUD is free marketing",
  "i treat rugpulls like exes: never talk about them again",
  "EthOSed onchain, lost offchain",
  "you can't paper hand your way to greatness",
  "copium protocol working as intended",
  "anon, the bags are calling",
  "stop posting charts, start posting EthOS",
  "every dip is a buying opportunity and a cry for help",
  "my wallet has PTSD",
  "i keep re-EthOSing hoping it'll hurt less",
  "twitter is my tradingview",
  "i'm too deep to quit now",
  "one more rug and i'll believe in regulation",
  "i believe in the founder. he hasn't tweeted since 2022",
  "fundamentals are irrelevant. vibes are king",
  "i'll make it back in the bull",
  "chart patterns are modern hieroglyphs",
  "not financial advice. just spiritual guidance",
  "GM = Grind Memecoin",
  "i swapped my soul for a jpeg",
  "i love my bags. they don't love me back",
  "broke IRL, rich in conviction",
  "every EthOS user dies twice: once IRL, once onchain",
  "this isn't capitulation, this is enlightenment",
  "EthOS'd in blood, held in cope",
  "wallet dusted, spirit trusted",
  "i didn't lose, the chain just rebalanced",
  "i bought top, stayed for the vibes",
  "bullish on nothing, except suffering",
  "no roadmap, just faith",
  "i'm down bad but still early",
  "bear market builds believers",
  "the EthOS never lies, just misleads",
  "went outside, didn't like it",
  "more rugs, more wisdom",
  "GM to the brave, GN to the sane",
  "copium maxxed, liquidity low",
  "one EthOS = one therapy session",
  "you can't chart belief",
  "EthOS'd so hard my ledger cried",
  "hodling is a trauma response",
  "the prophecy foretold this pump",
  "no idea what i'm doing, but i EthOS'd",
  "rugged? good. more character dev",
  "we're early until we're not",
  "my ledger is haunted",
  "the market is a mirror. i am chaos",
  "the metagame is confusion",
  "value = vibes × belief",
  "there is no exit. only deeper EthOS",
  "gm is my religion",
  "every transaction is an act of hope",
  "web3 is just collective hallucination",
  "backtested in dreams",
  "i dreamt of a 100x, now i cope in real-time",
  "pain is temporary, the memecoin is forever"
];

export default function Home() {
  const [currentPhrase, setCurrentPhrase] = useState<string>("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const generateSign = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    
    // Fade out current content
    const outputElement = document.getElementById("output");
    if (outputElement) {
      outputElement.style.opacity = "0";
      outputElement.style.transform = "translateY(10px)";
    }
    
    setTimeout(() => {
      // Select random phrase
      const randomIndex = Math.floor(Math.random() * cryptoPhrases.length);
      const selectedPhrase = cryptoPhrases[randomIndex];
      setCurrentPhrase(selectedPhrase);
      
      // Fade in new content
      if (outputElement) {
        outputElement.style.opacity = "1";
        outputElement.style.transform = "translateY(0)";
      }
      
      setTimeout(() => {
        setIsAnimating(false);
      }, 300);
    }, 250);
  };

  const shareToTwitter = async () => {
    if (!currentPhrase) return;
    
    setIsGeneratingImage(true);
    
    try {
      // Generate image first
      const canvas = await generateImageCanvas();
      
      // Convert canvas to blob
      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
        }, 'image/png', 0.9);
      });
      
      // Create a temporary URL for the image
      const imageUrl = URL.createObjectURL(blob);
      
      // For now, we'll open Twitter with text and instruct user to add image manually
      // Twitter Web Intent doesn't support direct image upload
      const tweetText = `"${currentPhrase}"\n\n@Ethereum_OS\n\nStay with EthOS\n\n#EthOS $AIR`;
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
      
      // Open Twitter
      window.open(twitterUrl, '_blank', 'noopener,noreferrer');
      
      // Auto-download the image so user can easily attach it
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `ethos-meme-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up
      setTimeout(() => {
        URL.revokeObjectURL(imageUrl);
      }, 1000);
      
    } catch (error) {
      console.error('Failed to generate image for Twitter:', error);
      // Fallback to text-only tweet
      const tweetText = `"${currentPhrase}"\n\n@Ethereum_OS\n\nStay with EthOS\n\n#EthOS $AIR`;
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
      window.open(twitterUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const copyToClipboard = async () => {
    if (!currentPhrase) return;
    
    try {
      await navigator.clipboard.writeText(currentPhrase);
      // You could add a toast notification here if needed
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const generateImageCanvas = async (): Promise<HTMLCanvasElement> => {
    // Create a container for the image content
    const imageContainer = document.createElement('div');
    imageContainer.style.cssText = `
      position: fixed;
      top: -9999px;
      left: -9999px;
      width: 800px;
      height: 600px;
      background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #87ceeb 100%);
      color: white;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 60px;
      box-sizing: border-box;
      border-radius: 24px;
      overflow: hidden;
    `;
    
    // Add EthOS background pattern
    const bgPattern = document.createElement('div');
    bgPattern.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
      opacity: 0.3;
    `;
    imageContainer.appendChild(bgPattern);
    
    // Add content
    const content = document.createElement('div');
    content.style.cssText = `
      position: relative;
      z-index: 2;
      max-width: 600px;
    `;
    
    // EthOS Logo
    const logo = document.createElement('div');
    logo.style.cssText = `
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      width: 120px;
      height: 120px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 40px auto;
      font-size: 36px;
      font-weight: 900;
      color: #3b82f6;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    `;
    logo.textContent = 'EthOS';
    content.appendChild(logo);
    
    // Phrase text
    const phraseText = document.createElement('div');
    phraseText.style.cssText = `
      font-size: 32px;
      font-weight: 600;
      line-height: 1.4;
      margin-bottom: 40px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 16px;
      padding: 30px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    `;
    phraseText.textContent = `"${currentPhrase}"`;
    content.appendChild(phraseText);
    
    // Footer
    const footer = document.createElement('div');
    footer.style.cssText = `
      font-size: 18px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.8);
    `;
    footer.textContent = 'EthOS 4ever | Stay with EthOS';
    content.appendChild(footer);
    
    imageContainer.appendChild(content);
    document.body.appendChild(imageContainer);
    
    // Generate canvas
    const canvas = await html2canvas(imageContainer, {
      width: 800,
      height: 600,
      backgroundColor: null,
      scale: 2,
      useCORS: true,
      allowTaint: true
    });
    
    // Cleanup
    document.body.removeChild(imageContainer);
    
    return canvas;
  };

  const generateImage = async () => {
    if (!currentPhrase || isGeneratingImage) return;
    
    setIsGeneratingImage(true);
    
    try {
      const canvas = await generateImageCanvas();
      
      // Convert to blob and download
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `ethos-meme-${Date.now()}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }
      }, 'image/png');
      
    } catch (error) {
      console.error('Failed to generate image:', error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  return (
    <div className="ethos-bg min-h-screen flex items-center justify-center p-3 sm:p-6">
      <div className="container mx-auto max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl text-center w-full">
        
        {/* Logo Section */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 mx-auto mb-4 sm:mb-6 rounded-2xl sm:rounded-3xl shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform duration-300 glass-effect">
            <div className="text-blue-500 font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight">EthOS</div>
          </div>
          <h1 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2">EthOS 4ever</h1>
          <p className="text-white/80 text-xs sm:text-sm lg:text-base font-medium px-4">Generate authentic CT memes and shitposts</p>
        </div>
        
        {/* Interaction Section */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <Button 
            onClick={generateSign}
            disabled={isAnimating}
            className={`glass-effect text-white hover:bg-white/20 active:bg-white/30 
                       border-none px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-5 
                       text-base sm:text-lg lg:text-xl 
                       rounded-xl sm:rounded-2xl cursor-pointer font-bold shadow-xl 
                       transform hover:scale-105 active:scale-95 
                       transition-all duration-200 ease-in-out
                       focus:outline-none focus:ring-4 focus:ring-white/30 h-auto
                       w-full max-w-xs sm:max-w-sm mx-auto
                       ${isAnimating ? 'animate-bounce-subtle' : ''}`}
            data-testid="button-generate-sign"
          >
            🚀 EthOS me up
          </Button>
        </div>
        
        {/* Output Display */}
        <div className="relative">
          <div 
            id="output"
            className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-semibold 
                       px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10 mx-auto 
                       min-h-[100px] sm:min-h-[120px] flex items-center justify-center
                       rounded-2xl sm:rounded-3xl glass-effect shadow-lg
                       transition-all duration-500 ease-in-out"
            data-testid="text-generated-phrase"
          >
            {currentPhrase ? (
              <div className="leading-relaxed text-center">{currentPhrase}</div>
            ) : (
              <div className="text-white/60 text-sm sm:text-base lg:text-lg font-medium text-center">
                Click the button to generate your crypto wisdom 📈
              </div>
            )}
          </div>
          
          {/* Share Buttons - Only show when there's a phrase */}
          {currentPhrase && (
            <div className="mt-4 sm:mt-6 flex gap-2 sm:gap-3 justify-center flex-wrap">
              <Button
                onClick={shareToTwitter}
                disabled={isGeneratingImage}
                className="glass-effect text-white hover:bg-blue-500/30 active:bg-blue-500/40 
                          border-none px-3 py-2 sm:px-4 sm:py-3 
                          text-xs sm:text-sm rounded-xl
                          transform hover:scale-105 active:scale-95 
                          transition-all duration-200 ease-in-out
                          focus:outline-none focus:ring-4 focus:ring-blue-400/30
                          flex items-center gap-1 sm:gap-2 disabled:opacity-50"
                data-testid="button-share-twitter"
              >
                <FaTwitter className="text-xs sm:text-sm" />
                <span className="hidden sm:inline">{isGeneratingImage ? 'Preparing...' : 'Share'}</span>
              </Button>
              
              <Button
                onClick={generateImage}
                disabled={isGeneratingImage}
                className="glass-effect text-white hover:bg-green-500/30 active:bg-green-500/40 
                          border-none px-3 py-2 sm:px-4 sm:py-3 
                          text-xs sm:text-sm rounded-xl
                          transform hover:scale-105 active:scale-95 
                          transition-all duration-200 ease-in-out
                          focus:outline-none focus:ring-4 focus:ring-green-400/30
                          flex items-center gap-1 sm:gap-2 disabled:opacity-50"
                data-testid="button-download-image"
              >
                <FaImage className="text-xs sm:text-sm" />
                <span className="hidden sm:inline">{isGeneratingImage ? 'Creating...' : 'Image'}</span>
              </Button>
              
              <Button
                onClick={copyToClipboard}
                className="glass-effect text-white hover:bg-white/20 active:bg-white/30 
                          border-none px-3 py-2 sm:px-4 sm:py-3 
                          text-xs sm:text-sm rounded-xl
                          transform hover:scale-105 active:scale-95 
                          transition-all duration-200 ease-in-out
                          focus:outline-none focus:ring-4 focus:ring-white/30
                          flex items-center gap-1 sm:gap-2"
                data-testid="button-copy-phrase"
              >
                <FaShare className="text-xs sm:text-sm" />
                <span className="hidden sm:inline">Copy</span>
              </Button>
            </div>
          )}
        </div>
        
        {/* Footer Info */}
        <div className="mt-6 sm:mt-8 lg:mt-12">
          <p className="text-white/60 text-xs lg:text-sm font-medium px-4">
            Made for the EthOS community 🤝 | Stay with EthOS
          </p>
        </div>
        
      </div>
    </div>
  );
}
