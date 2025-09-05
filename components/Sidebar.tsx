import React from 'react';

const AnimatedGearsIcon: React.FC = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    className="text-amber-500"
    aria-hidden="true"
  >
    <g fill="currentColor">
      {/* Big Gear */}
      <path
        d="M50,10A40,40,0,0,0,50,90A40,40,0,0,0,50,10ZM50,82A32,32,0,1,1,82,50,32,32,0,0,1,50,82Z M50,25A25,25,0,1,0,75,50,25,25,0,0,0,50,25Z M46,0 L54,0 L54,12 L46,12 Z M46,88 L54,88 L54,100 L46,100 Z M0,46 L12,46 L12,54 L0,54 Z M88,46 L100,46 L100,54 L88,54 Z M11.7,8.8 L19.8,16.9 L14.1,22.6 L6,14.5 Z M80.2,77.4 L85.9,83.1 L94,75.5 L88.3,69.8 Z M8.8,88.3 L14.5,82.2 L19.8,87.3 L11.7,95.4 Z M87.3,19.8 L82.2,14.5 L75.5,9.2 L83.1,11.7 Z"
        className="animate-spin-slow"
      />
      {/* Small Gear */}
      <path
        d="M82.5,60A17.5,17.5,0,1,0,65,77.5,17.5,17.5,0,0,0,82.5,60Z M78.5,60A13.5,13.5,0,1,1,65,73.5,13.5,13.5,0,0,1,78.5,60Z M80.5,45 L84.5,45 L84.5,51 L80.5,51 Z M80.5,69 L84.5,69 L84.5,75 L80.5,75 Z M69,47.5 L75,47.5 L75,51.5 L69,51.5 Z M91,56 L97,56 L97,60 L91,60 Z M69,68.5 L75,68.5 L75,72.5 L69,72.5 Z M62.5,53.5 L66.5,50 L69.5,55 L65.5,58.5 Z M91.5,66 L95.5,62.5 L98.5,67.5 L94.5,71 Z M63,66.5 L67,69.5 L64,73 L60,70 Z M94,52.5 L98,55.5 L95.5,59.5 L91.5,56.5 Z"
        transform="translate(-10, -5)"
        className="animate-spin-reverse-slow"
      />
    </g>
  </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/50 border-b border-slate-700/50 sticky top-0 z-10 backdrop-blur-sm">
      <div className="mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <AnimatedGearsIcon />
            <h1 className="ml-3 text-2xl font-bold text-slate-100 tracking-wider">
              O-Excellence
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;