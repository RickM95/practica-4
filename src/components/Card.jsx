const Card = ({ item, onClick }) => {
  const click = () => {
    console.log("card clicked");
    onClick(item);
  };
  
  const imgErr = (e) => {
    console.log("image failed to load");
    e.target.onerror = null;
    e.target.src = 'https://via.placeholder.com/200x300?text=No+Image';
  };
  
  return (
    <div 
      className="cursor-pointer group" 
      onClick={click}
      style={{margin: '5px 0'}}
    >
      <div className="relative overflow-hidden rounded-md border-2 border-transparent group-hover:border-white group-hover:opacity-80 transition-all duration-200">
        <img 
          src={item.images['Poster Art'].url} 
          alt={item.title} 
          className="w-full h-auto object-cover aspect-[2/3]"
          style={{border: '1px solid #ddd'}}
          onError={imgErr}
        />
      </div>
      <h3 className="mt-2 text-sm font-medium truncate" style={{color: '#333'}}>{item.title}</h3>
    </div>
  );
};

export default Card;
