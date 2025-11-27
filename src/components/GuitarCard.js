import React, { Component } from 'react';

class GuitarCard extends Component { 
    
    componentDidMount() {
        console.log(`Card for ${this.props.guitar.name} mounted.`);
    }

    render() { 
        const { guitar, deleteGuitar, editRating } = this.props;
        
         return (
            <div className="col-md-4 mb-4" key={guitar.id}>
            <div className="card h-100">
                <img 
                src={guitar.image} 
                className="card-img-top" 
                alt={guitar.name} 
                style={{ height: '200px', objectFit: 'cover' }} 
                />
                <div className="card-body">
                <h5 className="card-title">{guitar.name}</h5>
                <p className="card-text">{guitar.description}</p>
                <p className="card-text">
                    Rating: {guitar.rating} ★
                </p>
                {[1, 2, 3, 4, 5].map((star) => (
            <span key={star} style={{ cursor: 'pointer', fontSize: '1.5rem' ,color: star <= guitar.rating ? 'gold' : 'gray' }} onClick={() => editRating(guitar.id, star)}>
            ★
            </span>
        ))}
        </div>
                {<button 
                    className="btn btn-danger" 
                    onClick={() => deleteGuitar(guitar.id)}
                >
                    Delete
                </button>}
                    <div className="mb-2">
        
                </div>
            </div>
            </div>
        );
    }
}


export default GuitarCard;