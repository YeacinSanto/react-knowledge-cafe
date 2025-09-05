import React from 'react';
import Bookmark from '../Bookmark/Bookmark';

const Bookmarks = ({bookmark,readingtime}) => {
    return (
        <div className='md:w-1/3 bg-gray-300 ml-4 mt-2 rounded-2xl pt-2'>
            <div className='bg-gray-200 p-2 text-center'>
                <h3 className='text-4xl text-shadow-blue-300'>Total Reading Time: {readingtime}</h3>
            </div>
            <h2 className='text-3xl text-center '>Bookmarked: {bookmark.length}</h2>
            {
                bookmark.map(book=><Bookmark book={book}></Bookmark>)
            }

        </div>
    );
};

export default Bookmarks;