const Modal = ({ item, onClose }) => {
  const stop = (e) => {
    e.stopPropagation();
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" 
      onClick={onClose}
      style={{padding: '20px'}}
    >
      <div 
        className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={stop}
        style={{margin: '10px'}}
      >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold" style={{color: '#333'}}>{item.title}</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
            style={{cursor: 'pointer', border: 'none', background: 'none'}}
          >
            ×
          </button>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <img 
            src={item.images['Poster Art'].url} 
            alt={item.title}
            className="w-full md:w-1/3 rounded"
            style={{maxWidth: '300px'}}
          />
          <div className="flex-1">
            <p className="text-gray-700 mb-4">{item.description}</p>
            <p className="text-gray-600" style={{fontSize: '14px'}}>
              <strong>Year:</strong> {item.releaseYear}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
