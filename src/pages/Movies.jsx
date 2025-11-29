import { useState, useEffect } from 'react';
import useContent from '../hooks/useContent';
import Card from '../components/Card';
import Modal from '../components/Modal';

const Movies = () => {
  const { data, loading, error } = useContent('movie');
  const [selectedItem, setSelectedItem] = useState(null);
  const [isReady, setIsReady] = useState(false);
  
  useEffect(() => {
    console.log("Movies component loaded");
    setTimeout(() => {
      setIsReady(true);
    }, 100);
  }, []);
  
  useEffect(() => {
    console.log("movies data:", data);
  }, [data]);

  if (loading) {
    return <div className="text-center py-10" style={{fontSize: '20px'}}>Loading...</div>;
  }
  
  if (error) {
    return <div className="text-center py-10 text-red-500">Oops, something went wrong...</div>;
  }

  const click = (item) => {
    console.log("movie clicked:", item.title);
    setSelectedItem(item);
  };
  
  const close = () => {
    console.log("closing movie modal");
    setSelectedItem(null);
  };

  return (
    <div style={{padding: '0px'}}>
      <h2 className="text-2xl font-bold mb-6" style={{fontStyle: 'italic'}}>Popular Movies</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {data.map((item, index) => (
          <Card key={index} item={item} onClick={click} />
        ))}
      </div>
      {selectedItem && (
        <Modal item={selectedItem} onClose={close} />
      )}
    </div>
  );
};

export default Movies;
