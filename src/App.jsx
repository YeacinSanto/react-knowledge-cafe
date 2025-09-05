
import { useState } from 'react'
import './App.css'
import Blogs from './components/Blogs/Blogs'
import Bookmarks from './components/Bookmarks/Bookmarks'
import Header from './components/header/Header'

function App() {
  const [bookmark,setBookmark] = useState([]);

  const [readingtime,setReadingtime] = useState(0);

  const handleAddtoBookMark = (blog) => {
  if (!bookmark.find((b) => b.id === blog.id)) {
    setBookmark([...bookmark, blog]);
  }
};

  
  const handleMarkAsRead = (time, id) => {
  setReadingtime(prev => prev + time);
  setBookmark(prev => prev.filter(b => b.id !== id));
};



  return (
    <>
      
     <Header></Header>
     <div className='md:flex max-w-7xl mx-auto'>
      <Blogs 
      handleMarkAsRead = {handleMarkAsRead}
      handleAddtoBookMark={handleAddtoBookMark}></Blogs>
      <Bookmarks bookmark={bookmark} readingtime={readingtime}></Bookmarks>
     </div>
      
       
    </>
  )
}

export default App
