# gems/serializers.py

from rest_framework import serializers
from .models import Gemstone

class GemstoneSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(required=True)

    class Meta:
        model = Gemstone
        fields = ['id', 'name', 'description', 'carats', 'price', 'image', 'created_at']
        read_only_fields = ['created_at']