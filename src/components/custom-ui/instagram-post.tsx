import React from 'react';

interface InstagramPostProps {
  userAvatar?: string;
  image: string;
  caption?: string;
  likes?: number;
  timestamp?: string;
}
const postId = 'DODvshLDMZh'; // Replace with your desired Instagram post ID

export const InstagramPost: React.FC<InstagramPostProps> = ({
  userAvatar,
  image,
  caption,
  likes = 0,
  timestamp,
}) => {
  return (
    <div className="w-full mx-auto rounded-lg h-full ">
      <iframe
        src={`https://www.instagram.com/p/${postId}/embed/captioned/`}
        className=" border-none w-[calc(100%+18px)] h-full animate-in fade-in duration-700 ease-out"
        frameBorder="0"
        scrolling="yes"
      ></iframe>
    </div>
  );
};
