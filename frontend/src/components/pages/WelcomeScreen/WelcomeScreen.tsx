import { motion } from 'framer-motion';
import { MessageSquare, Sparkles, Zap, Shield } from 'lucide-react';
import { Button } from '../../common/Button';
import styles from './WelcomeScreen.module.scss';

export interface WelcomeScreenProps {
  onNewConversation: () => void;
  isLoading?: boolean;
}

const features = [
  {
    icon: <Sparkles size={24} />,
    title: 'AI-Powered',
    description: 'Intelligent responses powered by OpenAI',
  },
  {
    icon: <Zap size={24} />,
    title: 'Fast & Responsive',
    description: 'Real-time chat with instant feedback',
  },
  {
    icon: <Shield size={24} />,
    title: 'Conversation History',
    description: 'Your chats are saved and organized',
  },
];

function WelcomeScreen({
  onNewConversation,
  isLoading = false,
}: WelcomeScreenProps) {
  return (
    <motion.div
      className={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.content}>
        <motion.div
          className={styles.iconWrapper}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
        >
          <MessageSquare size={48} />
        </motion.div>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Welcome to AI Chat
        </motion.h1>

        <motion.p
          className={styles.description}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Start a conversation with our AI assistant. Ask questions, get help,
          or just chat!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            variant="primary"
            size="lg"
            onClick={onNewConversation}
            isLoading={isLoading}
            className={styles.startButton}
          >
            Start New Conversation
          </Button>
        </motion.div>

        <motion.div
          className={styles.features}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className={styles.feature}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default WelcomeScreen;
