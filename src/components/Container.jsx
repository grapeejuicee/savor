import React, { useState } from 'react';
import './Container.css';

const Container = () => {
  const [foodDetail, setFoodDetail] = useState("");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [number, setNumber] = useState("");
  const [posts, setPosts] = useState([]);
  const [postForm, setPostForm] = useState(false);

  const [closeform,setCloseform] = useState("-");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPost = { foodDetail, quantity, location, number };
    setPosts([...posts, newPost]);
    setFoodDetail("");
    setQuantity("");
    setLocation("");
    setNumber("");
    setPostForm(false);
  };

  return (
    <>
      <div className='addpost'>
        <button onClick={() => setPostForm(true)}>+ Add post</button>
      </div>

      {postForm && 
        <div className='formscreen'>
          <form className='addpostform' onSubmit={handleSubmit}>

              <button
                type="button" className='closeform' onClick={() => setPostForm(false)} onMouseEnter={()=>setCloseform("Close form")} onMouseLeave={()=>setCloseform("-")}>{closeform}
              </button>

              <h1>Add post</h1>

            <br />

            <input type='text' value={foodDetail} onChange={(e) => setFoodDetail(e.target.value)} placeholder='Detail about your food' required/>

            <br />
          
            <input type='text' value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder='Quantity of your food' required/>

            <br />

            <input type='text' value={location} onChange={(e) => setLocation(e.target.value)} placeholder='Your location' required/>

            <br />

            <input type='tel' value={number} onChange={(e) => setNumber(e.target.value)} placeholder='Your 10-digit phone number' pattern='[0-9]{10}'required/>

            <button type='submit'>Post</button>
          </form>
        </div>
      }

      <div className='postcontainer'>
        {posts.map((post,index)=>(
          <div className='postcard' key={index}>
            <h1>{post.foodDetail}</h1>
            <p><strong>Quantity:</strong> {post.quantity}</p>
            <p><strong>Location:</strong> {post.location}</p>
            <p><strong>Phone:</strong> {post.number}</p>
            <button type='button' className='requestbutton'>Request</button>
          </div>
        ))}
      </div>

    </>
  );
};

export default Container;
