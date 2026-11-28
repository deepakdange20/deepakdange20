export const demoUser = {
  username: process.env.ORANGEHRM_USERNAME ?? 'Admin',
  password: process.env.ORANGEHRM_PASSWORD ?? 'admin123',
};

export const invalidUser = {
  username: 'invalid-user',
  password: 'invalid-password',
};
