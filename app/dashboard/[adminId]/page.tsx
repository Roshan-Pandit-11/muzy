"use client"
// import { NowPlayingMusicPlayer } from '@/app/components/musicplayer';
import axios from 'axios';
import { useParams } from 'next/navigation';
import React, { useEffect, useRef, useState , RefObject} from 'react';
import  ReactPlayer from "react-player"
import { ReactPlayerProps } from 'react-player/types';
import youtubesearchapi from "youtube-search-api" ;

const NowPlayingMusicPlayer = ({currentStream} : any) => {
  const playerRef = useRef<ReactPlayer | null>(null);
  const [playsong , setplaysong] = useState(true) ;
  const [loading , setloading] = useState(false) ;
  const [duration , setDuration] = useState(null) ;
  const [progress , setProgress] = useState({played : 0 , playedSeconds : 0}) ;

  // const [songDuration , setSongDUration] = useState<number | null>(playerRef.current.getDuration())

  function handleloading (load : boolean) {
    setloading(load) ;
  }

  async function deleteStream (id : string) {
    const response = await axios.delete(`/api/streams/delete/${id}` , {
      data : {id} ,
      withCredentials : true 
    })
    console.log(response.data) ;
  }

  useEffect(() => {
    if (currentStream){
      
    }
  }, [currentStream])

  return (
    <div className="border-2 bg-gray-800/80 p-5 rounded-xl shadow-2xl flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
      <div className='hidden'>
          {currentStream ? 
          <ReactPlayer
          ref={playerRef}
           src={currentStream.url}
           controls={true}
            autoPlay={true}
            playing={playsong}
            onWaiting={() => handleloading(true)}
            onPlaying={() => handleloading(false)}
            onEnded={() => deleteStream(currentStream.id)}
          /> : null}
      </div>
      <div className='w-full flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6'>
        <img
        src={currentStream ? currentStream.largeImg : "https://placehold.co/150x150/7c3aed/white?text=Music"} // Placeholder for album art
        alt="Album Art"
        className="w-30 rounded-full h-30 sm:w-36 sm:h-36 shadow-md flex-shrink-0"
      />

      <div className="flex flex-col justify-between w-full text-center sm:text-left">
        <div>
          <h3 className="text-2xl font-bold truncate">
            Ambient Space Music
          </h3>
          <p className="text-lg text-indigo-300">Space Music</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full mt-4">
          <div className="h-2 bg-gray-700 rounded-full">
            <div
              className="h-2 bg-indigo-500 rounded-full"
              style={{ width: '40%' }} // Example progress
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>1:25</span>
            <span>3:40</span>
          </div>
        </div>

        {/* Player Controls */}
        <div className=" flex items-center justify-between mt-4 px-4">
  {/* LEFT BUTTON GROUP */}
  <div className="flex items-center space-x-6">
    <button className="text-gray-400 hover:text-white" title="Previous">
      <svg
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M8.445 14.832A1 1 0 0010 14V6a1 1 0 00-1.555-.832L4 8.685V6a1 1 0 00-2 0v8a1 1 0 002 0v-2.685l4.445 3.517zM11 6a1 1 0 011.555-.832l4.445 3.517v-2.685a1 1 0 012 0v8a1 1 0 01-2 0v-2.685l-4.445 3.517A1 1 0 0111 14V6z" />
      </svg>
    </button>

    <button
    onClick={() => setplaysong(!playsong)}
      className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-indigo-700 hover:bg-gray-200 shadow-lg "
      title="Pause"
    >
      <svg
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 00-1 1v2a1 1 0 001 1h1a1 1 0 001-1V9a1 1 0 00-1-1H7zm5 0a1 1 0 00-1 1v2a1 1 0 001 1h1a1 1 0 001-1V9a1 1 0 00-1-1h-1z"
          clipRule="evenodd"
        />
      </svg>
    </button>

    <button className="text-gray-400 hover:text-white" title="Next">
      <svg
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L9 11.315V14a1 1 0 002 0V6a1 1 0 00-2 0v2.685L4.555 5.168zM17 6a1 1 0 00-1.555-.832l-4.445 3.517v-2.685a1 1 0 00-2 0v8a1 1 0 002 0v-2.685l4.445 3.517A1 1 0 0017 14V6z" />
      </svg>
    </button>
  </div>

  {/* RIGHT SIDE: PLAY NEXT BUTTON */}
  <button
  onClick={() => deleteStream(currentStream.id)}
   className="px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 duration-150 shadow-md">
    Play Next
  </button>
</div>

      </div>
      </div>
      {/* Album Art */}
      

    </div>
  );
};
// --- (2) Sub-Component: Song Queue Item (UI Only) ---

const SongQueueItemUI = ({
  title,
  channel,
  thumbnail,
  upvotes,
  downvotes,
  addedBy,
  streamId ,
  adminId
}: {
  title: string;
  channel: string;
  thumbnail: string;
  upvotes: number;
  downvotes: number;
  addedBy: string;
  streamId : string;
  adminId  : string
}) => {

  async function incUpvote () {
    const response = await axios.post(`/api/upVotes/${adminId}` , {
      streamId 
    } , {
      withCredentials : true
    }) ;
    console.log(response) ;
  }

  async function incDownvote () {
    const response = await axios.post(`/api/downVotes/${adminId}` , {
      streamId 
    } , {
      withCredentials : true
    }) ;
    console.log(response) ;
  }

  return (
    <li className="flex items-center space-x-3 p-3 bg-gray-700/50 hover:bg-gray-700/80 rounded-lg transition-colors duration-200">
      {/* Thumbnail */}
      <img
        src={thumbnail}
        alt={title}
        className="w-16 h-12 object-cover rounded-md flex-shrink-0"
      />

      {/* Song Info */}
      <div className="flex-grow overflow-hidden">
        <h4 className="font-semibold truncate" title={title}>
          {title}
        </h4>
        <p className="text-sm text-gray-400 truncate">{channel}</p>
        <p className="text-xs text-gray-500">Added by {addedBy}</p>
      </div>

      {/* Vote Controls (UI Only) */}
      <div className="flex space-x-3 text-sm flex-shrink-0">
        <div onClick={() => incUpvote()} className=" cursor-pointer flex items-center space-x-1 text-green-400">
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
          <span className="font-bold">{upvotes}</span>
        </div>
        <div onClick={() => incDownvote()} className=" cursor-pointer flex items-center space-x-1 text-red-400">
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
          <span className="font-bold">{downvotes}</span>
        </div>
      </div>
    </li>
  );
};

// --- (3) Main Component: StreamMusicQueueUI ---

const StreamMusicQueueUI = () => {
  
  const [currntStreams , setCurrentStreams] = useState([]) ;
  console.log(currntStreams) ;
  const [youtubeLink , setyoutubelink] = useState("") ;
  const [loading , setloading] = useState(false) ;
  const {adminId} =  useParams() ;

  async function addtoqueue() {
    setloading(true) ;
    const response = await axios.post(`/api/streams/${adminId}` , {
      url : youtubeLink 
    } , {
      withCredentials : true
    }) ;
    if (response.statusText == "OK"){
      setyoutubelink("") ;
      setloading(false) ;
    }
  } ;

  function areStreamsEqual(a = [], b = []) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i].id !== b[i].id) return false;
    // compare upvotes/downvotes because those change UI order or badges
    if ((a[i]._count?.upvotes ?? 0) !== (b[i]._count?.upvotes ?? 0)) return false;
    if ((a[i]._count?.downvotes ?? 0) !== (b[i]._count?.downvotes ?? 0)) return false;
  }
  return true;
}

  async function getStreams () {
    const response = await axios.get(`/api/streams/my/${adminId}` , {
      withCredentials : true
    }) ;
    console.log(response) ;
    const streams = response.data.streams ;
    const sortedStreams = streams.sort((a : any, b : any) => {
      const counta = a._count.upvotes - a._count.downvotes ;
      const countb =  b._count.upvotes - b._count.downvotes ;
      return  countb-counta ;
    }) ;
    console.log(sortedStreams) ;
    setCurrentStreams(prev => {
    if (areStreamsEqual(prev, sortedStreams)) return prev; // no change -> keep previous
    return sortedStreams;
  });
  } ;

   function sharestream() {
    navigator.clipboard.writeText(window.location.href) ;
    alert("Shared Link has Copied") ;
  }

  let timeout : any ;
  async function searchsong(value: string) {
  clearTimeout(timeout);
  timeout = setTimeout(async () => {
    const songlist = await youtubesearchapi.GetListByKeyword(value, false, 5);
    console.log(songlist);
  }, 400); 
}

  useEffect(() => {
    getStreams() ;
    const interval = setInterval(() => {
      getStreams() ;
    }, 5000);
    return () => clearInterval(interval) ;
  } , []) ;

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-900 via-indigo-900 to-gray-900 text-white">
      <main className="container mx-auto px-4 py-8 flex-grow">
        <div className="flex flex-col lg:flex-row lg:space-x-8">
          {/* Left Column: Player + Submission */}
          <div className="lg:w-7/12 flex-shrink-0">
            {/* 3.1: Now Playing Music Player */}
            <section className="mb-8">
             <div className='flex justify-between'>
               <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
                Now Playing
              </h2>
              <button
             title="Share current stream"
             onClick={() => sharestream()}
           className="inline-flex items-center gap-3 px-4 py-2 rounded-full text-sm font-semibold
             bg-gradient-to-r from-gray-200/10 to-white/5 backdrop-blur-sm border border-white/10
             text-white shadow-md hover:scale-105 active:scale-100 transform transition
             hover:from-gray-100/10 hover:to-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
>
             <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
               <path strokeLinecap="round" strokeLinejoin="round" d="M4 12v2a2 2 0 0 0 2 2h3" />
               <path strokeLinecap="round" strokeLinejoin="round" d="M16 8h2a2 2 0 0 1 2 2v6" />
               <path strokeLinecap="round" strokeLinejoin="round" d="M15 8l-6 8" />
           </svg>
           <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-green-400">
            Share
          </span>
            </button>

             </div>
              <NowPlayingMusicPlayer currentStream={currntStreams[0]}/>
            </section>

            {/* 3.2: Song Submission */}
            <section>
              <h2 className="text-3xl font-bold mb-4">Add Your Song</h2>
              <div className="bg-gray-800/60 p-6 rounded-xl shadow-lg">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={youtubeLink}
                    onChange={(e) => setyoutubelink(e.target.value)}
                    placeholder="Paste a YouTube link..."
                    className="flex-grow bg-gray-700 text-white border-2 border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                     // UI-only, no input
                  />
                  <button disabled={loading} onClick={() => addtoqueue()} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300">
                    {loading ? "Adding..." : "Add to queue"}
                  </button>
                </div>

                {/* Example error message */}
                {/* <p className="text-red-400 mt-2">Invalid YouTube link.</p> */}

                {/* Example Video Preview (Static) */}
                {youtubeLink ? (
                   <div className="mt-4 bg-gray-700/80 p-4 rounded-lg flex items-center justify-between">
                      <div className="flex items-center space-x-3 w-full">
                        <iframe
                        src={
                          youtubeLink.includes("watch?v=")
                         ? youtubeLink.replace("watch?v=", "embed/")
                        : youtubeLink.includes("youtu.be/")
                         ? youtubeLink.replace("youtu.be/", "www.youtube.com/embed/")
                         : youtubeLink
                       }
                           width="100%"
                          height="315"
                            className="rounded-lg w-full"
                             allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen 
                            
                        ></iframe>
                      </div>
                   </div>
                  ) : null}

                
              </div>

            </section>
          </div>

          {/* Right Column: Upcoming Queue */}
          <div className="lg:w-5/12 mt-12 lg:mt-0">
            <h2 className="text-3xl font-bold mb-4">Upcoming Queue</h2>
            <div className="bg-gray-800/60 rounded-xl shadow-lg p-4 max-h-[80vh] overflow-y-auto">
              <ul className="space-y-3">
                {/* Hardcoded queue items */}
                { currntStreams.length > 1 ? currntStreams.slice(1).map((stream) => (<SongQueueItemUI
                key={stream.id}
                  streamId={stream.id}
                  adminId={stream.adminId}
                  title={stream.title}
                  channel="NoCopyrightSounds"
                  thumbnail={stream.smallImg}
                  upvotes={stream._count.upvotes}
                  downvotes={stream._count.downvotes}
                  addedBy="User123"
                />)) : <div className='text-2xl text-red-400 font-serif'>No Songs yet</div>}
              </ul>

              {/* Empty queue example */}
              {/* <p className="text-gray-400 text-center py-4">
                  The queue is empty. Add a song!
                </p> */}
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full p-6 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} Your Stream. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default StreamMusicQueueUI;