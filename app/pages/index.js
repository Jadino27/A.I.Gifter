"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Carousel } from 'react-responsive-carousel'; 
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import styles from '../styles/homepage.module.css';
import Cookies from 'js-cookie';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

const fetchImageUrls = async (items) => {
  return Promise.all(
    items.map(async (item) => {
      try {
        const response = await axios.get(`/api/fetchEtsyImage?listing_id=${item.listingId}`);
        return { ...item, imageUrl: response.data.imageUrl };
      } catch (error) {
        console.error('Error fetching image URL:', error);
        return { ...item, imageUrl: 'https://picsum.photos/200' }; // Fallback image in case of an error
      }
    })
  );
};


export default function Home() {
    const [prompt, setPrompt] = useState('');
    const [recording, setRecording] = useState(false);
    const [mediaRecorder, setMediaRecorder] = useState(null); // State for mediaRecorder
    var [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [wishlists, setWishlists] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);

    
    let chunks = [];

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const resultsResponse = await axios.post('/api/chatgpt', { prompt });
      const itemsWithImages = await fetchImageUrls(resultsResponse.data.response);
      setResults(itemsWithImages);
      setIsLoading(false);
    } catch (error) {
      console.error("Error in submitting prompt:", error.response?.data || error.message);
      setResults("Error: " + (error.response?.data.message || error.message));
      setIsLoading(false);
    }
  };

const addToWishlist = (itemId, title, url, role, userId) => async () => {
  setSelectedItem({ itemId, title, url, role, userId });
  try {
    var response = await axios.post('/api/findWishlists', { role, userId });
    console.log(response.data[0].title);
      // Open the modal here to select a wishlist
      setOpen(true);
      setWishlists(response.data);
  } 
  catch (error) 
  {
    console.error("Error in adding to wishlist:", error.response?.data || error.message);
  }
};

const handleClose = () => {
  setOpen(false);
};

const handleSelect = async (WishlistId, itemId, title, url, role, userId) => {
  // Close the modal
  setOpen(false);
  // Add the item to the selected wishlist
  try {
    const response = await axios.post('/api/addToWishlist', { itemId, WishlistId, title, url, role, userId });
    console.log(response.data);
  } catch (error) {
    console.error("Error in adding to wishlist:", error.response?.data || error.message);
  }
};

function WishlistModal({ open, wishlists, onClose, onSelect, selectedItem }) {
  return (
    <Dialog onClose={onClose} open={open}>
      <DialogTitle>Choose a Wishlist</DialogTitle>
      <List>
        {wishlists.map((wishlist) => (
          <ListItemButton onClick={() => onSelect(wishlist._id, selectedItem.itemId, selectedItem.title, selectedItem.url, selectedItem.role, selectedItem.userId)} key={wishlist._id}>
            <ListItemText primary={wishlist.title} />
          </ListItemButton>
        ))}
      </List>
    </Dialog>
  );
}

useEffect(() => {
    if (typeof window !== 'undefined') {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          const newMediaRecorder = new MediaRecorder(stream);
          newMediaRecorder.onstart = () => {
            chunks = [];
          };

          newMediaRecorder.ondataavailable = e => {
            chunks.push(e.data);
          };

          newMediaRecorder.onstop = async () => {
            const audioBlob = new Blob(chunks, { type: 'audio/webm' });
            const audioUrl = URL.createObjectURL(audioBlob);
            const audio = new Audio(audioUrl);
            audio.onerror = function (err) {
              console.error('Error playing audio:', err);
            };
            // audio.play();
            try {
              const reader = new FileReader();
              reader.readAsDataURL(audioBlob);
              reader.onloadend = async function () {
                const base64Audio = reader.result.split(',')[1]; // Remove the data URL prefix
                const response = await fetch("/api/speechToText", {
                  method: "POST",
                  headers: {
                    'Content-Type': 'application/json'
                  },
                  body: JSON.stringify({ audio: base64Audio }),
                });
          
                const data = await response.json();
                if (response.status !== 200) {
                  throw data.error || new Error(`Request failed with status ${response.status}`);
                }
                setPrompt(prevPrompt => prevPrompt + " " + data.result); // Append the result to the prompt
              }
            } catch (error) {
              console.error(error);
              alert(error.message);
            }
          };
          setMediaRecorder(newMediaRecorder);
        })
        .catch(err => console.error('Error accessing microphone:', err));
    }
  }, []);

  const startRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.start();
      setRecording(true);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setRecording(false);
    }
  };

  return (
    <>
      <div className={styles.carouselContainer}>
        <div className={styles.carousel}>
          <Carousel
              showThumbs={false}
              infiniteLoop
              autoPlay
              showStatus={false}
              showIndicators={false}
              swipeable={false}
              emulateTouch={false}
              showArrows={false}
              interval={5000}
          >
              
              <div>
              <img src="/static/images/AIGifterLogo.jpg" alt="Image Description" />
              </div>
              <div>
              <img src="/static/images/AIGifterLogo.jpg" alt="Image Description" />
              </div>
              
          </Carousel>
          <div className={styles.carouselOverlay}></div>
        </div>
      </div>
      <div className={styles.homepage}>
      <WishlistModal open={open} wishlists={wishlists} onClose={handleClose} onSelect={handleSelect} selectedItem={selectedItem} />
        <div className={styles.searchResults}>
          
          {!isLoading ? 
            (
              <div className={styles.container} >
                <h1>Some Gift Ideas!</h1>
                {results.map(item => 
                  (
                    <div className={styles.resultDiv} key={item.listingId}>
                      <img src={item.imageUrl} alt={item.title} />
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <a href={item.url}>Buy for {item.price}</a>
                      <a onClick={addToWishlist(item.id, item.title, item.url, Cookies.get("role"), Cookies.get("user"))}>Add to Wishlist</a>
                    </div>
                  )
                )}
              </div>
            ) : (
              <div className={styles.container} >
                <h1>Search for a gift!</h1>
              </div>
            )
          }
        </div>

        <div className={styles.search}>
            <input 
                className={styles.searchBar}
                type="text"
                placeholder="Describe the person or the gift you're looking for here!"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSubmit();
                  }
                }}
            />
            
            <button className={styles.searchButton} onClick={recording ? stopRecording : startRecording} > 
                {recording ? '🔴' : '🎤'}
            </button>

            <button className={styles.searchButton} onClick={handleSubmit}>🔍</button>
        </div>
      </div>
    </>
  );
}



