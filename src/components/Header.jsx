import { Link } from 'react-router-dom';

const Header = () => {
  const logoClick = () => {
    console.log("logo clicked");
  };
  
  const loginClick = () => {
    console.log("login clicked");
  };
  
  const trialClick = () => {
    console.log("trial button clicked");
  };
  
  return (
    <header className="bg-blue-600 text-white shadow-md" style={{borderBottom: '3px solid #1e40af'}}>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold" onClick={logoClick} style={{textDecoration: 'none'}}>
          DEMO Streaming
        </Link>
        <nav className="space-x-4">
          <Link to="/series" className="hover:text-gray-200" onClick={loginClick}>
            Log in
          </Link>
          <button 
            className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
            onClick={trialClick}
            style={{cursor: 'pointer'}}
          >
            Start your free trial
          </button>
        </nav>
      </div>
      <div className="bg-gray-800 text-white py-2 px-4 shadow-inner">
        <div className="container mx-auto">
            <h2 className="text-xl font-semibold" style={{margin: '0'}}>Popular Titles</h2>
        </div>
      </div>
    </header>
  );
};

export default Header;
