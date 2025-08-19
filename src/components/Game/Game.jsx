import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createPointerHandler } from '../../utils/inputHandler';
import './Game.css';

const Game = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const difficulty = location.state?.difficulty || 'medium';

  const handleBackToMenu = () => {
    navigate('/');
  };

  const buttonPointers = createPointerHandler(
    (event) => {
      event.target.style.transform = 'scale(0.95)';
    },
    null,
    (event) => {
      event.target.style.transform = 'scale(1)';
    }
  );

  const getDifficultyInfo = () => {
    const info = {
      easy: { grid: '4x4', title: 'Easy Mode' },
      medium: { grid: '6x6', title: 'Medium Mode' },
      hard: { grid: '8x8', title: 'Hard Mode' },
      expert: { grid: '10x10', title: 'Expert Mode' }
    };
    return info[difficulty] || info.medium;
  };

  const difficultyInfo = getDifficultyInfo();

  return (
    <div className="game-container">
      <motion.div 
        className="game-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button 
          className="back-btn"
          {...buttonPointers}
          onPointerDown={(event) => {
            buttonPointers.onPointerDown(event);
            handleBackToMenu();
          }}
        >
          ← Back
        </button>
        
        <div className="game-info">
          <h1 className="game-mode-title">{difficultyInfo.title}</h1>
          <span className="grid-info">{difficultyInfo.grid} Grid</span>
        </div>
      </motion.div>

      <motion.div 
        className="game-content"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="game-placeholder">
          <div className="placeholder-content">
            <h2>Game Scene Ready!</h2>
            <p>This is where the Blendoku game will be implemented.</p>
            <div className="feature-list">
              <p>✓ Touch and mouse input support</p>
              <p>✓ Difficulty: {difficultyInfo.title}</p>
              <p>✓ Grid size: {difficultyInfo.grid}</p>
              <p>✓ Responsive design</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Game;