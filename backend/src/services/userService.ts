import bcrypt from 'bcryptjs';

export const userService = {
  async hashPassword(password: string): Promise<string> {
    try {
      const salt = await bcrypt.genSalt(10);
      return await bcrypt.hash(password, salt);
    } catch (err) {
      throw new Error('Error hashing password');
    }
  },

  async comparePassword(candidatePassword: string, hashedPassword: string): Promise<boolean> {
    try {
      return await bcrypt.compare(candidatePassword, hashedPassword);
    } catch (err) {
      throw new Error('Error comparing passwords');
    }
  }
};
