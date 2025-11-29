const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm">&copy; 2023 DEMO Streaming. All rights reserved.</p>
            <div className="mt-2 space-x-4 text-sm text-gray-400">
                <a href="#" className="hover:text-white">Home</a>
                <a href="#" className="hover:text-white">Terms and Conditions</a>
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Collection Statement</a>
                <a href="#" className="hover:text-white">Help</a>
                <a href="#" className="hover:text-white">Manage Account</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
