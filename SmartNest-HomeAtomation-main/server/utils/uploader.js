const fs = require('fs');
const path = require('path');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

/**
 * Uploads a file buffer to Cloudinary or falls back to local storage.
 * @param {Object} file - The file object from Multer (file.buffer, file.originalname, etc.)
 * @returns {Promise<string>} - The URL of the uploaded image
 */
const uploadImage = async (file) => {
  if (!file || !file.buffer) {
    throw new Error('No file buffer provided');
  }

  if (isCloudinaryConfigured) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: 'smartnest' },
        (error, result) => {
          if (error) {
            console.error('Cloudinary upload error:', error);
            // If Cloudinary fails during runtime, attempt local fallback
            try {
              const localPath = uploadToLocal(file);
              resolve(localPath);
            } catch (localErr) {
              reject(new Error('Cloudinary failed and local fallback failed: ' + localErr.message));
            }
          } else {
            resolve(result.secure_url);
          }
        }
      );
      uploadStream.end(file.buffer);
    });
  } else {
    // Local fallback
    return uploadToLocal(file);
  }
};

/**
 * Helper to write buffer to local public directory.
 */
const uploadToLocal = (file) => {
  const uploadsDir = path.join(__dirname, '..', 'public', 'uploads');
  
  // Ensure uploads directory exists
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const fileExt = path.extname(file.originalname) || '.jpg';
  const fileName = `${Date.now()}-${Math.round(Math.random() * 1E9)}${fileExt}`;
  const filePath = path.join(uploadsDir, fileName);

  fs.writeFileSync(filePath, file.buffer);
  
  // Return the public route path
  return `/uploads/${fileName}`;
};

module.exports = {
  uploadImage
};
