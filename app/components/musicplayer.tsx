"use client";
import React, { memo, RefObject, useEffect, useState } from "react";
import ReactPlayer from "react-player";

export interface SONG_METADATA {
  isPlaying: boolean;
  currentSongProgress: number | undefined;
  currentSongDuration: number | undefined;
  currentSongProgressINsecond: number | undefined;
}

export default function CurrentDuration({
  playerRef
}: {
  playerRef: RefObject<ReactPlayer | null>;
}) {
  const [songDuration, setSongDuration] = useState<number | undefined>(0);
  const [durationPlayed, setDurationPlayed] = useState<number | undefined>(0);

  useEffect(() => {
    
      setSongDuration(playerRef.current.getDuration());
      setDurationPlayed(playerRef.current.getCurrentTime());
    
  }, [playerRef.current?.getCurrentTime()]);

  const getFull = () => {
    if(songDuration && durationPlayed){
      const totalSM = new Intl.NumberFormat("en-US", {
        minimumIntegerDigits: 1,
      }).format(Math.floor(songDuration / 60));
      const totalSS = new Intl.NumberFormat("en-US", {
        minimumIntegerDigits: 2,
      }).format(Math.floor(songDuration % 60));
  
      const minutes = new Intl.NumberFormat("en-US", {
        minimumIntegerDigits: 1,
      }).format(Math.floor(durationPlayed / 60));
  
      const seconds = new Intl.NumberFormat("en-US", {
        minimumIntegerDigits: 2,
      }).format(Math.floor(durationPlayed % 60));
      return `${minutes}:${seconds} / ${totalSM}:${totalSS}`;
    }
    return `0:00 / 0:00`;
  };
  return <>{getFull()}</>;
}