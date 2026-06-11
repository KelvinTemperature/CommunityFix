from .base import *
import os

DEBUG = False

ALLOWED_HOSTS = [os.getenv('ALLOWED_HOSTS', '')]

CORS_ALLOWED_ORIGINS = [
  os.getenv('FRONTEND_URL', ''),
]

# Security
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = 'DENY'

# Static files
STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'