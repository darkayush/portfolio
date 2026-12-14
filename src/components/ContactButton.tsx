import React from 'react';

interface ContactButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const ContactButton: React.FC<ContactButtonProps> = ({ className = '', ...props }) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (props.onClick) {
      props.onClick(e);
    } else {
      window.location.href = 'mailto:ayushsharma4321@gmail.com?subject=Project%20Inquiry';
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`rounded-full text-white font-medium uppercase tracking-widest transition-transform duration-200 active:scale-95 px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base ${className}`}
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
      {...props}
    >
      Contact Me
    </button>
  );
};
