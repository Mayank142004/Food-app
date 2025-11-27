import React, { useEffect, useState } from 'react'
import axios from 'axios';
import '../../styles/reels.css'
import ReelFeed from '../../components/ReelFeed'
import { Link } from 'react-router-dom';

const SAMPLE_VIDEOS = [
    {
        
        _id: 'sample1',
        video: 'https://www.pexels.com/download/video/8297964/',
        description: 'Delicious pasta making process! 🍝 #foodie #pasta',
        likeCount: 120,
        savesCount: 45,
        foodPartner: null // Or a dummy name
    },
    {
        _id: 'sample2',
        video: 'https://www.pexels.com/download/video/6959286/',
        description: 'Fresh salad preparation 🥗 #healthy #fresh',
        likeCount: 85,
        savesCount: 30,
        foodPartner: null
    },
    {
        _id: 'sample3',
        video: 'https://www.pexels.com/download/video/4686900/',
        description: 'Amazing street food! 🌮 #streetfood #yummy',
        likeCount: 200,
        savesCount: 90,
        foodPartner: null
    },
    {
        _id: 'sample4',
        video: 'https://www.pexels.com/download/video/4971664/',
        description: 'Amazing street food! 🌮 #streetfood #yummy',
        likeCount: 200,
        savesCount: 90,
        foodPartner: null
    }
];

const Home = () => {
    const [videos, setVideos] = useState([])
    // Autoplay behavior is handled inside ReelFeed

    useEffect(() => {
        axios.get("http://localhost:3000/api/food", { withCredentials: true })
            .then(response => {
                console.log(response.data);
                if (response.data.foodItems && response.data.foodItems.length > 0) {
                    setVideos(response.data.foodItems)
                } else {
                    setVideos(SAMPLE_VIDEOS);
                }
            })
            .catch(() => {
                // Fallback to sample videos on error
                setVideos(SAMPLE_VIDEOS);
            })
    }, [])

    // Using local refs within ReelFeed; keeping map here for dependency parity if needed

    async function likeVideo(item) {
        if (item._id.startsWith('sample')) return; // Don't like sample videos

        const response = await axios.post("http://localhost:3000/api/food/like", { foodId: item._id }, { withCredentials: true })

        if (response.data.like) {
            console.log("Video liked");
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v))
        } else {
            console.log("Video unliked");
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v))
        }

    }

    async function saveVideo(item) {
        if (item._id.startsWith('sample')) return; // Don't save sample videos

        const response = await axios.post("http://localhost:3000/api/food/save", { foodId: item._id }, { withCredentials: true })

        if (response.data.save) {
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount + 1 } : v))
        } else {
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount - 1 } : v))
        }
    }

    return (
        <div className="home-page" style={{ position: 'relative' }}>
            <header className="home-header" style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)',
                pointerEvents: 'none' // Let clicks pass through to video unless on buttons
            }}>
                <div className="brand" style={{ color: 'white', fontWeight: 'bold', fontSize: '1.2rem', pointerEvents: 'auto' }}>
                    ZomatoClone
                </div>
                <div className="auth-buttons" style={{ display: 'flex', gap: '10px', pointerEvents: 'auto' }}>
                    <Link to="/login" style={{
                        color: 'white',
                        textDecoration: 'none',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        background: 'rgba(255,255,255,0.2)',
                        backdropFilter: 'blur(5px)',
                        fontSize: '0.9rem'
                    }}>Login</Link>
                    <Link to="/register" style={{
                        color: 'black',
                        textDecoration: 'none',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        background: 'white',
                        fontSize: '0.9rem',
                        fontWeight: '500'
                    }}>Register</Link>
                </div>
            </header>

            <ReelFeed
                items={videos}
                onLike={likeVideo}
                onSave={saveVideo}
                emptyMessage="No videos available."
            />
        </div>
    )
}

export default Home