from pathlib import Path

# БАЗОВА ДИРЕКТОРІЯ ПРОЄКТУ
BASE_DIR = Path(__file__).resolve().parent.parent

# СТАТИЧНІ ФАЙЛИ
STATIC_URL = '/static/'
STATICFILES_DIRS = [BASE_DIR / 'static']
STATIC_ROOT = BASE_DIR / 'staticfiles'

# МЕДІА (зображення користувачів)
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'