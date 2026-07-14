import initialDb from './db.json';

// Initialize the database in LocalStorage
export const initDatabase = () => {
  if (!localStorage.getItem('restaurant_menu')) {
    localStorage.setItem('restaurant_menu', JSON.stringify(initialDb.menu));
  }
  if (!localStorage.getItem('restaurant_users')) {
    // Add a default user for testing
    const defaultUser = {
      id: 'usr_1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('restaurant_users', JSON.stringify([defaultUser]));
  }
  if (!localStorage.getItem('restaurant_orders')) {
    localStorage.setItem('restaurant_orders', JSON.stringify([]));
  }
};

// Menu functions
export const getMenu = () => {
  initDatabase();
  return JSON.parse(localStorage.getItem('restaurant_menu'));
};

// User authentication functions
export const getUsers = () => {
  initDatabase();
  return JSON.parse(localStorage.getItem('restaurant_users')) || [];
};

export const registerUser = (name, email, password) => {
  const users = getUsers();
  const emailExists = users.some(user => user.email.toLowerCase() === email.toLowerCase());
  
  if (emailExists) {
    throw new Error('This email is already registered.');
  }

  const newUser = {
    id: 'usr_' + Date.now(),
    name,
    email: email.toLowerCase(),
    password, // Plain text for simplicity of mock db, but in real apps we hash this
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem('restaurant_users', JSON.stringify(users));
  
  // Auto-login the registered user
  const { password: _, ...userWithoutPassword } = newUser;
  setCurrentUser(userWithoutPassword);
  return userWithoutPassword;
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    throw new Error('Invalid email or password.');
  }

  const { password: _, ...userWithoutPassword } = user;
  setCurrentUser(userWithoutPassword);
  return userWithoutPassword;
};

// Current Session management
export const getCurrentUser = () => {
  const user = localStorage.getItem('restaurant_current_user');
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user) => {
  if (user) {
    localStorage.setItem('restaurant_current_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('restaurant_current_user');
  }
};

export const logoutUser = () => {
  localStorage.removeItem('restaurant_current_user');
};

// Orders functions
export const getOrders = (userId) => {
  initDatabase();
  const allOrders = JSON.parse(localStorage.getItem('restaurant_orders')) || [];
  return allOrders.filter(order => order.userId === userId);
};

export const createOrder = (userId, items, total, address, paymentMethod = 'Cash on Delivery') => {
  initDatabase();
  const allOrders = JSON.parse(localStorage.getItem('restaurant_orders')) || [];
  
  const newOrder = {
    id: 'ord_' + Date.now(),
    userId,
    items,
    total,
    address,
    paymentMethod,
    status: 'Preparing', // Preparing, Out for Delivery, Delivered
    createdAt: new Date().toISOString()
  };

  allOrders.unshift(newOrder); // Add to the top of list
  localStorage.setItem('restaurant_orders', JSON.stringify(allOrders));
  return newOrder;
};
