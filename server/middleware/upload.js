const cloudinary = require('cloudinary').v2;
const { Readable } = require('stream');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload a buffer directly to Cloudinary (no temp files)
 * Returns the secure URL
 */
function uploadToCloudinary(buffer, folder = 'bama-choir') {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [
          { width: 1200, crop: 'limit', quality: 'auto', fetch_format: 'auto' }
        ],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    Readable.from(buffer).pipe(stream);
  });
}

/**
 * Delete an image from Cloudinary by its public_id
 * (extracted from the URL)
 */
async function deleteFromCloudinary(imageUrl) {
  try {
    // Extract public_id from URL: .../bama-choir/filename.jpg → bama-choir/filename
    const parts   = imageUrl.split('/');
    const file    = parts[parts.length - 1].split('.')[0];
    const folder  = parts[parts.length - 2];
    const publicId = `${folder}/${file}`;
    await cloudinary.uploader.destroy(publicId);
  } catch {
    // Non-fatal — image may already be gone
  }
}

module.exports = { uploadToCloudinary, deleteFromCloudinary };
