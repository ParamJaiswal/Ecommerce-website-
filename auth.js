class AuthManager {
  constructor() {
    this.currentUser = null;
    this.token = null;
    this.refreshToken = null;
    this.init();
  }

  init() {
    if (window.authStorage) {
      try {
        const authData = JSON.parse(window.authStorage);
        this.currentUser = authData.user;
        this.token = authData.token;
        this.refreshToken = authData.refreshToken;
      } catch (e) {
        console.log('No stored auth data');
      }
    }
    this.updateAuthUI();
  }

  async login(email, password) {
    try {
      const response = await apiService.post(API_CONFIG.ENDPOINTS.LOGIN, {
        email,
        password
      });

      if (response.success) {
        this.currentUser = response.data.user;
        this.token = response.data.token;
        this.refreshToken = response.data.refreshToken;
        this.saveAuthData();
        this.updateAuthUI();
        
        return { success: true, user: this.currentUser };
      }
      
      return { success: false, message: response.message };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async register(name, email, password) {
    try {
      const response = await apiService.post(API_CONFIG.ENDPOINTS.REGISTER, {
        name,
        email,
        password
      });

      if (response.success) {
        this.currentUser = response.data.user;
        this.token = response.data.token;
        this.refreshToken = response.data.refreshToken;
        
        this.saveAuthData();
        this.updateAuthUI();
        
        return { success: true, user: this.currentUser };
      }
      
      return { success: false, message: response.message };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async logout() {
    try {
      if (this.token) {
        await apiService.post(API_CONFIG.ENDPOINTS.LOGOUT);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.currentUser = null;
      this.token = null;
      this.refreshToken = null;
      delete window.authStorage;
      this.updateAuthUI();
    }
  }

  async getProfile() {
    if (!this.isAuthenticated()) {
      return null;
    }

    try {
      const response = await apiService.get(API_CONFIG.ENDPOINTS.ME);
      if (response.success) {
        this.currentUser = response.data;
        this.saveAuthData();
        return response.data;
      }
    } catch (error) {
      console.error('Get profile error:', error);
    }
    
    return null;
  }

  isAuthenticated() {
    return this.token !== null && this.currentUser !== null;
  }

  getToken() {
    return this.token;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  saveAuthData() {
    const authData = {
      user: this.currentUser,
      token: this.token,
      refreshToken: this.refreshToken
    };
    window.authStorage = JSON.stringify(authData);
  }

  updateAuthUI() {
    const userBtn = document.getElementById('userBtn');
    const userStatusBanner = document.getElementById('userStatusBanner');
    
    if (this.isAuthenticated()) {
      if (userBtn) {
        userBtn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        `;
        userBtn.style.background = 'var(--color-bg-3)';
      }
      if (userStatusBanner) {
        userStatusBanner.textContent = `Welcome, ${this.currentUser.name}!`;
        userStatusBanner.classList.add('active');
        
        setTimeout(() => {
          userStatusBanner.classList.remove('active');
        }, 5000);
      }
    } else {
      if (userBtn) {
        userBtn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        `;
        userBtn.style.background = '';
      }
    }
  }
}

const authManager = new AuthManager();