import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDB } from '../../Utility/addToDB';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)


const BookDetails = () => {
    // const id = useParams();
    const { id } = useParams()  // id string
    const bookId = parseInt(id);
    const data = useLoaderData()
    const singleBook = data.find(book => book.bookId === bookId)
    // console.log(singleBook)

    const { bookName, image } = singleBook;

    const handldMarkAsRead = id => {
        // store with id, 
        // where to store
        // array of collection
        // if book already exist show a alert
        // if book not exist then push in the collection of array
        MySwal.fire({
            title: "Drag me!",
            icon: "success",
            draggable: true
        });
        addToStoreDB(id)

    }

    return (
        <div className='w-2/3 mx-auto'>
            <img className='w-48' src={image} alt="" />
            <h5>{bookName}</h5>
            <button onClick={() => handldMarkAsRead(id)} className="btn btn-accent m-2">Read</button>
            <button className="btn btn-info m-2">WishList</button>
        </div>
    );
};

export default BookDetails;