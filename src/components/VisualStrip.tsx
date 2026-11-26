import React from 'react';

export const VisualStrip: React.FC = () => {
  const images = [
    "https://framerusercontent.com/images/UFHr0jKlzNJYQrPGSbl63P997DM.png?width=1920&height=2816",
    "https://framerusercontent.com/images/97wAqz9a3jheETchGALXx7nfwdY.png?width=1440&height=1938",
    "https://framerusercontent.com/images/db1JM1wCiltYyVu9GBUupv9JjmA.jpg?width=900&height=1200",
    "https://framerusercontent.com/images/pWn99ovoP5JsXXTpyHk1nCJOKM.png?width=1790&height=968",
    "https://framerusercontent.com/images/AyO2vAD4YGaQ1VxIQCPS3kfLFac.png?width=1790&height=944",
    "https://framerusercontent.com/images/01vaBn973XvdxrpXgoEBOQfVCA.png?width=1504&height=1128",
    "https://framerusercontent.com/images/M9hUX9sNl8wA0V5DGO66n6iVHWo.jpg?width=2048&height=1365",
    "https://framerusercontent.com/images/knxGJkoukDlNfN9vbl1KQf3M.jpg?width=2250&height=1500"
  ];

  return (
    <div className="relative w-full max-w-full overflow-hidden py-8 sm:py-10 opacity-70 hover:opacity-100 transition-opacity duration-500">
      <div className="flex gap-4 sm:gap-6 w-max animate-marquee">
        {[...images, ...images].map((src, i) => (
          <div
            key={i}
            className="w-48 sm:w-64 h-32 sm:h-40 rounded-xl overflow-hidden border border-white/10 flex-shrink-0 bg-neutral-900 shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={src}
              alt="Visual asset"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
