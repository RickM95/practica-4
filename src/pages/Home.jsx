import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col md:flex-row gap-8 justify-center items-center h-full">
      <Link to="/series" className="group relative w-64 h-96 bg-gray-800 flex items-center justify-center overflow-hidden rounded-lg shadow-lg">
        <div className="absolute inset-0 bg-black opacity-50 group-hover:opacity-40 transition-opacity"></div>
        <span className="relative z-10 text-white text-3xl font-bold uppercase">Series</span>
        <div className="absolute bottom-4 left-4 text-white text-sm">Popular Series</div>
      </Link>
      <Link to="/movies" className="group relative w-64 h-96 bg-gray-800 flex items-center justify-center overflow-hidden rounded-lg shadow-lg">
        <div className="absolute inset-0 bg-black opacity-50 group-hover:opacity-40 transition-opacity"></div>
        <span className="relative z-10 text-white text-3xl font-bold uppercase">Movies</span>
        <div className="absolute bottom-4 left-4 text-white text-sm">Popular Movies</div>
      </Link>
    </div>
  );
};

export default Home;
