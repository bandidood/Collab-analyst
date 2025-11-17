/**
 * Validation utilities for user inputs
 * These functions help ensure data integrity and security
 */

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false;

  // RFC 5322 compliant email regex (simplified)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - { isValid: boolean, errors: string[] }
 */
export const validatePassword = (password) => {
  const errors = [];

  if (!password || typeof password !== 'string') {
    return { isValid: false, errors: ['Le mot de passe est requis'] };
  }

  if (password.length < 8) {
    errors.push('Le mot de passe doit contenir au moins 8 caractères');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins une lettre majuscule');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins une lettre minuscule');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins un chiffre');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Sanitize string input to prevent XSS
 * @param {string} input - Input string to sanitize
 * @returns {string} - Sanitized string
 */
export const sanitizeString = (input) => {
  if (!input || typeof input !== 'string') return '';

  return input
    .trim()
    .replace(/[<>]/g, '') // Remove < and > to prevent basic XSS
    .substring(0, 1000); // Limit length
};

/**
 * Validate project name
 * @param {string} name - Project name to validate
 * @returns {object} - { isValid: boolean, error: string|null }
 */
export const validateProjectName = (name) => {
  if (!name || typeof name !== 'string') {
    return { isValid: false, error: 'Le nom du projet est requis' };
  }

  const sanitized = sanitizeString(name);

  if (sanitized.length < 3) {
    return { isValid: false, error: 'Le nom du projet doit contenir au moins 3 caractères' };
  }

  if (sanitized.length > 100) {
    return { isValid: false, error: 'Le nom du projet ne peut pas dépasser 100 caractères' };
  }

  return { isValid: true, error: null };
};

/**
 * Validate project description
 * @param {string} description - Project description to validate
 * @returns {object} - { isValid: boolean, error: string|null }
 */
export const validateProjectDescription = (description) => {
  if (!description) {
    return { isValid: true, error: null }; // Description is optional
  }

  if (typeof description !== 'string') {
    return { isValid: false, error: 'La description doit être une chaîne de caractères' };
  }

  const sanitized = sanitizeString(description);

  if (sanitized.length > 500) {
    return { isValid: false, error: 'La description ne peut pas dépasser 500 caractères' };
  }

  return { isValid: true, error: null };
};

/**
 * Validate file size
 * @param {File} file - File to validate
 * @param {number} maxSizeMB - Maximum file size in MB
 * @returns {object} - { isValid: boolean, error: string|null }
 */
export const validateFileSize = (file, maxSizeMB = 10) => {
  if (!file) {
    return { isValid: false, error: 'Aucun fichier sélectionné' };
  }

  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  if (file.size > maxSizeBytes) {
    return {
      isValid: false,
      error: `Le fichier ne peut pas dépasser ${maxSizeMB}MB`
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate file type
 * @param {File} file - File to validate
 * @param {string[]} allowedTypes - Allowed MIME types or extensions
 * @returns {object} - { isValid: boolean, error: string|null }
 */
export const validateFileType = (file, allowedTypes = ['.csv', '.json']) => {
  if (!file) {
    return { isValid: false, error: 'Aucun fichier sélectionné' };
  }

  const fileName = file.name.toLowerCase();
  const isAllowed = allowedTypes.some(type => {
    if (type.startsWith('.')) {
      return fileName.endsWith(type);
    }
    return file.type === type;
  });

  if (!isAllowed) {
    return {
      isValid: false,
      error: `Type de fichier non autorisé. Types acceptés : ${allowedTypes.join(', ')}`
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate number input
 * @param {any} value - Value to validate as number
 * @param {object} options - { min, max, isRequired }
 * @returns {object} - { isValid: boolean, error: string|null }
 */
export const validateNumber = (value, options = {}) => {
  const { min, max, isRequired = true } = options;

  if (value === null || value === undefined || value === '') {
    if (isRequired) {
      return { isValid: false, error: 'Ce champ est requis' };
    }
    return { isValid: true, error: null };
  }

  const num = Number(value);

  if (isNaN(num)) {
    return { isValid: false, error: 'Veuillez entrer un nombre valide' };
  }

  if (min !== undefined && num < min) {
    return { isValid: false, error: `La valeur doit être au moins ${min}` };
  }

  if (max !== undefined && num > max) {
    return { isValid: false, error: `La valeur ne peut pas dépasser ${max}` };
  }

  return { isValid: true, error: null };
};

/**
 * Validate required field
 * @param {any} value - Value to validate
 * @param {string} fieldName - Name of the field for error message
 * @returns {object} - { isValid: boolean, error: string|null }
 */
export const validateRequired = (value, fieldName = 'Ce champ') => {
  if (value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) {
    return { isValid: false, error: `${fieldName} est requis` };
  }

  return { isValid: true, error: null };
};
