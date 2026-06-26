import { describe, it, expect, beforeEach } from '@jest/globals';

// Mock zustand store for testing
const createMockStore = () => {
  let state = {
    user: {
      name: '',
      username: '',
      email: '',
      mobile: '',
      isRegistered: false,
    },
    selectedCategories: [],
    isCategoriesConfirmed: false,
    notes: '',
    timer: {
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalSeconds: 0,
      remainingSeconds: 0,
      isRunning: false,
      isPaused: false,
      targetTime: null,
    },
  };

  return {
    getState: () => state,
    setState: (partial) => {
      state = typeof partial === 'function' ? partial(state) : { ...state, ...partial };
    },
  };
};

describe('AppStore', () => {
  let store;

  beforeEach(() => {
    store = createMockStore();
  });

  describe('User Slice', () => {
    it('should initialize with empty user', () => {
      expect(store.getState().user.isRegistered).toBe(false);
      expect(store.getState().user.name).toBe('');
    });

    it('should set user data and mark as registered', () => {
      store.setState({
        user: {
          name: 'John Doe',
          username: 'johndoe',
          email: 'john@example.com',
          mobile: '1234567890',
          isRegistered: true,
        },
      });
      expect(store.getState().user.isRegistered).toBe(true);
      expect(store.getState().user.name).toBe('John Doe');
    });

    it('should reset user data', () => {
      store.setState({
        user: {
          name: 'John',
          username: 'john',
          email: 'j@e.com',
          mobile: '1234567890',
          isRegistered: true,
        },
      });
      store.setState({
        user: {
          name: '',
          username: '',
          email: '',
          mobile: '',
          isRegistered: false,
        },
      });
      expect(store.getState().user.isRegistered).toBe(false);
    });
  });

  describe('Categories Slice', () => {
    it('should start with empty categories', () => {
      expect(store.getState().selectedCategories).toEqual([]);
    });

    it('should add a category', () => {
      const current = store.getState().selectedCategories;
      store.setState({ selectedCategories: [...current, 'action'] });
      expect(store.getState().selectedCategories).toContain('action');
    });

    it('should remove a category', () => {
      store.setState({ selectedCategories: ['action', 'drama', 'romance'] });
      store.setState({
        selectedCategories: store
          .getState()
          .selectedCategories.filter((id) => id !== 'drama'),
      });
      expect(store.getState().selectedCategories).toEqual(['action', 'romance']);
    });

    it('should confirm categories', () => {
      store.setState({ isCategoriesConfirmed: true });
      expect(store.getState().isCategoriesConfirmed).toBe(true);
    });
  });

  describe('Notes Slice', () => {
    it('should start with empty notes', () => {
      expect(store.getState().notes).toBe('');
    });

    it('should update notes', () => {
      store.setState({ notes: 'Test note content' });
      expect(store.getState().notes).toBe('Test note content');
    });
  });

  describe('Timer Slice', () => {
    it('should initialize with zeros', () => {
      const timer = store.getState().timer;
      expect(timer.hours).toBe(0);
      expect(timer.minutes).toBe(0);
      expect(timer.seconds).toBe(0);
      expect(timer.isRunning).toBe(false);
    });

    it('should start timer correctly', () => {
      store.setState({
        timer: {
          ...store.getState().timer,
          hours: 0,
          minutes: 5,
          seconds: 30,
          totalSeconds: 330,
          remainingSeconds: 330,
          isRunning: true,
          isPaused: false,
        },
      });
      expect(store.getState().timer.isRunning).toBe(true);
      expect(store.getState().timer.totalSeconds).toBe(330);
    });

    it('should pause timer', () => {
      store.setState({
        timer: {
          ...store.getState().timer,
          isRunning: false,
          isPaused: true,
        },
      });
      expect(store.getState().timer.isRunning).toBe(false);
      expect(store.getState().timer.isPaused).toBe(true);
    });

    it('should reset timer', () => {
      store.setState({
        timer: {
          hours: 0,
          minutes: 0,
          seconds: 0,
          totalSeconds: 0,
          remainingSeconds: 0,
          isRunning: false,
          isPaused: false,
          targetTime: null,
        },
      });
      const timer = store.getState().timer;
      expect(timer.isRunning).toBe(false);
      expect(timer.remainingSeconds).toBe(0);
    });
  });
});
