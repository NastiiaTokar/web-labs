# gems/views.py

from rest_framework import viewsets
from .models import Gemstone
from .serializers import GemstoneSerializer

class GemstoneViewSet(viewsets.ModelViewSet):
    queryset = Gemstone.objects.all().order_by('-created_at')
    serializer_class = GemstoneSerializer