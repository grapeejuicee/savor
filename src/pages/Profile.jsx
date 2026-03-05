import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const Profile = ({ user }) => {
  const navigate = useNavigate();
  const { userId } = useParams();

  const defaultUsers = [
    { id: 1, name: 'Nate', bio: 'Farm worker and friend.' },
    { id: 2, name: 'Isobel', bio: 'Housekeeper and caretaker.' },
    { id: 3, name: 'Raian', bio: 'Main character of the story.' },
  ];

  const profileUser = user || defaultUsers.find(u => u.id === parseInt(userId));

  if (!profileUser) {
    return <p>User not found.</p>;
  }

  const handleMessageClick = () => {
    navigate(`/chat/${profileUser.id}`);
  };

  return (
    <div className="profile-page">
      <h2>{profileUser.name}</h2>
      <p>{profileUser.bio}</p>
      <button onClick={handleMessageClick}>Message</button>
    </div>
  );
};

export default Profile;
