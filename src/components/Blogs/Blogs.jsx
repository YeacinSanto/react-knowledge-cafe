import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';

const Blogs = ({handleAddtoBookMark,handleMarkAsRead}) => {

    const[blogs,setBlogs] = useState([]);
    useEffect(()=>{
        fetch('blogs.json')
        .then(res=>res.json())
        .then(data=>setBlogs(data))
    },[])

    return (
        <div className='md:w-2/3'>
            
            {
                blogs.map(blog=>
                    <Blog 
                    handleMarkAsRead = {handleMarkAsRead}
                    blog={blog} 
                    handleAddtoBookMark={handleAddtoBookMark}></Blog>)
            }
        </div>
    );
};

export default Blogs;