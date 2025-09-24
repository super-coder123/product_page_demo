import React, { useState } from 'react';
import { footerData } from '../../assets/footerData';

const PlusMinusIcon = ({ isActive }) => (
  <span className="flex items-center lg:hidden">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="icon icon-plus-toggle icon--medium w-5 h-5 transition-transform duration-300"
      viewBox="0 0 20 20"
      fill="none"
      style={{ transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)' }}
    >
      <path
        d="M3.125 10H16.875"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 3.125L10 16.875"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

const Footer = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <footer className="bg-black text-gray-200 pt-12 pb-6 md:pt-16 md:pb-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Top section with columns */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:space-x-8 mb-8 md:mb-12">
          {footerData.map((section, index) => (
            <div key={index} className="w-full lg:w-1/4 mb-6 lg:mb-0">
              {/* Accordion-like behavior for mobile */}
              <div
                className="lg:hidden cursor-pointer border-b border-gray-200 pb-4 mb-4"
                onClick={() => handleToggle(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold">{section.title}</h3>
                  <PlusMinusIcon isActive={index === openIndex} />
                </div>
              </div>

              {/* Always visible content for desktop */}
              <h3 className="hidden lg:block text-xl font-semibold mb-4">
                {section.title}
              </h3>

              {/* Collapsible content for mobile, always visible for desktop */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  index === openIndex ? 'max-h-96' : 'max-h-0'
                } lg:max-h-full`}
              >
                {section.type === 'links' ? (
                  <ul className="space-y-2">
                    {section.items.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a href={link.href} className="text-gray-200 hover:underline hover:duration-200 transition-colors duration-200">
                          {link.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="space-y-2 text-gray-200">
                    <h5 className="font-medium text-gray-200">{section.content.company}</h5>
                    <p>
                      Mo: <a href={section.content.phoneLink} className="hover:underline">{section.content.phone}</a> (WhatsApp)
                    </p>
                    <p>
                      Email: <a href={section.content.emailLink} className="hover:underline">{section.content.email}</a>
                    </p>
                    <p>{section.content.address}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom section with copyright */}
        <div className="border-t border-gray-200 pt-6 text-center">
          <small className="text-sm text-gray-200">
            © 2025, <a href="/" className="hover:underline">Personal Touch Skincare</a>
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;