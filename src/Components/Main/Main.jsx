import React, { useState, useEffect } from 'react';
import './main.css';
import { useSearch } from '../UseSearch.jsx';

const Main = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedPost, setSelectedPost] = useState(null);
    const { searchQuery } = useSearch();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://cloud.codesupply.co/endpoint/react/data.json');
                if (!response.ok) {
                    setError(`HTTP error! status: ${response.status}`);
                    setLoading(false);
                    return;
                }
                const result = await response.json();
                setData(result);
            } catch (err) {
                console.error('Fetch error:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        void fetchData();
    }, []);

    const openModal = (post) => {
        setSelectedPost(post);
    };

    const closeModal = () => {
        setSelectedPost(null);
    };


    const filteredData = data.filter((item) => {
        if (!searchQuery) return true;

        const query = searchQuery.toLowerCase();
        return (
            item.title.toLowerCase().includes(query) ||
            item.text.toLowerCase().includes(query) ||
            item.tags.toLowerCase().includes(query) ||
            item.autor.toLowerCase().includes(query)
        );
    });

    if (loading) return <div className="loading">Loading...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <>
            <main className="main">
                <div className="archive">
                    {filteredData.map((item, index) => {
                        return (
                            <div
                                key={index}
                                className="archiveItem"
                                onClick={() => openModal(item)}
                            >
                                <img
                                    src={item.img}
                                    srcSet={`${item.img} 1x, ${item.img_2x} 2x`}
                                    alt={item.title}
                                />
                                <span className="tags">{item.tags}</span>
                                <h3>{item.title}</h3>
                                <div className="meta">
                                    <span className="autor">{item.autor}</span>
                                    <span className="dating"> • {item.date} • {item.views}</span>
                                </div>
                                <span className="text">{item.text}</span>
                            </div>
                        );
                    })}
                </div>
            </main>

            {selectedPost && (
                <div className="modal" onClick={closeModal}>
                    <div className="modalContent" onClick={(e) => e.stopPropagation()}>
                        <button className="modalClose" onClick={closeModal}>
                          X
                        </button>



                        <div className="modalBody">

                            <h2>{selectedPost.title}</h2>
                            <div className="meta">
                                <span className="dating"> • {selectedPost.date} • {selectedPost.views}</span>
                            </div>
                            <p className="modalText">{selectedPost.text}</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Main;