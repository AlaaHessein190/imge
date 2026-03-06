import type { PublishPayload } from '../types';

export const mediaService = {

  /**
   * Upload image + payload to Django backend
   */
  publishImage: async (imageFile: File, payload: PublishPayload) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    formData.append('payload', JSON.stringify(payload));

    const response = await fetch("/api/media/publish/", {
      method: 'POST',
      body: formData, 
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Upload failed: ${response.status} ${message}`);
    }

    return await response.json();
  },

  /**
   * Update existing image metadata
   */
  updateImage: async (id: string, payload: Partial<PublishPayload>) => {
    const response = await fetch(`/api/media/publish/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Update failed: ${response.status} ${message}`);
    }

    return await response.json();
  },
};