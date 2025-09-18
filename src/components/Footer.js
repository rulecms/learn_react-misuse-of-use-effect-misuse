import React from 'react';

function Footer() {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <p className="text-center text-gray-600">
          Made with ❤️ for the React community by{' '}
          <a
            href="https://rulecms.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            RuleCMS Team
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;