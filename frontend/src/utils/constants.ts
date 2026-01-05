// =============================================================================
// Application Constants
// =============================================================================

// API Configuration
export const API_BASE_URL = 'http://localhost:3000';

// Message limits
export const MESSAGE_MAX_LENGTH = 4000;
export const MESSAGE_MIN_LENGTH = 1;

// UI Constants
export const SIDEBAR_WIDTH = 280;
export const SIDEBAR_WIDTH_COLLAPSED = 64;
export const HEADER_HEIGHT = 56;

// Animation durations (in milliseconds)
export const ANIMATION_DURATION_FAST = 150;
export const ANIMATION_DURATION_BASE = 200;
export const ANIMATION_DURATION_SLOW = 300;

// Toast durations
export const TOAST_DURATION_SHORT = 3000;
export const TOAST_DURATION_DEFAULT = 4000;
export const TOAST_DURATION_LONG = 6000;

// Debounce delays
export const DEBOUNCE_DELAY_SHORT = 150;
export const DEBOUNCE_DELAY_DEFAULT = 300;
export const DEBOUNCE_DELAY_LONG = 500;

// Retry configuration
export const MAX_RETRY_ATTEMPTS = 3;
export const RETRY_DELAY_BASE = 1000;

// Session configuration
export const SESSION_TIMEOUT_WARNING = 5 * 60 * 1000; // 5 minutes before timeout
export const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

// Keyboard shortcuts
export const KEYBOARD_SHORTCUTS = {
  NEW_CONVERSATION: { key: 'n', ctrl: true, description: 'New conversation' },
  CLOSE_CONVERSATION: { key: 'Escape', description: 'Close conversation' },
  FOCUS_INPUT: { key: '/', ctrl: true, description: 'Focus message input' },
  SEND_MESSAGE: { key: 'Enter', description: 'Send message' },
  NEW_LINE: { key: 'Enter', shift: true, description: 'New line in message' },
} as const;

// Date format options
export const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
};

export const TIME_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
};

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNKNOWN_ERROR: 'An unexpected error occurred.',
  MESSAGE_TOO_LONG: `Message must be ${MESSAGE_MAX_LENGTH} characters or less.`,
  MESSAGE_EMPTY: 'Message cannot be empty.',
  SEND_FAILED: 'Failed to send message.',
  LOAD_FAILED: 'Failed to load conversation.',
  DELETE_FAILED: 'Failed to delete conversation.',
  CREATE_FAILED: 'Failed to create conversation.',
  OFFLINE: 'You are offline. Some features may not work.',
  RATE_LIMITED: 'Too many requests. Please wait before trying again.',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  MESSAGE_SENT: 'Message sent successfully.',
  CONVERSATION_CREATED: 'New conversation created.',
  CONVERSATION_DELETED: 'Conversation deleted.',
  BACK_ONLINE: 'Back online.',
} as const;
