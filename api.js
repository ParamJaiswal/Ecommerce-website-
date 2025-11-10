class APIService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.simulateMode = API_CONFIG.SIMULATE_API;
  }

  async request(endpoint, options = {}) {
    if (this.simulateMode) {
      return this.simulateRequest(endpoint, options);
    }

    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    const token = authManager.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return this.request(url, { method: 'GET' });
  }

  async post(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async put(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }

  async simulateRequest(endpoint, options = {}) {
    await new Promise(resolve => setTimeout(resolve, 300));

    const method = options.method || 'GET';
    const body = options.body ? JSON.parse(options.body) : null;

    if (endpoint === API_CONFIG.ENDPOINTS.LOGIN) {
      return this.simulateLogin(body);
    }
    
    if (endpoint === API_CONFIG.ENDPOINTS.REGISTER) {
      return this.simulateRegister(body);
    }

    if (endpoint === API_CONFIG.ENDPOINTS.LOGOUT) {
      return { success: true, message: 'Logged out successfully' };
    }

    if (endpoint === API_CONFIG.ENDPOINTS.ME) {
      return this.simulateGetProfile();
    }

    if (endpoint.startsWith('/products')) {
      return this.simulateProductsRequest(endpoint, method, body);
    }

    if (endpoint.startsWith('/cart')) {
      return this.simulateCartRequest(endpoint, method, body);
    }

    if (endpoint.startsWith('/orders')) {
      return { success: true, data: [], message: 'Orders retrieved' };
    }

    return {
      success: true,
      data: null,
      message: 'Simulated API response'
    };
  }

  simulateLogin(credentials) {
    const { email, password } = credentials;
    const validUsers = [
      {
        email: 'user@example.com',
        password: 'user123',
        user: {
          id: '1',
          name: 'Test User',
          email: 'user@example.com',
          role: 'user'
        }
      },
      {
        email: 'admin@example.com',
        password: 'admin123',
        user: {
          id: '2',
          name: 'Admin User',
          email: 'admin@example.com',
          role: 'admin'
        }
      }
    ];

    const validUser = validUsers.find(u => u.email === email && u.password === password);

    if (validUser) {
      return {
        success: true,
        data: {
          user: validUser.user,
          token: 'simulated_jwt_token_' + Date.now(),
          refreshToken: 'simulated_refresh_token_' + Date.now()
        },
        message: 'Login successful'
      };
    }

    return {
      success: false,
      message: 'Invalid email or password'
    };
  }

  simulateRegister(userData) {
    const { name, email, password } = userData;

    if (!name || !email || !password) {
      return {
        success: false,
        message: 'All fields are required'
      };
    }

    return {
      success: true,
      data: {
        user: {
          id: 'new_user_' + Date.now(),
          name,
          email,
          role: 'user'
        },
        token: 'simulated_jwt_token_' + Date.now(),
        refreshToken: 'simulated_refresh_token_' + Date.now()
      },
      message: 'Registration successful'
    };
  }

  simulateGetProfile() {
    const user = authManager.getCurrentUser();
    
    if (user) {
      return {
        success: true,
        data: user,
        message: 'Profile retrieved'
      };
    }

    return {
      success: false,
      message: 'Not authenticated'
    };
  }

  simulateProductsRequest(endpoint, method, body) {
    return {
      success: true,
      data: window.productsData || [],
      message: 'Products retrieved'
    };
  }

  simulateCartRequest(endpoint, method, body) {
    if (endpoint === API_CONFIG.ENDPOINTS.ADD_TO_CART) {
      return {
        success: true,
        data: body,
        message: 'Item added to cart'
      };
    }

    return {
      success: true,
      data: [],
      message: 'Cart operation successful'
    };
  }
}

const apiService = new APIService();