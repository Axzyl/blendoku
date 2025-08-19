import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createPointerHandler } from '../../utils/inputHandler';
import './Menu.css';

const Menu = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');
  const navigate = useNavigate();

  const difficulties = [
    { key: 'easy', label: 'Easy', description: '4x4 Grid' },
    { key: 'medium', label: 'Medium', description: '6x6 Grid' },
    { key: 'hard', label: 'Hard', description: '8x8 Grid' },
    { key: 'expert', label: 'Expert', description: '10x10 Grid' }
  ];

  const handleDifficultySelect = (difficulty) => {
    setSelectedDifficulty(difficulty);
    // Navigate immediately when difficulty is selected
    navigate('/game', { state: { difficulty: difficulty } });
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

  return (
    <div className="menu-container">
      <motion.div 
        className="menu-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1 
          className="game-title"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Blendoku
        </motion.h1>

        <motion.div 
          className="difficulty-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h2 className="section-title">Select Difficulty</h2>
          <div className="difficulty-buttons">
            {difficulties.map((diff, index) => (
              <motion.button
                key={diff.key}
                className="difficulty-btn"
                data-difficulty={diff.key}
                {...buttonPointers}
                onPointerDown={(event) => {
                  buttonPointers.onPointerDown(event);
                  handleDifficultySelect(diff.key);
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="btn-content">
                  <span className="btn-label">{diff.label}</span>
                  <span className="btn-description">{diff.description}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Menu;