# gems/models.py

from django.db import models

class Gemstone(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    carats = models.DecimalField(max_digits=6, decimal_places=2)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to='gems/')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name