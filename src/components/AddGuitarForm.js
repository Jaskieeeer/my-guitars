import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap'; 

function AddGuitarForm({ onAdd, show, onHide }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(1);
  const [image, setImage] = useState(''); 

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name || !description) {
        alert("Please fill in Name and Description."); 
        return;
    }

    const newGuitar = {
        id: Date.now(),
        name,
        description,
        rating: parseInt(rating, 10),
        image: image || 'https://placehold.co/600x400/CCCCCC/000000?text=No+Image'
    };

    onAdd(newGuitar);
    
    setName('');
    setDescription('');
    setRating(1);
    setImage('');
    onHide(); 
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Add New Guitar</Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        <form onSubmit={handleSubmit}>
          
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input 
              type="text" 
              className="form-control"
              value={name} 
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <input 
              type="text" 
              className="form-control"
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Image URL</label>
            <input 
              type="text" 
              className="form-control"
              placeholder="Paste image link here"
              value={image} 
              onChange={(e) => setImage(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Rating (1-5)</label>
            <input 
              type="number" 
              className="form-control"
              min="1"
              max="5"
              value={rating} 
              onChange={(e) => setRating(e.target.value)}
            />
          </div>

          <Button variant="primary" type="submit" className="mt-3">
            Add Guitar
          </Button>
          
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default AddGuitarForm;