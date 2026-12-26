import { useState } from 'react';

export function useProfileImage() {
  const [isHoveredProfile, setIsHoveredProfile] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState('/avatar.png');

  const handleProfileClick = () => {
    // Only cycle on touch devices
    if (!window.matchMedia('(pointer: coarse)').matches) return;

    if (!isHoveredProfile) {
      setIsHoveredProfile(true);
      setAvatarUrl('/avatar.png');
    } else if (avatarUrl === '/avatar.png') {
      setAvatarUrl('/pixelated avatar.png');
    } else {
      setIsHoveredProfile(false);
    }
  };

  const handleMouseEnter = () => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setIsHoveredProfile(true);
    const options = ['/avatar.png', '/pixelated avatar.png'];
    let next = options[Math.floor(Math.random() * options.length)];
    while (next === avatarUrl) {
      next = options[Math.floor(Math.random() * options.length)];
    }
    setAvatarUrl(next);
  };

  const handleMouseLeave = () => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setIsHoveredProfile(false);
  };

  return {
    isHoveredProfile,
    avatarUrl,
    handleProfileClick,
    handleMouseEnter,
    handleMouseLeave,
  };
}
