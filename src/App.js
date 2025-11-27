import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; 
import guitarData from './guitars.json';       
import GuitarCard from './components/GuitarCard';
import AddGuitarForm from './components/AddGuitarForm';
import SearchBar from './components/SearchBar';
import SortSelect from './components/SortSelect';
function App() {

  function deleteGuitar(id) {
    setGuitars(guitars.filter(guitar => guitar.id !== id));
  }
  const editRating = (id, new_rating) => {
    const newGuitars = guitars.map(guitar => {
      if (guitar.id === id) {
        return { ...guitar, rating: new_rating };
      }
      return guitar;
    });
    setGuitars(newGuitars);
  };

  
  const [guitars, setGuitars] = useState(guitarData);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating_desc');


  const filteredGuitars = guitars.filter(guitar => 
    guitar.name.toLowerCase().includes( searchQuery.toLowerCase()));

  let finalSortedGuitars = [...filteredGuitars];

  if (sortBy === 'rating_desc') {
    finalSortedGuitars.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'name_asc') {
    finalSortedGuitars.sort((a, b) => a.name.localeCompare(b.name));
  } 


  return (
        <div className="container mt-5">
          <div className="row align-items-center mb-4">
      <div className="col-4">
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          Add New Guitar
        </button>
      </div>

      <div className="col-5">
        <SearchBar searchQuery={searchQuery} onSearch={(query) => setSearchQuery(query)} />
      </div>

      <div className="col-3 d-flex justify-content-end">
        <SortSelect sortBy={sortBy} onSortChange={setSortBy} />
      </div>
      </div>
      <AddGuitarForm onAdd={(newGuitar) => setGuitars([...guitars, newGuitar])} show={showModal} onHide={() => setShowModal(false)} />
      {finalSortedGuitars.length === 0 ? (
        <p className="text-center mt-5">
          No guitars found matching "{searchQuery}". Try a different search term!
        </p>
      ) : 
      (
        <div className="row">
          {finalSortedGuitars.map(guitar => (
            <GuitarCard 
              guitar={guitar} 
              key={guitar.id} 
              deleteGuitar={deleteGuitar} 
              editRating={editRating} 
            />
        ))}
      </div>
    )}
    </div>
  );
  
}
export default App;