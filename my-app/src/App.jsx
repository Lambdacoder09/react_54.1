import React from 'react';
import Header from './head.jsx';

function App() {
  return (
    <>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">Welcome to My App</h1>
        <p className="text-lg">This is a simple React application with a responsive header and footer.</p>
      </main>
      <footer className="bg-gray-800 text-white py-4">
        <div className="container mx-auto px-4 text-center">
          &copy; 2024 My App. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default App;