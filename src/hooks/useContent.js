import { useState, useEffect } from 'react';

const useContent = (type) => {
  const [stuff, setStuff] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    console.log("fetching data for type:", type);
    
    const getData = async () => {
      try {
        let response = await fetch('https://raw.githubusercontent.com/StreamCo/react-coding-challenge/master/feed/sample.json');
        let json = await response.json();
        console.log("got data:", json);
        
        // filter the data
        let filtered = [];
        for(let i = 0; i < json.entries.length; i++) {
          let item = json.entries[i];
          if(item.programType === type) {
            if(item.releaseYear >= 2010) {
              filtered.push(item);
            }
          }
        }
        
        console.log("filtered items:", filtered.length);
        
        // sort by title
        let sorted = filtered.sort((a, b) => {
          if(a.title < b.title) {
            return -1;
          }
          if(a.title > b.title) {
            return 1;
          }
          return 0;
        });
        
        // get first 20
        let final = [];
        for(let i = 0; i < 20 && i < sorted.length; i++) {
          final.push(sorted[i]);
        }
        
        console.log("final items:", final.length);
        setStuff(final);
        setIsLoading(false);
      } catch (e) {
        console.log("error:", e);
        setErr("Something went wrong");
        setIsLoading(false);
      }
    };
    
    getData();
  }, [type]);

  return { data: stuff, loading: isLoading, error: err };
};

export default useContent;
