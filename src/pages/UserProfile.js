// src/pages/UserProfile.js
import { useParams } from 'react-router-dom';

const UserProfile = () => {
  const { id } = useParams(); // Captura o ID da URL

  return (
    <div>
      <h1>Perfil do Usuário</h1>
      <p>Visualizando dados do usuário com ID: <strong>{id}</strong></p>
    </div>
  );
};

export default UserProfile;