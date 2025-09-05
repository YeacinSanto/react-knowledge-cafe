import React from 'react';
import { FaBookmark } from "react-icons/fa";

const Blog = ({blog,handleAddtoBookMark,handleMarkAsRead}) => {
    const {id,title,cover,reading_time, author,author_img,posted_date,hashtags} = blog;
    return (
        <div className='mb-20 space-y-2'>
            <img className='w-full mb-8 rounded-2xl' src={cover} alt={'cover of ${title}'} />
            <div className='flex justify-between'>
                <div className='flex'>
                    <img className='w-15' src={author_img} alt="" />
                    <div className='ml-4'>
                        <h3 className='text-2xl'>{author}</h3>
                        <p>{posted_date}</p>
                    </div>
                </div>
                <div>
                    <span>{reading_time} min read</span>
                    <button onClick={()=>handleAddtoBookMark(blog)} className='ml-2 text-2xl text-red-600'><FaBookmark/></button>
                </div>
            </div>
            <h2 className='text-4xl'>{title}</h2>
            <p> 
                {
                    hashtags.map(hash=> <span><a href="">#{hash}</a>  </span>)
                }
            </p>
            <button 
            onClick={()=>handleMarkAsRead(reading_time,id)}
            className='text-blue-700 font-bold underline'>Mark As Read</button>
        </div>
    );
};

export default Blog;